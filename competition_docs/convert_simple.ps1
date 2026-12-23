# 简单的Markdown到Word转换脚本

$markdownPath = "$PSScriptRoot\AI助学伴侣系统说明书.md"
$docxPath = "$PSScriptRoot\AI助学伴侣系统说明书.docx"

# 检查文件是否存在
if (!(Test-Path $markdownPath)) {
    Write-Host "文件不存在: $markdownPath"
    exit 1
}

# 尝试创建Word对象并转换
try {
    # 创建Word COM对象
    $word = New-Object -ComObject Word.Application -ErrorAction Stop
    $word.Visible = $false
    
    # 创建新文档
    $doc = $word.Documents.Add()
    
    # 读取Markdown内容并写入文档
    $content = Get-Content -Path $markdownPath -Raw
    $doc.Content.Text = $content
    
    # 保存为docx格式
    $doc.SaveAs([ref]$docxPath, [ref]16)  # 16表示docx格式
    
    Write-Host "转换成功！文件已保存到: $docxPath"
} catch {
    Write-Host "转换失败: $_"
    exit 1
} finally {
    # 清理资源
    if ($doc) { $doc.Close() }
    if ($word) { $word.Quit() }
    
    # 释放COM对象
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($doc) | Out-Null
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
    [System.GC]::Collect()
    [System.GC]::WaitForPendingFinalizers()
}