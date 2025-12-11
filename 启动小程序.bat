@echo off
echo 森森小程序 🌱
echo ===================
echo.
echo 正在检查项目完整性...

REM 检查必要文件是否存在
if exist "app.json" (
    echo [✓] app.json 存在
) else (
    echo [✗] app.json 缺失
)

if exist "project.config.json" (
    echo [✓] project.config.json 存在
) else (
    echo [✗] project.config.json 缺失
)

if exist "pages\home\home.js" (
    echo [✓] 首页文件存在
) else (
    echo [✗] 首页文件缺失
)

echo.
echo 检查完成！
echo.
echo 请按以下步骤启动小程序：
echo 1. 打开微信开发者工具
echo 2. 点击"导入项目"
echo 3. 选择当前目录: %cd%
echo 4. AppID可以选择"测试号"
echo 5. 点击"导入"
echo 6. 点击"编译"按钮运行小程序
echo.
echo 如果遇到问题，请查看"快速启动指南.md"文件
echo.
pause