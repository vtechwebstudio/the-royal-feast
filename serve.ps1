param(
  [int]$Port = 4173
)

$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
$rootWithSep = if ($root.EndsWith([IO.Path]::DirectorySeparatorChar)) { $root } else { "$root$([IO.Path]::DirectorySeparatorChar)" }
$prefix = "http://localhost:$Port/"

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.mjs'  = 'application/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.png'  = 'image/png'
  '.webp' = 'image/webp'
  '.svg'  = 'image/svg+xml'
  '.ico'  = 'image/x-icon'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "The Royal Feast demo server running at $prefix" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop." -ForegroundColor Gray

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    try {
      $isHead = $request.HttpMethod -ieq 'HEAD'
      $rawPath = [Uri]::UnescapeDataString($request.Url.AbsolutePath).TrimStart('/')
      if ([string]::IsNullOrWhiteSpace($rawPath)) {
        $rawPath = 'index.html'
      }

      $safeRelPath = $rawPath -replace '/', [IO.Path]::DirectorySeparatorChar
      $fullPath = [IO.Path]::GetFullPath((Join-Path $root $safeRelPath))

      if (-not $fullPath.StartsWith($rootWithSep, [System.StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $response.ContentLength64 = 0
      } elseif ((Test-Path $fullPath) -and -not (Get-Item $fullPath).PSIsContainer) {
        $ext = [IO.Path]::GetExtension($fullPath).ToLowerInvariant()
        $response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
        $cacheHeader = if ($ext -in @('.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico')) { 'public, max-age=3600' } else { 'no-cache' }
        $response.AddHeader('Cache-Control', $cacheHeader)
        $bytes = [IO.File]::ReadAllBytes($fullPath)
        $response.ContentLength64 = $bytes.Length
        if (-not $isHead) {
          $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      } else {
        $response.StatusCode = 404
        $response.ContentType = 'text/plain; charset=utf-8'
        $msg = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $response.ContentLength64 = $msg.Length
        if (-not $isHead) {
          $response.OutputStream.Write($msg, 0, $msg.Length)
        }
      }
    } catch {
      Write-Warning "Request error ($($request.Url.AbsolutePath)): $($_.Exception.Message)"
    } finally {
      try { $response.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
