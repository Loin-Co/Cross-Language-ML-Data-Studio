# Quick Reference Guide

## 🚀 Common Commands

### Development
```powershell
# Start development server (with hot reload)
npm run dev

# Start webpack dev server only
npm start

# Start Electron only
npm run electron
```

### Building
```powershell
# Build React app for production
npm run build

# Package as desktop app
npm run package
```

### Dependency Management
```powershell
# Install all Node.js dependencies
npm install

# Install Python dependencies
pip install pandas matplotlib

# Install R dependencies (in R console)
install.packages(c("tidyverse", "jsonlite", "base64enc"))
```

### Verification
```powershell
# Run setup verification script
.\verify-setup.ps1

# Check Node.js
node --version

# Check Python
python --version

# Check R
Rscript --version
```

---

## 📂 File Locations

### Want to modify...

**UI Layout/Components**
- `src/view/App.jsx` - Main layout
- `src/view/LanguagePane.jsx` - Python/R panels
- `src/view/ControlPanel.jsx` - Dropdown controls

**Business Logic**
- `src/viewmodels/useLanguagePanelViewModel.js` - State management
- `src/viewmodels/useGlobalState.js` - Shared state

**Python Analysis**
- `src/assets/scripts/analysis_script.py`

**R Analysis**
- `src/assets/scripts/analysis_script.R`

**Electron Main Process**
- `electron/main.js` - Window & IPC setup
- `electron/ScriptExecutionService.js` - Process spawner

**Styling**
- `src/styles.css` - Global styles
- `tailwind.config.js` - Tailwind theme

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  python: { 
    500: '#3b82f6',  // Change this
  },
  r: { 
    500: '#a855f7',  // Change this
  },
}
```

### Add Visualization Type
1. Add to dropdown in `ControlPanel.jsx`:
```javascript
{ value: 'newplot', label: 'New Plot' }
```

2. Add function in `analysis_script.py`:
```python
def create_new_plot(df, column):
    # Your plot code
    pass
```

3. Add to switch in `analyze_data()`:
```python
elif plot_type == 'newplot':
    fig = create_new_plot(df, column)
```

4. Repeat for R in `analysis_script.R`

### Change Window Size
Edit `electron/main.js`:
```javascript
new BrowserWindow({
  width: 1600,  // Change this
  height: 900,  // Change this
```

---

## 🐛 Quick Fixes

### Issue: "Cannot find module 'xyz'"
```powershell
npm install
```

### Issue: "Python not found"
```powershell
# Add Python to PATH, then restart terminal
where.exe python
```

### Issue: "R packages not loading"
```r
# In R console
install.packages("tidyverse", dependencies = TRUE)
```

### Issue: Port 3000 already in use
Change port in `webpack.config.js`:
```javascript
devServer: {
  port: 3001,  // Change port
```

### Issue: Webpack build errors
```powershell
# Clear and rebuild
Remove-Item -Recurse -Force node_modules, build
npm install
npm run build
```

---

## 📊 Data Format

### CSV Requirements
- First row must be headers
- Comma-separated values
- UTF-8 encoding recommended

### Example:
```csv
age,income,category
25,50000,A
30,60000,B
```

---

## 🔍 Debugging

### Enable DevTools
Already enabled in development mode. Press `F12` or `Ctrl+Shift+I`.

### View Logs
- **Renderer Console**: F12 → Console tab
- **Main Process**: Check terminal where `npm run dev` is running

### Test Scripts Manually
```powershell
# Test Python script
python src/assets/scripts/analysis_script.py sample_data.csv scatter age

# Test R script
Rscript src/assets/scripts/analysis_script.R sample_data.csv scatter age
```

---

## 📦 Distribution

### Package for Windows
```powershell
npm run package
```
Output: `dist/win-unpacked/` or `dist/ML Data Studio Setup.exe`

### Package for Other Platforms
Edit `package.json` build config:
```json
"build": {
  "mac": { "target": "dmg" },
  "linux": { "target": "AppImage" }
}
```

---

## 🎯 Pro Tips

### Tip 1: Use Same File in Both Panels
Upload the same CSV to Python and R panels to see direct comparison.

### Tip 2: Check Performance
Compare execution time between Python and R for the same operation.

### Tip 3: Custom Datasets
Create CSV files with your own data to test specific scenarios.

### Tip 4: Hot Reload
In development mode, changes to React components reload automatically.

### Tip 5: Error Messages
Read error messages carefully - they're designed to be helpful!

---

## 📖 Documentation Map

- **README.md** → Overview & getting started
- **INSTALLATION.md** → Detailed setup instructions
- **ARCHITECTURE.md** → Technical architecture details
- **PROJECT_SUMMARY.md** → Complete project overview
- **QUICK_REFERENCE.md** → This file! Common tasks

---

## ⌨️ Keyboard Shortcuts (in Electron)

- `F12` or `Ctrl+Shift+I` → Toggle DevTools
- `Ctrl+R` → Reload window
- `Ctrl+W` → Close window
- `Alt+F4` → Quit application

---

## 🔗 Important Links

### Documentation
- [Electron Docs](https://www.electronjs.org/docs)
- [React Docs](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Pandas Docs](https://pandas.pydata.org/docs/)
- [ggplot2 Docs](https://ggplot2.tidyverse.org/)

### Package Managers
- [npm](https://www.npmjs.com/)
- [pip](https://pypi.org/)
- [CRAN](https://cran.r-project.org/)

---

## 🆘 Need Help?

1. **Run verification**: `.\verify-setup.ps1`
2. **Check documentation**: Start with `README.md`
3. **Test manually**: Run Python/R scripts directly
4. **Check logs**: Look at console in DevTools
5. **Clean install**: Delete `node_modules` and reinstall

---

**Last Updated**: December 2025  
**Version**: 1.0.0
