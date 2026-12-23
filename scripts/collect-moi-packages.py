r"""彙整資服司(RDSSUAT／RDSSSIT)歷次包版紀錄,產出站台「資服司包版紀錄」那一章讀的資料檔。

用法(PowerShell,在 RdssDevelopeGuide 根目錄):
    python -X utf8 scripts\collect-moi-packages.py

做的事:
1. 掃 C:\IISI\RDSS包版\資服司環境\ 底下每一批(合併包與「歷史分環境包版」)。
2. 每批讀 ZIP 檔名、大小、實際算 SHA-256(與當時留的 SHA256SUMS.txt 比對),
   從 ZIP 內或同層的說明檔取前後端來源 commit。
3. 當時沒留 commit 的早期批次,用本機 git 記下的「那個時間點 main 指到哪」推定,
   資料裡標 commitSource = inferred(拿有留紀錄的批次回頭驗過,52 個值對了 50 個,
   不對的兩個都是包版前後幾分鐘內剛好有人上板)。
4. 向前後端 repo 查每個 commit 是否存在、與同環境上一批相差幾筆 commit(唯讀 git 指令)。
5. 併入 scripts\moi-packages-notes.json 的人工備註,寫出 src\data\moi-packages.json。

沒變動過的 ZIP(大小與修改時間相同)沿用上次算好的 SHA-256,不重算。
資料檔只放:批次時間、環境、ZIP 檔名、大小、SHA-256、commit、備註。不放 IP、主機路徑、帳密。
"""
import datetime
import hashlib
import json
import os
import re
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PACK_ROOT = r"C:\IISI\RDSS包版"
MOI = os.path.join(PACK_ROOT, "資服司環境")
HIST = os.path.join(MOI, "歷史分環境包版")
FRONT_REPO = r"C:\IISI\rdss_front"
BACK_REPO = r"C:\IISI\backend_new\rdss_backend_api_new"
OUT = os.path.join(ROOT, "src", "data", "moi-packages.json")
NOTES = os.path.join(ROOT, "scripts", "moi-packages-notes.json")

TS_RE = re.compile(r"^\d{8}_\d{6}$")
SHA40 = re.compile(r"\b[0-9a-fA-F]{40}\b")
SHA64 = re.compile(r"\b[0-9a-fA-F]{64}\b")

# (資料夾, 種類, 內含環境)
SOURCES = [
    (MOI, "merged", None),
    (os.path.join(HIST, "資服司UAT"), "uat", ["RDSSUAT"]),
    (os.path.join(HIST, "資服司SIT"), "sit", ["RDSSSIT"]),
    (os.path.join(HIST, "SIT反向代理測試"), "sit-proxy-test", ["RDSSSIT"]),
]


def read_text(path):
    with open(path, "rb") as f:
        return f.read().decode("utf-8-sig", errors="replace")


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 22), b""):
            h.update(chunk)
    return h.hexdigest().upper()


def git(repo, *args):
    r = subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    return r.returncode, r.stdout.strip()


def commit_exists(repo, sha):
    return bool(sha) and git(repo, "cat-file", "-e", sha + "^{commit}")[0] == 0


def commits_between(repo, old, new):
    """old..new 的 commit 筆數;任一邊查不到回 None。"""
    if not (commit_exists(repo, old) and commit_exists(repo, new)):
        return None
    code, out = git(repo, "rev-list", "--count", f"{old}..{new}")
    return int(out) if code == 0 and out.isdigit() else None


def pick_commits(text):
    """從說明檔文字抓前端／後端 commit。看每一行的字樣判斷是哪一邊。"""
    front = back = None
    for line in text.splitlines():
        m = SHA40.search(line)
        if not m:
            continue
        low = line.lower()
        if front is None and ("前端" in line or "front" in low):
            front = m.group(0).lower()
        elif back is None and ("後端" in line or "back" in low):
            back = m.group(0).lower()
    return front, back


def commits_from_manifest(path):
    try:
        data = json.loads(read_text(path))
    except ValueError:
        return None, None
    # 早期 manifest 有三種寫法:frontend.commit、source.frontend.commit、source.frontendCommit
    src = data.get("source", data)
    front = (src.get("frontend") or {}).get("commit") or src.get("frontendCommit")
    back = (src.get("backend") or {}).get("commit") or src.get("backendCommit")
    return (front or None), (back or None)


