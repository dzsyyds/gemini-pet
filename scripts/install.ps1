<#
.SYNOPSIS
  Gemini 娘桌宠 (gemini-pet) Windows 一键安装 / 升级脚本
.DESCRIPTION
  1. 检测本机 .NET 8 Desktop Runtime 与 WebView2 Runtime 环境（缺失给出中文指引）
  2. 拉取 dzsyyds/gemini-pet 最新 GitHub Release 与 SHA256SUMS.txt 并严格校验哈希
  3. 解压部署到 %USERPROFILE%\.gemini\config\plugins\gemini-pet（保留已有 data/ 配置）
#>
[CmdletBinding()]
param(
  [string]$Repo = 'dzsyyds/gemini-pet',
  [string]$InstallDir = (Join-Path $env:USERPROFILE '.gemini\config\plugins\gemini-pet'),
  [switch]$AllowUnverified
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Test-DotNet8Desktop {
  $dotnet = Get-Command dotnet -ErrorAction SilentlyContinue
  if (-not $dotnet) { return $false }
  try {
    $runtimes = & dotnet --list-runtimes 2>$null
    return [bool]($runtimes | Where-Object { $_ -match 'Microsoft\.WindowsDesktop\.App\s+8\.' })
  } catch {
    return $false
  }
}

function Test-WebView2Runtime {
  $keys = @(
    'HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}',
    'HKLM:\SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}',
    'HKCU:\Software\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'
  )
  foreach ($k in $keys) {
    if (Test-Path $k) {
      $pv = (Get-ItemProperty -Path $k -ErrorAction SilentlyContinue).pv
      if ($pv -and $pv -ne '0.0.0.0') { return $true }
    }
  }
  return $false
}

Write-Host '=== Gemini 娘桌宠 (gemini-pet) Windows 一键安装器 ===' -ForegroundColor Cyan

# 1. 环境预检
$hasDotNet8 = Test-DotNet8Desktop
$hasWebView2 = Test-WebView2Runtime

if ($hasDotNet8) {
  Write-Host '[OK] 已检测到 .NET 8 Desktop Runtime' -ForegroundColor Green
} else {
  Write-Host '[提示] 未检测到 .NET 8 Desktop Runtime（桌面悬浮宠 GeminiPet.exe 需要它，内置输入框小宠不受影响）：' -ForegroundColor Yellow
  Write-Host '       下载地址：https://dotnet.microsoft.com/zh-cn/download/dotnet/8.0 （选择「.NET 桌面运行时 8.0 x64」）' -ForegroundColor Yellow
}

if ($hasWebView2) {
  Write-Host '[OK] 已检测到 Microsoft Edge WebView2 Runtime' -ForegroundColor Green
} else {
  Write-Host '[提示] 未检测到 WebView2 Runtime（桌面悬浮宠需要它）：' -ForegroundColor Yellow
  Write-Host '       下载地址：https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/#download-section' -ForegroundColor Yellow
}

# 2. 获取最新 Release 元信息
$apiUrl = "https://api.github.com/repos/$Repo/releases/latest"
Write-Host "[1/4] 正在查询最新 Release ($Repo)..." -ForegroundColor Cyan
$release = Invoke-RestMethod -Uri $apiUrl -Headers @{ 'User-Agent' = 'gemini-pet-installer' }
$tag = $release.tag_name
Write-Host "      发现最新版本：$tag" -ForegroundColor Green

$zipAsset = $release.assets | Where-Object { $_.name -eq 'gemini-pet-win-x64.zip' } | Select-Object -First 1
$sumAsset = $release.assets | Where-Object { $_.name -eq 'SHA256SUMS.txt' } | Select-Object -First 1
if (-not $zipAsset) {
  throw "Release $tag 中未找到 gemini-pet-win-x64.zip，请前往 https://github.com/$Repo/releases 手动下载。"
}

$tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("gemini-pet-install-" + [Guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null

try {
  $zipPath = Join-Path $tmpDir 'gemini-pet-win-x64.zip'
  Write-Host "[2/4] 正在下载 $($zipAsset.name)..." -ForegroundColor Cyan
  Invoke-WebRequest -Uri $zipAsset.browser_download_url -OutFile $zipPath -UseBasicParsing

  # 3. SHA-256 校验
  if ($sumAsset) {
    $sumPath = Join-Path $tmpDir 'SHA256SUMS.txt'
    Invoke-WebRequest -Uri $sumAsset.browser_download_url -OutFile $sumPath -UseBasicParsing
    $expectedLine = Get-Content $sumPath | Where-Object { $_ -match '\bgemini-pet-win-x64\.zip\s*$' } | Select-Object -First 1
    if (-not $expectedLine) {
      throw 'SHA256SUMS.txt 中缺少 gemini-pet-win-x64.zip 校验记录，已中止安装。'
    }
    $expectedHash = ($expectedLine.Trim() -split '\s+')[0].ToLowerInvariant()
    $actualHash = (Get-FileHash -Algorithm SHA256 -Path $zipPath).Hash.ToLowerInvariant()
    if ($actualHash -ne $expectedHash) {
      throw "SHA-256 校验失败！期望: $expectedHash，实际: $actualHash"
    }
    Write-Host "[3/4] SHA-256 完整性校验通过 ($($actualHash.Substring(0, 12))...)" -ForegroundColor Green
  } else {
    if (-not $AllowUnverified) {
      throw '该 Release 缺少 SHA256SUMS.txt，为保障安全已中止安装（如确需跳过校验请显式传入 -AllowUnverified）。'
    }
    Write-Host '[3/4] 警告：该 Release 未提供 SHA256SUMS.txt，已按 -AllowUnverified 跳过哈希校验。' -ForegroundColor Yellow
  }

  # 4. 停止旧桌宠进程并安全覆盖安装（保留 data/）
  Get-Process -Name 'GeminiPet' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 300

  $stageDir = Join-Path $tmpDir 'extracted'
  Expand-Archive -Path $zipPath -DestinationPath $stageDir -Force
  New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null

  Get-ChildItem -Force $stageDir | Where-Object { $_.Name -ne 'data' } | ForEach-Object {
    $dest = Join-Path $InstallDir $_.Name
    if (Test-Path $dest) { Remove-Item -Path $dest -Recurse -Force -ErrorAction SilentlyContinue }
    Copy-Item -Path $_.FullName -Destination $dest -Recurse -Force
  }

  Write-Host "[4/4] 安装完成！目录：$InstallDir" -ForegroundColor Green
  Write-Host ''
  Write-Host '下一步：' -ForegroundColor Cyan
  Write-Host '  1. 重启 Antigravity 并在插件管理中启用「Gemini 娘桌宠」；'
  Write-Host '  2. 打开「设置 → 外观 / 通用」底部，填入免费 Gemini API Key 即可解锁零输入伴随式真 AI 与流式对话。'
} finally {
  Remove-Item -Path $tmpDir -Recurse -Force -ErrorAction SilentlyContinue
}
