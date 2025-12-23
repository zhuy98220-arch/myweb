<#
.SYNOPSIS
将导出的静态文件打包成zip文件

.DESCRIPTION
此脚本将export目录中的所有文件和子目录打包成一个zip文件，用于部署到Web服务器

.EXAMPLE
.package_export.ps1
#>

# 设置变量
$exportPath = "d:\111\model\export"
$zipFileName = "nightbanquet-website-$(Get-Date -Format "yyyyMMdd-HHmmss").zip"
$zipFilePath = Join-Path "d:\111\model" $zipFileName

Write-Host "开始打包静态文件..."
Write-Host "导出目录: $exportPath"
Write-Host "输出文件: $zipFilePath"

# 检查是否安装了7-Zip
$7zipPath = "C:\Program Files\7-Zip\7z.exe"
if (Test-Path $7zipPath) {
    Write-Host "使用7-Zip进行打包..."
    & $7zipPath a -tzip $zipFilePath $exportPath\* -r
} else {
    Write-Host "使用PowerShell内置Zip功能..."
    # 使用PowerShell 5.0+内置的Compress-Archive
    if (Get-Command "Compress-Archive" -ErrorAction SilentlyContinue) {
        Compress-Archive -Path "$exportPath\*" -DestinationPath $zipFilePath -Force
    } else {
        Write-Error "无法找到压缩工具。请安装7-Zip或升级到PowerShell 5.0+"
        exit 1
    }
}

# 验证打包结果
if (Test-Path $zipFilePath) {
    $zipSize = (Get-Item $zipFilePath).Length / 1KB
    Write-Host "打包完成！"
    Write-Host "文件大小: $($zipSize.ToString("F2")) KB"
    Write-Host "文件路径: $zipFilePath"
    Write-Host ""
    Write-Host "使用说明:"
    Write-Host "1. 将此zip文件上传到Web服务器"
    Write-Host "2. 解压到Web服务器的根目录"
    Write-Host "3. 确保Web服务器支持静态文件服务"
} else {
    Write-Error "打包失败！"
    exit 1
}