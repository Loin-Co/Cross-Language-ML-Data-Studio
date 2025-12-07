# Getting Started - First Time Users

Welcome! This guide will help you get the application running in just a few steps.

## 🎯 What You'll Do

1. Install required software (Node.js, Python, R)
2. Install project dependencies
3. Start the application
4. Upload data and explore!

**Estimated Time**: 15-20 minutes (if you need to install everything)

---

## Step 1: Install Required Software (One-Time Setup)

### 1.1 Install Node.js

**What is it?**: JavaScript runtime needed for the application  
**Download**: https://nodejs.org/  
**Choose**: LTS (Long Term Support) version  

**Installation Steps**:
1. Download the installer
2. Run the installer
3. Click "Next" through all steps
4. **Important**: Keep all default settings
5. Finish installation

**Verify Installation**:
Open PowerShell and type:
```powershell
node --version
```
You should see something like: `v18.17.0` ✅

---

### 1.2 Install Python

**What is it?**: Programming language for data analysis  
**Download**: https://www.python.org/downloads/  
**Choose**: Latest Python 3.x version  

**Installation Steps**:
1. Download the installer
2. Run the installer
3. ⚠️ **IMPORTANT**: Check the box "Add Python to PATH"
4. Click "Install Now"
5. Wait for installation to complete

**Verify Installation**:
```powershell
python --version
```
You should see something like: `Python 3.11.0` ✅

**Install Python Packages**:
```powershell
pip install pandas matplotlib
```
This will take a minute or two. Wait for it to finish.

---

### 1.3 Install R

**What is it?**: Statistical programming language  
**Download**: https://www.r-project.org/  
**Choose**: Download R for Windows (or your OS)  

**Installation Steps**:
1. Click "Download R for Windows"
2. Click "base"
3. Download the installer
4. Run the installer
5. Click "Next" through all steps
6. Finish installation

**Verify Installation**:
```powershell
Rscript --version
```
You should see R version information ✅

**Install R Packages**:

Option A - Using PowerShell (Recommended):
```powershell
Rscript -e "install.packages(c('tidyverse', 'jsonlite', 'base64enc'), repos='https://cran.r-project.org')"
```

Option B - Using R Console:
1. Type `R` in PowerShell to start R
2. Type:
```r
install.packages(c("tidyverse", "jsonlite", "base64enc"))
```
3. Wait for installation (this can take 5-10 minutes)
4. Type `q()` to exit R

---

## Step 2: Install Project Dependencies

Open PowerShell and navigate to the project folder:
```powershell
cd "d:\Emerging Tech\Machine Learning"
```

Install Node.js packages:
```powershell
npm install
```

This will take 2-3 minutes. You'll see a lot of text scrolling by - this is normal!

---

## Step 3: Verify Everything is Installed

Run the verification script:
```powershell
.\verify-setup.ps1
```

You should see green checkmarks (✓) for everything.  
If you see red X marks (✗), go back and install the missing items.

---

## Step 4: Start the Application

Run this command:
```powershell
npm run dev
```

**What happens**:
1. You'll see text scrolling in PowerShell (leave this open!)
2. After a few seconds, a desktop window will open
3. You'll see the application with two panels (Python and R)

**If it worked**: Congratulations! The app is running! 🎉

---

## Step 5: Try It Out!

### Upload a File

1. Click the **"Upload CSV"** button on the Python panel (left side, blue)
2. Navigate to the project folder
3. Select **`sample_data.csv`**
4. Click "Open"

**What you'll see**:
- A table showing the first 5 rows of data
- A visualization (scatter plot by default)
- Performance metrics (execution time and memory)

### Change the Visualization

Try the dropdown menus:
1. **Visualization Type**: Change to "Box Plot" or "Histogram"
2. **Select Column**: Choose a different column like "income" or "score"

The plot will update automatically!

### Try the R Panel

Do the same thing on the right panel (purple) to see how R visualizes the same data differently.