def work_dir_commits(batch):
    """早期批次沒留說明檔時,看工具工作目錄有沒有留當次的 commit。"""
    state = os.path.join(PACK_ROOT, ".codex-work", f"RDSSUAT_{batch}", "state.json")
    if os.path.isfile(state):
        try:
            d = json.loads(read_text(state))
            if d.get("stamp") == batch:
                return d.get("frontSha"), d.get("backSha")
        except ValueError:
            pass
    work = os.path.join(PACK_ROOT, ".work")
    if os.path.isdir(work):
        for name in os.listdir(work):
            base = os.path.join(work, name)
            out = os.path.join(base, "rdssuat-output.txt")
            fs, bs = os.path.join(base, "frontend.sha"), os.path.join(base, "backend.sha")
            if os.path.isfile(out) and os.path.isfile(fs) and os.path.isfile(bs):
                with open(out, "rb") as f:
                    raw = f.read()
                if batch.encode("ascii") in raw:
                    f1 = SHA40.search(read_text(fs))
                    b1 = SHA40.search(read_text(bs))
                    return (f1.group(0).lower() if f1 else None), (b1.group(0).lower() if b1 else None)
    return None, None


def main_at(repo, batch):
    """本機 git 記錄裡,批次時間點 origin/main 指到的 commit;查不到回 None。"""
    when = f"{batch[:4]}-{batch[4:6]}-{batch[6:8]} {batch[9:11]}:{batch[11:13]}:{batch[13:15]} +0800"
    code, out = git(repo, "rev-parse", "--verify", "--quiet", f"origin/main@{{{when}}}")
    return out.lower() if code == 0 and SHA40.fullmatch(out) else None


def collect_no_zip(base, batch, kind, fixed_envs):
    """早期只留 dist 與 JAR、沒壓 ZIP 的批次。"""
    front = back = None
    manifest = os.path.join(base, "manifest.json")
    if os.path.isfile(manifest):
        front, back = commits_from_manifest(manifest)
    return {
        "batch": batch,
        "date": f"{batch[:4]}-{batch[4:6]}-{batch[6:8]}",
        "time": f"{batch[9:11]}:{batch[11:13]}",
        "kind": kind,
        "envs": fixed_envs,
        "zip": None,
        "size": None,
        "mtime": None,
        "files": None,
        "sha256": None,
        "sha256Check": None,
        "front": front.lower() if front else None,
        "back": back.lower() if back else None,
        "reverseProxy": False,
        "receiptKey": False,
    }


def collect_batch(folder, batch, kind, fixed_envs, cache):
    base = os.path.join(folder, batch)
    zips = sorted(n for n in os.listdir(base) if n.lower().endswith(".zip"))
    if not zips:
        has_build = any(n.lower().endswith(".jar") or n == "dist" for n in os.listdir(base))
        return collect_no_zip(base, batch, kind, fixed_envs) if has_build and fixed_envs else None
    if len(zips) > 1:
        print(f"WARN {batch} 有多個 ZIP,只取第一個:{zips}")
    zip_name = zips[0]
    zip_path = os.path.join(base, zip_name)
    st = os.stat(zip_path)
    key = f"{kind}/{batch}/{zip_name}"

    old = cache.get(key)
    if old and old.get("size") == st.st_size and old.get("mtime") == int(st.st_mtime):
        digest = old["sha256"]
    else:
        print(f"HASH {key}")
        digest = sha256_file(zip_path)

    texts = []      # (來源名稱, 內容)
    envs = fixed_envs
    file_count = 0
    with zipfile.ZipFile(zip_path) as z:
        names = z.namelist()
        file_count = sum(1 for n in names if not n.endswith("/"))
        tops = {n.split("/")[0] for n in names}
        if fixed_envs is None:
            envs = [e for e in ("RDSSUAT", "RDSSSIT") if e in tops]
        for n in names:
            if n.endswith(".txt") and "/dist/" not in n and not n.startswith("dist/"):
                texts.append((n, z.read(n).decode("utf-8-sig", errors="replace")))

    recorded = None
    for n in sorted(os.listdir(base)):
        p = os.path.join(base, n)
        if not os.path.isfile(p):
            continue
        if n == "SHA256SUMS.txt":
            m = SHA64.search(read_text(p))
            recorded = m.group(0).upper() if m else None
        elif n.lower().endswith(".txt"):
            texts.append((n, read_text(p)))

    front = back = None
    for _, t in texts:
        f1, b1 = pick_commits(t)
        front = front or f1
        back = back or b1
    manifest = os.path.join(base, "manifest.json")
    if os.path.isfile(manifest):
        f1, b1 = commits_from_manifest(manifest)
        front = front or f1
        back = back or b1
    if not (front and back):
        f1, b1 = work_dir_commits(batch)
        front = front or f1
        back = back or b1

    if recorded is None:
        for _, t in texts:
            m = re.search(r"ZIP SHA-256\s*(?::|\uFF1A)\s*([0-9a-fA-F]{64})", t)
            if m:
                recorded = m.group(1).upper()

    all_text = "\n".join(t for _, t in texts)
    return {
        "batch": batch,
        "date": f"{batch[:4]}-{batch[4:6]}-{batch[6:8]}",
        "time": f"{batch[9:11]}:{batch[11:13]}",
        "kind": kind,
        "envs": envs,
        "zip": zip_name,
        "size": st.st_size,
        "mtime": int(st.st_mtime),
        "files": file_count,
        "sha256": digest,
        # 當時有留雜湊檔的,記比對結果;沒留的為 None
        "sha256Check": None if recorded is None else (recorded == digest),
        "front": front.lower() if front else None,
        "back": back.lower() if back else None,
        "reverseProxy": "rdssnew.moi.gov.tw/api" in all_text,
        "receiptKey": "收據簽章金鑰" in all_text,
    }


