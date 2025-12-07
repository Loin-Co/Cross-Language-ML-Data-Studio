# Cross-Language ML Data Studio - Setup Verification Script
# Run this script to verify all dependencies are correctly installed

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  Cross-Language ML Data Studio - Setup Verification       ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Function to check command availability
function Test-Command {
    param($commandName)
    $null = Get-Command $commandName -ErrorAction SilentlyContinue
    return $?
}

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "  ✓ Node.js: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "  ✗ Node.js not found!" -ForegroundColor Red
    Write-Host "    Install from: https://nodejs.org/" -ForegroundColor Red
    $allGood = $false
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
if (Test-Command "npm") {
    $npmVersion = npm --version
    Write-Host "  ✓ npm: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "  ✗ npm not found!" -ForegroundColor Red
    $allGood = $false
}

# Check Python
Write-Host "`nChecking Python..." -ForegroundColor Yellow
if (Test-Command "python") {
    try {
        $pythonVersion = python --version 2>&1
        Write-Host "  ✓ $pythonVersion" -ForegroundColor Green
        
        # Check pandas
        Write-Host "  Checking pandas..." -ForegroundColor Yellow
        $pandasCheck = python -c "import pandas; print(pandas.__version__)" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "    ✓ pandas v$pandasCheck" -ForegroundColor Green
        } else {
            Write-Host "    ✗ pandas not installed!" -ForegroundColor Red
            Write-Host "      Install with: pip install pandas" -ForegroundColor Red
            $allGood = $false
        }
        
        # Check matplotlib
        Write-Host "  Checking matplotlib..." -ForegroundColor Yellow
        $matplotlibCheck = python -c "import matplotlib; print(matplotlib.__version__)" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "    ✓ matplotlib v$matplotlibCheck" -ForegroundColor Green
        } else {
            Write-Host "    ✗ matplotlib not installed!" -ForegroundColor Red
            Write-Host "      Install with: pip install matplotlib" -ForegroundColor Red
            $allGood = $false
        }
    } catch {
        Write-Host "  ✗ Error checking Python packages" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host "  ✗ Python not found!" -ForegroundColor Red
    Write-Host "    Install from: https://www.python.org/downloads/" -ForegroundColor Red
    $allGood = $false
}

# Check R
Write-Host "`nChecking R..." -ForegroundColor Yellow
if (Test-Command "Rscript") {
    try {
        $rVersion = Rscript --version 2>&1 | Select-Object -First 1
        Write-Host "  ✓ R installed" -ForegroundColor Green
        
        # Check tidyverse
        Write-Host "  Checking tidyverse..." -ForegroundColor Yellow
        $tidyverseCheck = Rscript -e "library(tidyverse); cat(as.character(packageVersion('tidyverse')))" 2>&1
        if ($LASTEXITCODE -eq 0) {
            $tidyVersion = $tidyverseCheck -replace ".*?(\d+\.\d+\.\d+).*",'$1'
            Write-Host "    ✓ tidyverse installed" -ForegroundColor Green
        } else {
            Write-Host "    ✗ tidyverse not installed!" -ForegroundColor Red
            Write-Host "      Install in R with: install.packages('tidyverse')" -ForegroundColor Red
            $allGood = $false
        }
        
        # Check jsonlite
        Write-Host "  Checking jsonlite..." -ForegroundColor Yellow
        $jsonliteCheck = Rscript -e "library(jsonlite); cat('ok')" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "    ✓ jsonlite installed" -ForegroundColor Green
        } else {
            Write-Host "    ✗ jsonlite not installed!" -ForegroundColor Red
            Write-Host "      Install in R with: install.packages('jsonlite')" -ForegroundColor Red
            $allGood = $false
        }
        
        # Check base64enc
        Write-Host "  Checking base64enc..." -ForegroundColor Yellow
        $base64Check = Rscript -e "library(base64enc); cat('ok')" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "    ✓ base64enc installed" -ForegroundColor Green
        } else {
            Write-Host "    ✗ base64enc not installed!" -ForegroundColor Red
            Write-Host "      Install in R with: install.packages('base64enc')" -ForegroundColor Red
            $allGood = $false
        }
    } catch {
        Write-Host "  ✗ Error checking R packages" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host "  ✗ R/Rscript not found!" -ForegroundColor Red
    Write-Host "    Install from: https://www.r-project.org/" -ForegroundColor Red
    $allGood = $false
}

# Check if node_modules exists
Write-Host "`nChecking Node.js dependencies..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "  ✓ node_modules folder exists" -ForegroundColor Green
} else {
    Write-Host "  ✗ node_modules not found!" -ForegroundColor Red
    Write-Host "    Run: npm install" -ForegroundColor Red
    $allGood = $false
}

# Summary
Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
if ($allGood) {
    Write-Host "║  ✓ All dependencies are correctly installed!              ║" -ForegroundColor Green
    Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "You're ready to start the application!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Run: " -NoNewline
    Write-Host "npm run dev" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host "║  ✗ Some dependencies are missing!                         ║" -ForegroundColor Red
    Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Please install the missing dependencies listed above." -ForegroundColor Yellow
    Write-Host "See INSTALLATION.md for detailed instructions." -ForegroundColor Yellow
    Write-Host ""
}
