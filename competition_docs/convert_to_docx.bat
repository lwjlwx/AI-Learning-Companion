@echo off

REM 设置文件路径
set markdown_file=%~dp0\AI助学伴侣系统说明书.md
set docx_file=%~dp0\AI助学伴侣系统说明书.docx

REM 检查Markdown文件是否存在
if not exist "%markdown_file%" (
    echo 错误：Markdown文件不存在: %markdown_file%
    pause
    exit /b 1
)

REM 使用Word COM对象转换文档（通过VBScript）
echo Set objWord = CreateObject("Word.Application") > temp_convert.vbs
echo objWord.Visible = False >> temp_convert.vbs
echo Set objDoc = objWord.Documents.Add() >> temp_convert.vbs
echo Set objFSO = CreateObject("Scripting.FileSystemObject") >> temp_convert.vbs
echo Set objFile = objFSO.OpenTextFile("%markdown_file%", 1) >> temp_convert.vbs
echo strContent = objFile.ReadAll >> temp_convert.vbs
echo objFile.Close >> temp_convert.vbs
echo objDoc.Content.Text = strContent >> temp_convert.vbs
echo objDoc.SaveAs2 "%docx_file%", 16 ' 16表示docx格式 >> temp_convert.vbs
echo objDoc.Close >> temp_convert.vbs
echo objWord.Quit >> temp_convert.vbs
echo Set objWord = Nothing >> temp_convert.vbs
echo Set objDoc = Nothing >> temp_convert.vbs
echo Set objFSO = Nothing >> temp_convert.vbs
echo WScript.Echo "转换成功！文件已保存到: %docx_file%" >> temp_convert.vbs

REM 运行VBScript
cscript //nologo temp_convert.vbs

REM 清理临时文件
del temp_convert.vbs

pause