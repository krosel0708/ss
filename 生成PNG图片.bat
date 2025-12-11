@echo off
title 森森小程序 - PNG图片生成器

echo =====================================
echo 森森小程序 PNG图片生成器
echo =====================================
echo.
echo 正在为您生成PNG图片文件...
echo.

cd utils
node simple-png-creator.js

if %errorlevel% neq 0 (
    echo.
    echo [错误] 生成PNG图片失败！
    echo 可能的原因:
    echo 1. Node.js 未安装
    echo 2. utils/simple-png-creator.js 文件不存在
    echo 3. 权限不足
    echo.
    echo 请检查上述问题后重试。
) else (
    echo.
    echo [成功] PNG图片已生成！
    echo 图片位置:
    echo - images\mine\ (头像、装扮、背景等)
    echo - images\icons\ (Tab栏图标)
    echo.
    echo 现在可以运行微信开发者工具打开项目了！
)

echo.
pause