-- 【案名】執行後驗證:唯讀。最後一個結果的 CHECK_RESULT 要是 PASS。
SET NOCOUNT ON;

SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS CHECKED_AT;

-- 第一段:【應該看到什麼,例「應回 0 列」「CONTENT 應為 OFF」】
SELECT 【欄位】
FROM dbo.【表名】
WHERE 【條件】;

-- 結論
SELECT CASE
 WHEN EXISTS (SELECT 1 FROM dbo.【表名】 WHERE 【代表沒改到的條件】)
  THEN N'FAIL:【原因】'
 ELSE N'PASS:【已完成的狀態】'
 END AS CHECK_RESULT;
