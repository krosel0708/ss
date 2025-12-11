@echo off
chcp 65001 >nul
title 森森小程序 - 一键创建PNG文件

echo =====================================
echo 森森小程序 - 一键创建PNG文件
echo =====================================
echo.

REM 创建目录
if not exist "images\mine" mkdir "images\mine"
if not exist "images\icons" mkdir "images\icons"

echo [√] 创建必要的目录

REM 使用PowerShell创建基本的PNG文件
echo [√] 创建基本PNG文件...

REM 创建一个1x1像素的PNG文件，然后复制并修改为所需尺寸
powershell -Command "$png = [byte[]] @(0x89,0x50,0x4E,0x47,0x0D,0x0A,0x1A,0x0A,0x00,0x00,0x00,0x0D,0x49,0x48,0x44,0x52,0x00,0x00,0x00,0x01,0x00,0x00,0x00,0x01,0x08,0x06,0x00,0x00,0x00,0x1F,0x15,0xC4,0x89,0x00,0x00,0x00,0x0A,0x49,0x44,0x41,0x54,0x78,0x9C,0x63,0x00,0x01,0x00,0x00,0x05,0x00,0x01,0x0D,0x0A,0x2D,0xB4,0x00,0x00,0x00,0x00,0x49,0x45,0x4E,0x44,0xAE,0x42,0x60,0x82); [System.IO.File]::WriteAllBytes('images\mine\temp.png', $png)"

REM 创建头像
echo [√] 创建头像文件...
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x50; $png[22]=0x00; $png[23]=0x50; [System.IO.File]::WriteAllBytes('images\mine\default-avatar-80x80.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x60; $png[22]=0x00; $png[23]=0x60; [System.IO.File]::WriteAllBytes('images\mine\avatar-frame-1-96x96.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x60; $png[22]=0x00; $png[23]=0x60; [System.IO.File]::WriteAllBytes('images\mine\avatar-frame-2-96x96.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x60; $png[22]=0x00; $png[23]=0x60; [System.IO.File]::WriteAllBytes('images\mine\avatar-frame-3-96x96.png', $png)"

REM 创建小人装扮
echo [√] 创建小人装扮文件...
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x78; $png[22]=0x00; $png[23]=0x78; [System.IO.File]::WriteAllBytes('images\mine\default-head-120x120.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x78; $png[22]=0x00; $png[23]=0x78; [System.IO.File]::WriteAllBytes('images\mine\head-1-120x120.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x78; $png[22]=0x00; $png[23]=0x78; [System.IO.File]::WriteAllBytes('images\mine\head-2-120x120.png', $png)"

powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x96; $png[22]=0x00; $png[23]=0x96; [System.IO.File]::WriteAllBytes('images\mine\default-body-150x150.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x96; $png[22]=0x00; $png[23]=0x96; [System.IO.File]::WriteAllBytes('images\mine\body-1-150x150.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x96; $png[22]=0x00; $png[23]=0x96; [System.IO.File]::WriteAllBytes('images\mine\body-2-150x150.png', $png)"

powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x64; $png[22]=0x00; $png[23]=0x64; [System.IO.File]::WriteAllBytes('images\mine\default-accessory-100x100.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x64; $png[22]=0x00; $png[23]=0x64; [System.IO.File]::WriteAllBytes('images\mine\accessory-1-100x100.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x64; $png[22]=0x00; $png[23]=0x64; [System.IO.File]::WriteAllBytes('images\mine\accessory-2-100x100.png', $png)"

REM 创建页面背景
echo [√] 创建页面背景文件...
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x01; $png[19]=0x77; $png[22]=0x03; $png[23]=0x2C; [System.IO.File]::WriteAllBytes('images\mine\home-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x01; $png[19]=0x77; $png[22]=0x03; $png[23]=0x2C; [System.IO.File]::WriteAllBytes('images\mine\treehole-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x01; $png[19]=0x77; $png[22]=0x03; $png[23]=0x2C; [System.IO.File]::WriteAllBytes('images\mine\memories-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x01; $png[19]=0x77; $png[22]=0x03; $png[23]=0x2C; [System.IO.File]::WriteAllBytes('images\mine\shop-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x01; $png[19]=0x77; $png[22]=0x03; $png[23]=0x2C; [System.IO.File]::WriteAllBytes('images\mine\profile-bg-375x812.png', $png)"

REM 创建回声效果
echo [√] 创建回声效果文件...
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x1E; $png[22]=0x00; $png[23]=0x1E; [System.IO.File]::WriteAllBytes('images\mine\echo-small-30x30.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x32; $png[22]=0x00; $png[23]=0x32; [System.IO.File]::WriteAllBytes('images\mine\echo-medium-50x50.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x50; $png[22]=0x00; $png[23]=0x50; [System.IO.File]::WriteAllBytes('images\mine\echo-large-80x80.png', $png)"

REM 创建Tab栏图标
echo [√] 创建Tab栏图标文件...
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\home.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\home-active.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\tree.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\tree-active.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\memories.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\memories-active.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\shop.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18]=0x00; $png[19]=0x18; $png[22]=0x00; $png[23]=0x18; [System.IO.File]::WriteAllBytes('images\icons\shop-active.png', $png)"

REM 删除临时文件
del "images\mine\temp.png" >nul 2>&1

echo.
echo =====================================
echo [完成] PNG图片文件已创建！
echo =====================================
echo.
echo 文件位置:
echo - images\mine\ (头像、装扮、背景等)
echo - images\icons\ (Tab栏图标)
echo.
echo 现在可以使用微信开发者工具打开项目了！
echo.
pause