def main():
    cache = {}
    if os.path.isfile(OUT):
        for r in json.loads(read_text(OUT)).get("records", []):
            cache[f"{r['kind']}/{r['batch']}/{r['zip']}"] = r
    notes = json.loads(read_text(NOTES)) if os.path.isfile(NOTES) else {}

    records = []
    for folder, kind, envs in SOURCES:
        if not os.path.isdir(folder):
            print(f"WARN 找不到 {folder}")
            continue
        for batch in sorted(os.listdir(folder)):
            if TS_RE.match(batch) and os.path.isdir(os.path.join(folder, batch)):
                rec = collect_batch(folder, batch, kind, envs, cache)
                if rec:
                    records.append(rec)

    # 同一個時間戳裡的處理順序:分環境包在前、合併包在後(合併包的「上一包」才會是同時間的分環境包)
    order = {"uat": 0, "sit": 1, "sit-proxy-test": 2, "merged": 3}
    records.sort(key=lambda r: (r["batch"], order[r["kind"]]))

    # 來源 commit:有留紀錄的照紀錄;沒留的用當時 main 的位置推定
    for rec in records:
        if rec["front"] and rec["back"]:
            rec["commitSource"] = "recorded"
        else:
            # 上次已推定過的沿用(本機 git 的這類記錄過一陣子會被清掉,清掉後就推不回來)
            old = cache.get(f"{rec['kind']}/{rec['batch']}/{rec['zip']}") or {}
            if old.get("commitSource") == "inferred":
                f1, b1 = old.get("front"), old.get("back")
            else:
                f1, b1 = main_at(FRONT_REPO, rec["batch"]), main_at(BACK_REPO, rec["batch"])
            if rec["front"] is None and rec["back"] is None and f1 and b1:
                rec["front"], rec["back"], rec["commitSource"] = f1, b1, "inferred"
            else:
                rec["commitSource"] = None
        if not (commit_exists(FRONT_REPO, rec["front"]) and commit_exists(BACK_REPO, rec["back"])):
            print(f"WARN {rec['kind']}/{rec['batch']} 的 commit 在本機 repo 查不到")

    # 與同環境「緊接著的上一批」差幾筆 commit
    last = {}  # env -> 上一批
    for rec in records:
        prev = None
        for env in rec["envs"]:
            cand = last.get(env)
            if cand and (prev is None or cand["batch"] > prev["batch"]):
                prev = cand
        rec["prevBatch"] = prev["batch"] if prev else None
        rec["frontDelta"] = commits_between(FRONT_REPO, prev["front"], rec["front"]) if prev else None
        rec["backDelta"] = commits_between(BACK_REPO, prev["back"], rec["back"]) if prev else None
        # 上一批或這一批的 commit 是推定的,筆數也只能當參考
        rec["deltaInferred"] = bool(prev) and "inferred" in (prev["commitSource"], rec["commitSource"])
        if rec["kind"] != "sit-proxy-test":
            for env in rec["envs"]:
                last[env] = rec
        note = notes.get(f"{rec['kind']}/{rec['batch']}") or notes.get(rec["batch"])
        rec["note"] = note or ""

    unused = [k for k in notes if not any(k in (r["batch"], f"{r['kind']}/{r['batch']}") for r in records)]
    if unused:
        print("WARN 備註對不到批次:", unused)

    records.reverse()
    bad = [r["batch"] for r in records if r["sha256Check"] is False]
    if bad:
        print("WARN ZIP 現在的 SHA-256 與當時留的雜湊檔不同:", bad)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    payload = {
        "generatedAt": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
        "records": records,
    }
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        json.dump(payload, f, ensure_ascii=False, indent=1)
        f.write("\n")

    by_kind = {}
    for r in records:
        by_kind[r["kind"]] = by_kind.get(r["kind"], 0) + 1
    inferred = sum(1 for r in records if r["commitSource"] == "inferred")
    unknown = sum(1 for r in records if r["commitSource"] is None)
    print(f"OK {len(records)} 批 {by_kind};commit 推定 {inferred} 批、查不到 {unknown} 批;寫入 {OUT}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
