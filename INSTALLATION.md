# Installation Guide for Cross-Language ML Data Studio

Follow these steps to set up all dependencies for the application.

## Step 1: Install Node.js Dependencies

```powershell
npm install
```

This will install all JavaScript dependencies including:
- Electron
- React
- Webpack
- Tailwind CSS
- Babel

## Step 2: Install Python Dependencies

### Option A: Using pip (Recommended)
```powershell
pip install pandas matplotlib
```

### Option B: Using conda
```powershell
conda install pandas matplotlib
```

### Verify Python Installation
```powershell
python -c "import pandas, matplotlib; print('Python packages installed successfully!')"
```

## Step 3: Install R Dependencies

### Launch R Console
```powershell
R
```

### Install Required Packages
```r
# In the R console
install.packages(c("tidyverse", "jsonlite", "base64enc"))

# Verify installation
library(tidyverse)
library(jsonlite)
library(base64enc)

# If successful, exit R
q()
```

### Alternative: Install from PowerShell
```powershell
Rscript -e "install.packages(c('tidyverse', 'jsonlite', 'base64enc'), repos='https://cran.r-project.org')"
```

### Verify R Installation
```powershell
Rscript -e "library(tidyverse); library(jsonlite); library(base64enc); cat('R packages installed successfully!\n')"
```

## Step 4: Verify Complete Installation

Run this PowerShell script to verify everything is installed:

```powershell
# Check Node.js
Write-Host "Node.js Version:" -ForegroundColor Green
node --version

# Check npm
Write-Host "`nnpm Version:" -ForegroundColor Green
npm --version

# Check Python
Write-Host "`nPython Version:" -ForegroundColor Green
python --version

# Check Python packages
Write-Host "`nChecking Python packages..." -ForegroundColor Green
python -c "import pandas; print(f'  ✓ pandas {pandas.__version__}')"
python -c "import matplotlib; print(f'  ✓ matplotlib {matplotlib.__version__}')"

# Check R
Write-Host "`nR Version:" -ForegroundColor Green
Rscript --version

# Check R packages
Write-Host "`nChecking R packages..." -ForegroundColor Green
Rscript -e "cat('  ✓ tidyverse', as.character(packageVersion('tidyverse')), '\n')"
Rscript -e "cat('  ✓ jsonlite', as.character(packageVersion('jsonlite')), '\n')"
Rscript -e "cat('  ✓ base64enc', as.character(packageVersion('base64enc')), '\n')"

Write-Host "`n✅ All dependencies installed successfully!" -ForegroundColor Green
Write-Host "You can now run: npm run dev" -ForegroundColor Cyan
```

## Troubleshooting

### Python Not Found
If Python is not recognized:
1. Download Python from [python.org](https://www.python.org/downloads/)
2. During installation, check "Add Python to PATH"
3. Restart PowerShell

### R Not Found
If R is not recognized:
1. Download R from [r-project.org](https://www.r-project.org/)
2. Add R to PATH:
   ```powershell
   $env:Path += ";C:\Program Files\R\R-4.x\bin"
   ```
3. Restart PowerShell

### Package Installation Fails

**For Python:**
```powershell
# Upgrade pip first
python -m pip install --upgrade pip

# Then install packages
pip install pandas matplotlib
```

**For R:**
```r
# If installation fails, try with dependencies
install.packages("tidyverse", dependencies = TRUE)
```

### Permission Errors

Run PowerShell as Administrator if you encounter permission errors.

## Quick Start After Installation

```powershell
# Development mode (with hot reload)
npm run dev

# Build for production
npm run build

# Package as desktop app
npm run package
```

## System Requirements

- **Operating System**: Windows 10/11, macOS 10.13+, Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Disk Space**: ~500MB for dependencies
- **Node.js**: v16 or higher
- **Python**: 3.7 or higher
- **R**: 4.0 or higher
