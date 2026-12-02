-- 【分類與理由,與執行單第一行相同】B. 要固化:【表名】在不覆蓋表清單,倒資料不會帶過去,各環境要分別下 SQL。
-- 【案名】forward:【做什麼,一兩行】
-- 只動 【表名】 的 【欄位】;不改資料表結構,不刪資料。可重複執行。
-- 執行時機:【與後端部署的先後;沒有就刪掉這行】
-- @Apply=0 試跑 ROLLBACK;@Apply=1 才 COMMIT。
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @ExpectedDatabase sysname=N'REPLACE_DATABASE';
DECLARE @ExpectedServer nvarchar(128)=N'REPLACE_SERVER';
DECLARE @Apply bit=0;

SELECT CONVERT(nvarchar(128),SERVERPROPERTY('ServerName')) AS SERVER_NAME, DB_NAME() AS DATABASE_NAME, GETDATE() AS EXECUTED_AT;

IF DB_NAME()<>@ExpectedDatabase OR CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>@ExpectedServer
 THROW 53000,N'Database/server mismatch.',1;

-- 只跑固定幾個資料庫時,可改成腳本內寫死、不讓 DBA 替換參數:
-- IF CONVERT(nvarchar(128),SERVERPROPERTY('ServerName'))<>N'ff987e01f09eba3'
--  OR DB_NAME() NOT IN (N'rdss',N'rdss_n')
--  THROW 53000,N'Database/server mismatch.',1;

BEGIN TRY
 BEGIN TRANSACTION;

 -- 【異動本體。一個異動一段,各自記筆數】
 UPDATE dbo.【表名】 SET 【欄位】=【新值】
 WHERE 【條件】;
 DECLARE @UpdatedRows int=@@ROWCOUNT;

 -- 【自我檢查:異動後不該再有符合舊條件的資料;還有就取消】
 DECLARE @Remaining int=(SELECT COUNT(*) FROM dbo.【表名】 WHERE 【舊條件】);
 IF @Remaining>0
  THROW 53001,N'【仍有未處理的資料,已取消。請把 02_verification.sql 的結果回報 alvis.wu。】',1;

 IF @Apply=1 COMMIT TRANSACTION; ELSE ROLLBACK TRANSACTION;
 SELECT CASE WHEN @Apply=1 THEN 'COMMITTED' ELSE 'DRY_RUN_ROLLED_BACK' END AS RESULT, DB_NAME() AS DATABASE_NAME,
  @UpdatedRows AS UPDATED_ROWS, @Remaining AS REMAINING_ROWS;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
