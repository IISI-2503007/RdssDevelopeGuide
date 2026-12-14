<template>
  <div>
    <p class="muted" style="margin-bottom: 24px;">支援回傳檔名或直接二進位串流。</p>

    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">回傳格式：</h3>
      
      <div class="table-wrap" style="margin-bottom: 24px;">
        <table>
          <thead>
            <tr>
              <th>格式</th>
              <th>說明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style="font-size: 1.1rem;">Base64</strong></td>
              <td>
                <div style="margin-bottom: 16px;">
                  <strong style="color: var(--c-text-emerald-500);">適合小型檔案下載</strong>
                </div>
                
                <div style="margin-bottom: 12px;">
                  <strong>優點</strong>
                  <ul style="margin: 8px 0; padding-left: 20px;">
                    <li>可以回傳其他資訊 ex:成功訊息</li>
                  </ul>
                </div>

                <div style="margin-bottom: 12px;">
                  <strong>缺點</strong>
                  <ul style="margin: 8px 0; padding-left: 20px;">
                    <li>檔案變大 33%</li>
                    <li>記憶體負擔大</li>
                  </ul>
                </div>

                <div style="margin-top: 16px;">
                  <strong style="color: var(--c-text-slate-800);">回傳範例格式：</strong>
                  <pre style="margin-top: 8px;">{
  "statusCode": "200",
  "messageCode": null,
  "message": "執行成功",
  "data": {
    "exportFileData": "77u/LCwsLCzlpKfkuovntIDs...,
    "exportFileName": "大書紀資料明細資料表.csv",
  }
}</pre>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong style="font-size: 1.1rem;">application/octet-stream</strong></td>
              <td>
                <div style="margin-bottom: 16px;">
                  <strong style="color: var(--c-text-emerald-500);">適合大型檔案下載(需要額外處理 response header Content-Disposition 來取得檔名)</strong>
                </div>
                
                <div style="margin-bottom: 12px;">
                  <strong>優點</strong>
                  <ul style="margin: 8px 0; padding-left: 20px;">
                    <li>效能最佳</li>
                    <li>支援大檔案</li>
                    <li>下載體驗好</li>
                  </ul>
                </div>

                <div style="margin-bottom: 12px;">
                  <strong>缺點</strong>
                  <ul style="margin: 8px 0; padding-left: 20px;">
                    <li>無法回傳其他訊息</li>
                  </ul>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--c-text-indigo-600);">ODS（ODF）匯出：</h3>
