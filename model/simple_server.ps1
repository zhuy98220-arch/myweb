$port = 8000
$root = $PSScriptRoot

# 创建HTTP监听器
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Prefixes.Add("http://127.0.0.1:$port/")
$listener.Start()

Write-Host "服务器已启动，监听端口 $port"
Write-Host "根目录: $root"
Write-Host "访问地址: http://localhost:$port"
Write-Host "按 Ctrl+C 停止服务器"

# 定义MIME类型映射
$mimeTypes = @{
    ".html" = "text/html"
    ".htm" = "text/html"
    ".css" = "text/css"
    ".js" = "application/javascript"
    ".json" = "application/json"
    ".png" = "image/png"
    ".jpg" = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif" = "image/gif"
    ".svg" = "image/svg+xml"
    ".ico" = "image/x-icon"
    ".txt" = "text/plain"
}

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    # 记录请求
    Write-Host "$([DateTime]::Now.ToString('yyyy-MM-dd HH:mm:ss')) $($request.HttpMethod) $($request.Url.LocalPath)"
    
    # 获取请求路径
    $path = $request.Url.LocalPath
    if ($path -eq "/") {
        $path = "/index.html"
    }
    
    # 构建本地文件路径
    $localPath = Join-Path $root $path.TrimStart("/")
    
    try {
        if (Test-Path $localPath -PathType Leaf) {
            # 获取文件扩展名
            $ext = [System.IO.Path]::GetExtension($localPath).ToLower()
            
            # 设置Content-Type
            if ($mimeTypes.ContainsKey($ext)) {
                $response.ContentType = $mimeTypes[$ext]
            } else {
                $response.ContentType = "application/octet-stream"
            }
            
            # 读取并发送文件内容
            $content = [System.IO.File]::ReadAllBytes($localPath)
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            # 404 Not Found
            $response.StatusCode = 404
            $content = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $path")
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        }
    } catch {
        # 500 Internal Server Error
        $response.StatusCode = 500
        $content = [System.Text.Encoding]::UTF8.GetBytes("500 Internal Server Error")
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    }
    
    # 关闭响应流
    $response.OutputStream.Close()
}
