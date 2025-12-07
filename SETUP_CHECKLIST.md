# Setup Checklist

Use this checklist to track your progress setting up the Cross-Language ML Data Studio.

## ✅ Prerequisites

### System Requirements
- [ ] Windows 10/11, macOS 10.13+, or Linux
- [ ] At least 4GB RAM (8GB recommended)
- [ ] ~500MB free disk space

### Required Software Installation

#### Node.js & npm
- [ ] Node.js v16+ installed
- [ ] Verify: `node --version` shows v16.x.x or higher
- [ ] npm installed
- [ ] Verify: `npm --version` works

**Installation**: Download from https://nodejs.org/

---

#### Python 3.x
- [ ] Python 3.7+ installed
- [ ] Verify: `python --version` shows 3.x.x
- [ ] Python added to PATH
- [ ] pip installed
- [ ] Verify: `pip --version` works

**Installation**: Download from https://python.org/downloads/
**Important**: Check "Add Python to PATH" during installation

---

#### R 4.x
- [ ] R 4.0+ installed
- [ ] Verify: `Rscript --version` works
- [ ] R added to PATH

**Installation**: Download from https://www.r-project.org/

---

## 📦 Project Setup

### Initial Setup
- [ ] Navigate to project directory
- [ ] Run `npm install`
- [ ] Wait for all Node.js packages to install
- [ ] Verify: `node_modules` folder exists

### Python Dependencies
- [ ] Run `pip install pandas matplotlib`
- [ ] Verify pandas: `python -c "import pandas; print('OK')"`
- [ ] Verify matplotlib: `python -c "import matplotlib; print('OK')"`

### R Dependencies
- [ ] Launch R console
- [ ] Run `install.packages(c("tidyverse", "jsonlite", "base64enc"))`
- [ ] Wait for packages to install (this may take a while)
- [ ] Verify tidyverse: `library(tidyverse)` (no errors)
- [ ] Verify jsonlite: `library(jsonlite)` (no errors)
- [ ] Verify base64enc: `library(base64enc)` (no errors)
- [ ] Exit R console: `q()`

---

## 🔍 Verification

### Automated Verification
- [ ] Run `.\verify-setup.ps1` (PowerShell)
- [ ] All checks show ✓ (green checkmarks)
- [ ] No ✗ (red X marks)

### Manual Verification

#### Test Python Script
```powershell
python src/assets/scripts/analysis_script.py sample_data.csv scatter age
```
- [ ] Command runs without errors
- [ ] Outputs JSON data
- [ ] No "Module not found" errors

#### Test R Script
```powershell
Rscript src/assets/scripts/analysis_script.R sample_data.csv scatter age
```
- [ ] Command runs without errors
- [ ] Outputs JSON data
- [ ] No "package not found" errors

---

## 🚀 First Run

### Development Mode
- [ ] Run `npm run dev`
- [ ] Webpack dev server starts (http://localhost:3000)
- [ ] Electron window opens automatically
- [ ] No errors in terminal
- [ ] Application UI appears

### UI Elements Visible
- [ ] Header: "Cross-Language ML Data Studio"
- [ ] Two panels visible (Python and R)
- [ ] Blue theme on left (Python)
- [ ] Purple theme on right (R)
- [ ] "Upload CSV" buttons visible on both panels
- [ ] Footer text visible

---

## 🧪 Functionality Tests

### Upload Test
- [ ] Click "Upload CSV" on Python panel
- [ ] File dialog opens
- [ ] Select `sample_data.csv`
- [ ] Data preview appears (5 rows)
- [ ] Columns listed in dropdown
- [ ] Visualization appears
- [ ] Metrics card shows execution time and memory

### Visualization Test
- [ ] Change visualization type dropdown
- [ ] Plot updates automatically
- [ ] Try "Scatter Plot"
- [ ] Try "Box Plot"
- [ ] Try "Histogram"
- [ ] All plots render correctly

### Column Selection Test
- [ ] Change column dropdown
- [ ] Plot updates with new column
- [ ] Try different columns
- [ ] All columns work

### R Panel Test
- [ ] Upload same file to R panel
- [ ] Data preview appears
- [ ] Visualization appears
- [ ] Metrics card shows data
- [ ] R visualization style different from Python

---

## 🎯 Final Checks

### Performance
- [ ] Application responds quickly
- [ ] No freezing or hanging
- [ ] File uploads process in reasonable time (<5 seconds)
- [ ] Visualization updates are fast

### Error Handling
- [ ] Try uploading invalid file (test error handling)
- [ ] Error message appears (not crash)
- [ ] Application remains usable after error

### UI/UX
- [ ] Text is readable
- [ ] Colors look good
- [ ] Layout is balanced
- [ ] No overlapping elements
- [ ] Scrolling works if needed

---

## 📚 Documentation Review

### Read Through
- [ ] Read `README.md` (overview)
- [ ] Read `INSTALLATION.md` (setup guide)
- [ ] Skim `ARCHITECTURE.md` (technical details)
- [ ] Bookmark `QUICK_REFERENCE.md` (common tasks)
- [ ] Review `PROJECT_SUMMARY.md` (complete overview)

---

## 🎓 Next Steps

### Learning
- [ ] Understand MVVM architecture
- [ ] Review file structure
- [ ] Explore React components
- [ ] Check Python script logic
- [ ] Check R script logic

### Customization
- [ ] Try changing theme colors
- [ ] Experiment with different datasets
- [ ] Consider adding new visualization types
- [ ] Think about features you'd like to add

### Advanced
- [ ] Build production version (`npm run build`)
- [ ] Package as desktop app (`npm run package`)
- [ ] Test packaged app
- [ ] Share with others

---

## 🐛 Troubleshooting Checklist

If something doesn't work:

- [ ] Restart terminal/PowerShell
- [ ] Run `.\verify-setup.ps1` again
- [ ] Check for error messages in:
  - [ ] Terminal (where `npm run dev` is running)
  - [ ] Electron DevTools (F12)
- [ ] Try clearing cache:
  ```powershell
  Remove-Item -Recurse -Force node_modules
  npm install
  ```
- [ ] Verify Python/R packages installed correctly
- [ ] Check that Python and R are in PATH

---

## ✨ Success Criteria

You're ready to use the application when:

✅ `npm run dev` starts without errors  
✅ Electron window opens showing the UI  
✅ Both Python and R panels work  
✅ File uploads and visualizations work  
✅ No critical errors in console  
✅ All basic features functional  

---

## 📝 Notes Section

Use this space for your own notes:

**Issues Encountered**:
- 
- 
- 

**Solutions Found**:
- 
- 
- 

**Custom Modifications**:
- 
- 
- 

---

**Setup Date**: ________________  
**Completed By**: ________________  
**Status**: ☐ In Progress  ☐ Complete  ☐ Needs Review

---

**Congratulations! 🎉**

When all checkboxes above are marked, you've successfully set up the Cross-Language ML Data Studio!