<p style="margin-bottom: 16px;">依報表情境使用共用元件，不要在各報表自行串接 LibreOffice。</p>
      <div class="table-wrap" style="margin-bottom: 16px;">
      <table>
      <thead>
      <tr>
      <th>情境</th>
      <th>共用元件</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <td>一般報表，已用 POI 組好 Workbook</td>
      <td>ReportResponseEntityUtils.writeOds(fileName, workbook)</td>
      </tr>
      <tr>
      <td>只需要 ODS 位元組，例如多檔 ZIP、讀入既有 xls/xlsx 後轉檔</td>
      <td>OdsWorkbookConverter.toOdsBytes(workbook)</td>
      </tr>
      <tr>
      <td>大量清冊（例如萬列以上），避免整份 Workbook 留在記憶體</td>
      <td>OdsStreamWriter，寫入暫存檔後以 ReportResponseEntityUtils.write(...) 回傳</td>
      </tr>
      </tbody>
      </table>
      </div>
      <h4 style="margin-bottom: 10px;">writeOds 的產生方式（兩段式）</h4>
      <div class="table-wrap" style="margin-bottom: 16px;">
      <table>
      <thead>
      <tr>
      <th>順序</th>
      <th>方式</th>
      <th>說明</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <td>1</td>
      <td>LibreOffice 轉檔</td>
      <td>先將 POI Workbook 寫成 xls/xlsx 暫存檔，再轉成 ODS。</td>
      </tr>
      <tr>
      <td>2</td>
      <td>純 Java：OdsWorkbookConverter</td>
      <td>上一步準備／轉檔發生例外（如未安裝 LibreOffice、轉檔回傳 null）時，改以 toOdsBytes(workbook) 產生。</td>
      </tr>
      </tbody>
      </table>
      </div>
      <p style="margin-bottom: 16px;">備援是轉檔策略，不保證 API 一定成功：純 Java 轉換、公式求值、檔案 I/O 仍可能失敗；回應串流開始後的傳輸錯誤也不會重新進入備援。是否實際使用 LibreOffice，須以部署環境與日誌確認，不能由規範推定目前伺服器狀態。</p>
      <h4 style="margin-bottom: 10px;">純 Java 轉檔的保留範圍（測試重點）</h4>
      <div class="table-wrap" style="margin-bottom: 16px;">
      <table>
      <thead>
      <tr>
      <th>項目</th>
      <th>行為</th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <td>多工作表、工作表名稱、儲存格顯示文字</td>
      <td>保留</td>
      </tr>
      <tr>
      <td>合併儲存格、欄寬、列高、隱藏列欄</td>
      <td>保留</td>
      </tr>
      <tr>
      <td>對齊、字型（名稱／大小／粗斜體／顏色）、框線、底色、數字格式</td>
      <td>依轉換器支援範圍保留</td>
      </tr>
      <tr>
      <td>頁面方向／紙張／邊界／縮放／置中、頁首頁尾、列印範圍、重複標題列、凍結窗格</td>
      <td>依轉換器支援範圍保留</td>
      </tr>
      <tr>
      <td>公式</td>
      <td>只保留計算結果，不保留公式本身；不支援的公式仍可能轉檔失敗</td>
      </tr>
      <tr>
      <td>日期</td>
      <td>保留顯示文字，輸出為字串；一般數值與布林值保留相應型別</td>
      </tr>
      <tr>
      <td>圖片、圖表、條件式格式、資料驗證、註解、超連結</td>
      <td>不保留</td>
      </tr>
      </tbody>
      </table>
      </div>
      <p style="margin-bottom: 16px;">writeOds 的純 Java 備援已保留合併儲存格，不必只為保留合併而改用 buildOdsBytesWithMerge。不是將第一列一律設為標題列，而是依 Workbook 的重複標題列設定處理。</p>
      <p style="margin-bottom: 16px;">依轉換器實作保留不代表與 Excel 完全相容；請比對舊系統報表及新 ODS 的畫面與列印版面，落差回報後端。</p>
      <p style="margin-bottom: 16px;">數字格式僅解析 Excel 格式字串第一段的小數位、最少整數位、千分位與百分比，不代表所有自訂格式都能完整還原。</p>
      <h4 style="margin-bottom: 10px;">既有報表路徑</h4>
      <p style="margin-bottom: 16px;">既有 OdsUtils.buildOdsBytes／buildOdsBytesWithMerge 搭配 writeOdsBytes 的路徑仍存在；是否沿用依報表需求判斷。現行 buildOdsBytesWithMerge 呼叫點為 RFM032B24 與 SalaryQueryExcelReport；PTM070B03 已改用 writeOds。</p>
      <h4 style="margin-bottom: 10px;">大量資料：OdsStreamWriter</h4>
      <p style="margin-bottom: 16px;">每列直接寫入 ZIP 的 content.xml，不在 writer 中累積整張表。支援報表名稱列（跨欄）、欄位標題列（置中、灰底、框線）、資料列（框線、自動換行）；欄寬與可選的 OdsStreamWriter.PageSetup 在建構時指定，所有工作表共用。這不是任意 Workbook 樣式的轉換器；需任意合併、數字格式等完整版面時，使用 writeOds／OdsWorkbookConverter。</p>
      <p style="margin-bottom: 16px;">查詢端也須逐列或分批讀取，不能先把全部資料查成 List 才交給 writer。寫檔失敗時立即刪除暫存檔；成功時要先關閉 writer 完成 ZIP，再於下載回應的 finally 刪檔，不可在回傳 StreamingResponseBody 前就刪除。</p>
      <p style="margin-bottom: 16px;">以下片段位於可取得 fileInfoService 的下載方法內，該方法須處理或宣告 IOException；欄位、欄寬、sheetName 與逐列查詢依報表替換。</p><pre v-pre style="margin-bottom: 16px;">int[] columnWidths = {20, 40};
String[] titles = {&quot;代碼&quot;, &quot;名稱&quot;};
OdsStreamWriter.PageSetup pageSetup = new OdsStreamWriter.PageSetup(
        true, 0.3, 0.3, 0.3, 0.3, 0.2, true, &quot;第 &amp;P 頁／共 &amp;N 頁&quot;);
File odsFile = fileInfoService.localFile(FileCatalog.Temp, UUID.randomUUID() + &quot;.ods&quot;);
try (OutputStream fileOut = new BufferedOutputStream(new FileOutputStream(odsFile));
        OdsStreamWriter writer = new OdsStreamWriter(fileOut, columnWidths, pageSetup)) {
    writer.beginSheet(sheetName);
    writer.writeHeaderRow(titles);
    // 查詢也採逐列／分批讀取，每取得一列就 writer.writeRow(values)。
} catch (IOException | RuntimeException e) {
    FileUtils.deleteQuietly(odsFile);
    throw e;
}
MediaType odsMediaType = new MediaType(
        &quot;application&quot;, &quot;vnd.oasis.opendocument.spreadsheet&quot;, StandardCharsets.UTF_8);
return ReportResponseEntityUtils.write(odsMediaType, sheetName + &quot;.ods&quot;, outputStream -&gt; {
    try {
        Files.copy(odsFile.toPath(), outputStream);
    } finally {
        FileUtils.deleteQuietly(odsFile);
    }
});</pre><p style="margin-bottom: 16px;">現行採用：PTM080B04 的明細清冊、PTM080B06。</p>
      <h4 style="margin-bottom: 10px;">核對依據</h4>
      <p style="margin-bottom: 16px;">2026-12-14 核對 ReportResponseEntityUtils、OdsWorkbookConverter、OdsStreamWriter 與報表呼叫點。27adce606（2026-08-28，Logan）改用新版轉換器；fc1e0fcab（2026-09-09，Logan）包含 PTM070B03 改回 writeOds。</p>

            <h4 style="margin-bottom: 10px;">前端取檔</h4>
      <ul style="margin: 8px 0 0; padding-left: 20px; line-height: 1.9;">
        <li>Content-Type：<code>application/vnd.oasis.opendocument.spreadsheet</code></li>
        <li>以 octet-stream 串流回傳，檔名放在 <code>Content-Disposition</code>（經 URLEncoder 編碼，前端需 decode）</li>
      </ul>
    </div>
  </div>
</template>