---

## Step 6: Stop the Application

When you're done:
1. Close the Electron window
2. In PowerShell, press `Ctrl+C` to stop the dev server
3. Type `Y` and press Enter when asked

---

## 🎓 What Just Happened?

You ran a **desktop application** that:
- ✅ Loaded CSV data
- ✅ Ran Python code to analyze it
- ✅ Ran R code to analyze it
- ✅ Displayed both results side-by-side
- ✅ Tracked performance metrics

All from your own computer! No internet needed (after initial setup).

---

## 🆘 Troubleshooting for Beginners

### "Command not found" errors

**Problem**: PowerShell doesn't recognize `python`, `node`, or `Rscript`  
**Solution**: 
1. Make sure you checked "Add to PATH" during installation
2. Close and reopen PowerShell
3. If still not working, restart your computer

### "Module not found" errors

**Problem**: Python or R packages not installed  
**Solution**:
```powershell
# For Python
pip install pandas matplotlib

# For R
Rscript -e "install.packages(c('tidyverse', 'jsonlite', 'base64enc'))"
```

### "npm install" fails

**Problem**: Network issues or permission errors  
**Solution**:
1. Make sure you're connected to the internet
2. Try running PowerShell as Administrator
3. Run `npm install` again

### Application window doesn't open

**Problem**: Dev server not ready yet  
**Solution**: Wait 10-15 seconds after running `npm run dev`

### Stuck or confused?

**Check**:
1. Run `.\verify-setup.ps1` - did everything pass?
2. Read the error messages carefully - they often tell you what's wrong
3. Check `INSTALLATION.md` for detailed instructions

---

## 📚 Next Steps

Now that it's working:

### Learn More
- Read `README.md` for a full overview
- Check `QUICK_REFERENCE.md` for common tasks
- Explore `ARCHITECTURE.md` to understand how it works

### Experiment
- Try your own CSV files
- Change visualization types
- Compare Python vs R styles

### Customize
- Modify colors in `tailwind.config.js`
- Add new plot types in the scripts
- Adjust window size in `electron/main.js`

---

## 🎯 Key Commands to Remember

| Command | What It Does |
|---------|-------------|
| `npm run dev` | Start the application in development mode |
| `npm install` | Install/update dependencies |
| `.\verify-setup.ps1` | Check if everything is installed correctly |
| `Ctrl+C` | Stop the dev server |
| `F12` | Open developer tools (in app) |

---

## 💡 Tips

1. **Keep PowerShell open** while the app is running
2. **Don't close the terminal** - that's where the dev server runs
3. **Use F12** in the app to see developer tools (like in a web browser)
4. **Sample data provided** - use `sample_data.csv` to test
5. **Hot reload enabled** - if you edit code, changes appear automatically

---

## ✅ Success Checklist

- [ ] Node.js installed and verified
- [ ] Python installed with packages
- [ ] R installed with packages
- [ ] `npm install` completed successfully
- [ ] `.\verify-setup.ps1` shows all green checkmarks
- [ ] `npm run dev` opens the application
- [ ] Uploaded `sample_data.csv` successfully
- [ ] Saw visualization appear
- [ ] Tried different plot types
- [ ] Compared Python and R visualizations

If you checked all boxes: **You're ready to go!** 🚀

---

## 🎉 You Did It!

You've successfully:
- ✅ Set up a complete development environment
- ✅ Installed Node.js, Python, and R
- ✅ Run an Electron-React desktop application
- ✅ Executed Python and R code from the app
- ✅ Visualized data with both languages

**This is no small feat!** You're now ready to explore and customize the application.

Welcome to the world of cross-language data science! 🎊

---

**Questions?** Check the other documentation files:
- `README.md` - Complete overview
- `INSTALLATION.md` - Detailed setup guide  
- `QUICK_REFERENCE.md` - Common commands
- `TROUBLESHOOTING.md` - Common issues and solutions

**Happy analyzing!** 📊📈
