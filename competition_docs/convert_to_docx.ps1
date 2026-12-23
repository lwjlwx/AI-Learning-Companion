# 转换Markdown为Word文档的简化PowerShell脚本

# 设置文件路径
$markdownFilePath = "$PSScriptRoot\AI助学伴侣系统说明书.md"
$docxFilePath = "$PSScriptRoot\AI助学伴侣系统说明书.docx"

# 检查Markdown文件是否存在
if (-not (Test-Path $markdownFilePath)) {
    Write-Host "错误：Markdown文件不存在: $markdownFilePath"
    exit 1
}

# 创建Word应用并转换文档
try {
    $word = New-Object -ComObject Word.Application -ErrorAction Stop
    $word.Visible = $false
    $document = $word.Documents.Add()
    
    # 读取并写入Markdown内容
    $markdownContent = Get-Content $markdownFilePath -Raw
    $document.Content.Text = $markdownContent
    
    # 保存文档（16表示docx格式）
    $document.SaveAs($docxFilePath, 16)
    Write-Host "成功：Markdown文件已转换为docx格式: $docxFilePath"
} catch {
    Write-Host "错误：转换过程中发生错误: $_"
    exit 1
} finally {
    # 确保Word进程关闭
    if ($document) { $document.Close() }
    if ($word) { $word.Quit() }
}