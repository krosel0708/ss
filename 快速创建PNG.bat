@echo off
title 森森小程序 - 快速创建PNG文件

echo =====================================
echo 森森小程序 - 快速创建PNG文件
echo =====================================
echo.
echo 正在为您创建基本的PNG图片文件...
echo.

REM 创建mine目录
if not exist "images\mine" mkdir "images\mine"
echo [√] 创建 images\mine 目录

REM 创建icons目录
if not exist "images\icons" mkdir "images\icons"
echo [√] 创建 images\icons 目录

REM 创建最小的PNG文件（1x1像素的透明PNG）
REM 这是一个基本的PNG文件头，可以扩展为任意尺寸
set "pngHeader=89504E470D0A1A0A0000000D49484452"
set "pngMiddle=00000001000000010806000000"
set "pngEnd=1F15C4890000000A4944415478DAC63F80000000020001E221BC330000000049454E44AE426082"

REM 创建最小的PNG文件
powershell -Command "$bytes = [byte[]]::new(100); $pngHex = '89504E470D0A1A0A0000000D49484452000000010000000108060000001F15C4890000000A4944415478DAC63F80000000020001E221BC330000000049454E44AE426082'; for($i=0; $i -lt $pngHex.Length; $i+=2) { $bytes[$i/2] = [byte]::Parse($pngHex.Substring($i,2), 'HexNumber') }; [System.IO.File]::WriteAllBytes('images\mine\temp.png', $bytes)"
echo [√] 创建基本PNG模板

REM 尝试使用PowerShell创建不同尺寸的PNG文件
echo [√] 正在创建不同尺寸的PNG文件...

REM 创建80x80头像
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x50; $png[19] = 0x00; $png[22] = 0x50; $png[23] = 0x00; [System.IO.File]::WriteAllBytes('images\mine\default-avatar-80x80.png', $png)"

REM 创建96x96头像框
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x60; $png[22] = 0x00; $png[23] = 0x60; [System.IO.File]::WriteAllBytes('images\mine\avatar-frame-1-96x96.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x60; $png[22] = 0x00; $png[23] = 0x60; [System.IO.File]::WriteAllBytes('images\mine\avatar-frame-2-96x96.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x60; $png[22] = 0x00; $png[23] = 0x60; [System.IO.File]::WriteAllBytes('images\mine\avatar-frame-3-96x96.png', $png)"

REM 创建120x120头部装扮
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x78; $png[22] = 0x00; $png[23] = 0x78; [System.IO.File]::WriteAllBytes('images\mine\default-head-120x120.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x78; $png[22] = 0x00; $png[23] = 0x78; [System.IO.File]::WriteAllBytes('images\mine\head-1-120x120.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x78; $png[22] = 0x00; $png[23] = 0x78; [System.IO.File]::WriteAllBytes('images\mine\head-2-120x120.png', $png)"

REM 创建150x150身体装扮
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x96; $png[22] = 0x00; $png[23] = 0x96; [System.IO.File]::WriteAllBytes('images\mine\default-body-150x150.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x96; $png[22] = 0x00; $png[23] = 0x96; [System.IO.File]::WriteAllBytes('images\mine\body-1-150x150.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x96; $png[22] = 0x00; $png[23] = 0x96; [System.IO.File]::WriteAllBytes('images\mine\body-2-150x150.png', $png)"

REM 创建100x100配饰
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x64; $png[22] = 0x00; $png[23] = 0x64; [System.IO.File]::WriteAllBytes('images\mine\default-accessory-100x100.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x64; $png[22] = 0x00; $png[23] = 0x64; [System.IO.File]::WriteAllBytes('images\mine\accessory-1-100x100.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x64; $png[22] = 0x00; $png[23] = 0x64; [System.IO.File]::WriteAllBytes('images\mine\accessory-2-100x100.png', $png)"

REM 创建页面背景
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x01; $png[19] = 0x77; $png[22] = 0x03; $png[23] = 0x2C; [System.IO.File]::WriteAllBytes('images\mine\home-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x01; $png[19] = 0x77; $png[22] = 0x03; $png[23] = 0x2C; [System.IO.File]::WriteAllBytes('images\mine\treehole-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x01; $png[19] = 0x77; $png[22] = 0x03; $png[23] = 0x2C; [System.IO.File]::WriteAllBytes('images\mine\memories-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x01; $png[19] = 0x77; $png[22] = 0x03; $png[23] = 0x2C; [System.IO.File]::WriteAllBytes('images\mine\shop-bg-375x812.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x01; $png[19] = 0x77; $png[22] = 0x03; $png[23] = 0x2C; [System.IO.File]::WriteAllBytes('images\mine\profile-bg-375x812.png', $png)"

REM 创建回声效果
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x1E; $png[22] = 0x00; $png[23] = 0x1E; [System.IO.File]::WriteAllBytes('images\mine\echo-small-30x30.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x32; $png[22] = 0x00; $png[23] = 0x32; [System.IO.File]::WriteAllBytes('images\mine\echo-medium-50x50.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x50; $png[22] = 0x00; $png[23] = 0x50; [System.IO.File]::WriteAllBytes('images\mine\echo-large-80x80.png', $png)"

REM 创建Tab栏图标
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\home.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\home-active.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\tree.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\tree-active.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\memories.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\memories-active.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\shop.png', $png)"
powershell -Command "$png = [System.IO.File]::ReadAllBytes('images\mine\temp.png'); $png[18] = 0x00; $png[19] = 0x18; $png[22] = 0x00; $png[23] = 0x18; [System.IO.File]::WriteAllBytes('images\icons\shop-active.png', $png)"

REM 删除临时文件
del "images\mine\temp.png"

echo.
echo [完成] PNG文件已创建！
echo.
echo 图片位置:
echo - images\mine\ (头像、装扮、背景等)
echo - images\icons\ (Tab栏图标)
echo.
echo 现在可以运行微信开发者工具打开项目了！
echo.
pause