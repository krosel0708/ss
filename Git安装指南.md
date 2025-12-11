# Git 安装指南

由于网络环境或系统限制，以下提供了几种安装Git的方法：

## 方法一：使用winget（推荐）

打开PowerShell或命令提示符（以管理员身份运行），执行以下命令：

```powershell
winget install --id Git.Git -e --source winget
```

或者强制重新安装：

```powershell
winget install --id Git.Git -e --source winget --force
```

## 方法二：手动下载安装

1. 访问Git官网下载页面：
   https://git-scm.com/download/win

2. 下载64位版本的Git安装程序：
   https://github.com/git-for-windows/git/releases/download/v2.52.0.windows.1/Git-2.52.0-64-bit.exe

3. 运行下载的安装程序，按照向导完成安装

## 方法三：使用PowerShell下载

```powershell
# 删除可能存在的旧文件
Remove-Item -Path "Git-Installer.exe" -Force -ErrorAction SilentlyContinue

# 下载Git安装程序
Invoke-WebRequest -Uri 'https://github.com/git-for-windows/git/releases/download/v2.52.0.windows.1/Git-2.52.0-64-bit.exe' -OutFile 'Git-Installer.exe'

# 安装Git（静默模式）
Start-Process -FilePath ".\Git-Installer.exe" -ArgumentList "/VERYSILENT" -Wait
```

## 方法四：使用包管理器

如果您安装了Chocolatey或Scoop：

```powershell
# 使用Chocolatey
choco install git

# 或使用Scoop
scoop install git
```

## 验证安装

安装完成后，打开新的PowerShell或命令提示符窗口，运行以下命令验证安装：

```bash
git --version
```

如果显示Git版本信息，则表示安装成功。

## 基本配置

安装完成后，建议进行以下基本配置：

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## 注意事项

1. 如果遇到权限问题，请以管理员身份运行PowerShell或命令提示符
2. 如果下载过程中断，可以尝试重新运行下载命令
3. 安装过程中可能需要确认UAC（用户账户控制）提示

## 故障排除

如果winget命令失败，可以尝试更新winget：

```powershell
winget source update
winget source reset --force
```

或者重新安装Windows应用安装程序：

```powershell
winget install --id Microsoft.AppInstaller --source winget
```