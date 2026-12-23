param([int]$Port = 8080)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Listener = New-Object System.Net.HttpListener
$Prefix = "http://127.0.0.1:$Port/"
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "Сервер «Сектор 20» запущен: $Prefix" -ForegroundColor Yellow

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".mp3"  = "audio/mpeg"
    ".wav"  = "audio/wav"
    ".ttf"  = "font/ttf"
    ".json" = "application/json"
    ".txt"  = "text/plain; charset=utf-8"
}

try {
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $RelPath = [Uri]::UnescapeDataString($Context.Request.Url.AbsolutePath.TrimStart('/'))
        if ([string]::IsNullOrEmpty($RelPath)) { $RelPath = "index.html" }
        $FilePath = Join-Path $Root ($RelPath -replace '/', '\')

        if ((Test-Path $FilePath -PathType Leaf)) {
            $Ext = [System.IO.Path]::GetExtension($FilePath).ToLower()
            $Context.Response.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
            $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
            $Context.Response.ContentLength64 = $Bytes.Length
            $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
        } else {
            $Context.Response.StatusCode = 404
        }
        $Context.Response.OutputStream.Close()
    }
} finally {
    $Listener.Stop()
}
