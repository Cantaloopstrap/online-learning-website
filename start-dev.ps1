# Online Learning Website - Development Startup Script
Write-Host "🚀 Starting Online Learning Website Development Environment..." -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Start Backend Server
Write-Host "🔧 Starting Backend API Server..." -ForegroundColor Yellow
Start-Job -Name "Backend-Server" -ScriptBlock {
    Set-Location "D:\Visual Studio Code\SUVI training\api\Online Learning Website\server"
    npm run dev
}

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend Server
Write-Host "🎨 Starting Frontend Development Server..." -ForegroundColor Yellow
Start-Job -Name "Frontend-Server" -ScriptBlock {
    Set-Location "D:\Visual Studio Code\SUVI training\api\Online Learning Website\client"
    npm run dev
}

# Wait for servers to initialize
Write-Host "⏳ Initializing servers..." -ForegroundColor Blue
Start-Sleep -Seconds 5

# Check server status
Write-Host ""
Write-Host "📊 Server Status:" -ForegroundColor Cyan
Get-Job | Format-Table -AutoSize

# Display server URLs
Write-Host ""
Write-Host "🌐 Your application is ready!" -ForegroundColor Green
Write-Host "Frontend: http://localhost:5174" -ForegroundColor Blue
Write-Host "Backend:  http://localhost:4000" -ForegroundColor Blue
Write-Host ""
Write-Host "📝 Development Commands:" -ForegroundColor Yellow
Write-Host "  Check status: Get-Job" -ForegroundColor White
Write-Host "  View logs:    Get-Job | Receive-Job" -ForegroundColor White
Write-Host "  Stop servers: Get-Job | Stop-Job" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🎯" -ForegroundColor Green
