r"""檢查 src/color-tokens.css 夜晚模式的字色對比(WCAG):每個文字色對上它會出現的底色。

用法:python -X utf8 scripts\check-dark-contrast.py
內文低於 4.5 會列成 FAIL。改了 scripts/color-tokens.py 的夜晚對應後跑一次。
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
css = open(os.path.join(ROOT, "src", "color-tokens.css"), encoding="utf-8").read()
dark = css.split(":root.dark {", 1)[1].split("}", 1)[0]
tokens = dict(re.findall(r"--c-([a-z]+-[a-z]+(?:-\d+)?):\s*(#[0-9a-fA-F]{6});", dark))


def lum(hex_color):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (int(hex_color[i:i + 2], 16) for i in (1, 3, 5))
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


PAGE, CARD = "#0e1620", "#17212d"
worst, fails = 99.0, []
for name, color in sorted(tokens.items()):
    role, hue, *shade = name.split("-")
    if role != "text" or hue == "white":
        continue
    # 淺字(400 以下)白天就是放在深色塊上用的,夜晚照舊,不拿來對頁底
    if shade and int(shade[0]) <= 400:
        continue
    grounds = {"頁底": PAGE, "卡片": CARD}
    for s in ("50", "100", "200"):
        bg = tokens.get(f"bg-{hue}-{s}")
        if bg:
            grounds[f"同色底 {s}"] = bg
    for label, bg in grounds.items():
        r = ratio(color, bg)
        worst = min(worst, r)
        if r < 4.5:
            fails.append(f"FAIL text-{hue}-{shade[0] if shade else ''} {color} 在 {label} {bg}:{r:.2f}")

print("\n".join(fails) or "全部通過")
print(f"最低對比 {worst:.2f}(內文門檻 4.5)")
sys.exit(1 if fails else 0)
