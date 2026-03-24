# Create a simple HTTP server
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:3000/')
$listener.Start()

Write-Host 'Server started, listening on http://localhost:3000'
Write-Host 'Press Ctrl+C to stop the server'

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Handle request
        $path = $request.Url.LocalPath
        if ($path -eq '/') {
            $path = '/index.html'
        }
        
        $filePath = Join-Path -Path $PSScriptRoot -ChildPath $path.Substring(1)
        
        if (Test-Path -Path $filePath -PathType Leaf) {
            # Read file content with UTF-8 encoding
            $content = Get-Content -Path $filePath -Raw -Encoding UTF8
            
            # Set response header
            $response.ContentType = switch ([System.IO.Path]::GetExtension($filePath)) {
                '.html' { 'text/html' }
                '.css' { 'text/css' }
                '.js' { 'application/javascript' }
                '.json' { 'application/json' }
                default { 'application/octet-stream' }
            }
            
            # Send response
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        } else {
            # 404 error
            $response.StatusCode = 404
            $content = '<html><body><h1>404 Not Found</h1></body></html>'
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        }
        
        $response.Close()
    }
} finally {
    $listener.Stop()
    $listener.Dispose()
    Write-Host 'Server stopped'
}