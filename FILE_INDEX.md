# 📁 Complete Project File Index

## 🎯 Quick Navigation

This index provides a complete overview of all files in the project and their purposes.

---

## 📦 Root Directory

| File | Purpose | Category |
|------|---------|----------|
| `package.json` | Node.js dependencies, scripts, and project metadata | Configuration |
| `webpack.config.js` | Webpack bundler configuration for React app | Build Config |
| `tailwind.config.js` | Tailwind CSS theme and color scheme | Styling Config |
| `postcss.config.js` | PostCSS configuration for Tailwind processing | Build Config |
| `.gitignore` | Git ignore rules for node_modules, build files, etc. | Version Control |
| `sample_data.csv` | Sample dataset for testing (20 rows, 6 columns) | Sample Data |
| `verify-setup.ps1` | PowerShell script to verify all dependencies | Setup Tool |

---

## 📚 Documentation Files

| File | Purpose | Audience |
|------|---------|----------|
| `README.md` | Main project overview and getting started guide | Everyone |
| `INSTALLATION.md` | Detailed step-by-step installation instructions | New Users |
| `ARCHITECTURE.md` | MVVM architecture deep dive with diagrams | Developers |
| `PROJECT_SUMMARY.md` | Complete project summary with features and specs | Everyone |
| `QUICK_REFERENCE.md` | Quick reference for common commands and tasks | Users |
| `VISUAL_GUIDE.md` | Visual diagrams of architecture and data flow | Developers |
| `SETUP_CHECKLIST.md` | Interactive checklist for setup progress tracking | New Users |
| `GETTING_STARTED.md` | Beginner-friendly step-by-step guide | First-timers |

**Recommended Reading Order**:
1. Start: `GETTING_STARTED.md`
2. Overview: `README.md`
3. Setup: `INSTALLATION.md`
4. Reference: `QUICK_REFERENCE.md`
5. Deep Dive: `ARCHITECTURE.md`

---

## 🖥️ Electron (Main Process)

**Directory**: `electron/`

| File | Lines | Purpose |
|------|-------|---------|
| `main.js` | ~60 | Electron main process entry point, window creation, IPC handlers |
| `preload.js` | ~10 | Secure bridge between renderer and main (contextBridge) |
| `ScriptExecutionService.js` | ~100 | Spawns and manages Python/R child processes |

**Technology**: Node.js, Electron IPC

---

## 🌐 Public Assets

**Directory**: `public/`

| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | ~15 | HTML template for React application |

---

## ⚛️ React Application

**Directory**: `src/`

### Entry Point
| File | Lines | Purpose |
|------|-------|---------|
| `index.js` | ~10 | React application entry point, renders App component |
| `styles.css` | ~30 | Global Tailwind CSS styles and custom scrollbar |

---

## 🗂️ Model Layer

**Directory**: `src/model/`

| File | Lines | Purpose | Layer |
|------|-------|---------|-------|
| `types.js` | ~25 | TypeScript-style type definitions for data structures | MODEL |
| `ipcChannels.js` | ~10 | Constants for IPC channel names | MODEL |

**Purpose**: Data definitions and communication contracts

---

## 🔄 ViewModel Layer

**Directory**: `src/viewmodels/`

| File | Lines | Purpose | Layer |
|------|-------|---------|-------|
| `useLanguagePanelViewModel.js` | ~120 | Core state management hook for Python/R panels | VIEWMODEL |
| `useGlobalState.js` | ~30 | Global context provider for shared state | VIEWMODEL |

**Purpose**: Business logic, state management, IPC communication

**Key Features**:
- File upload handling
- Visualization updates
- Error handling
- Loading states
- IPC calls to Electron main process

---

## 🎨 View Layer

**Directory**: `src/view/`

| File | Lines | Purpose | Component Type |
|------|-------|---------|----------------|
| `App.jsx` | ~60 | Main application layout, header, footer | Container |
| `LanguagePane.jsx` | ~150 | Reusable Python/R panel container | Container |
| `ControlPanel.jsx` | ~60 | Visualization controls (dropdowns) | Presentational |
| `DataPreviewTable.jsx` | ~55 | Data table display (first 5 rows) | Presentational |
| `MetricsCard.jsx` | ~35 | Performance metrics display | Presentational |

**Purpose**: Pure UI components with no business logic

**Design Pattern**: Props down, events up

---

## 📊 External Scripts

**Directory**: `src/assets/scripts/`

| File | Lines | Language | Libraries |
|------|-------|----------|-----------|
| `analysis_script.py` | ~180 | Python 3.x | pandas, matplotlib, tracemalloc |
| `analysis_script.R` | ~220 | R 4.x | tidyverse, ggplot2, jsonlite |

**Purpose**: Data analysis and visualization

**Features**:
- CSV file loading
- Three plot types: scatter, box, histogram
- Base64 image encoding
- JSON output
- Performance metrics

**Input**: Command line args: `[filepath, plot_type, column]`  
**Output**: JSON to stdout with data preview, plot image, metrics

---

## 📊 Complete File Tree

```
cross-language-ml-studio/
│
├── 📄 Configuration Files (7)
│   ├── package.json
│   ├── webpack.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .gitignore
│   ├── verify-setup.ps1
│   └── sample_data.csv
│
├── 📚 Documentation (8)
│   ├── README.md
│   ├── INSTALLATION.md
│   ├── ARCHITECTURE.md
│   ├── PROJECT_SUMMARY.md
│   ├── QUICK_REFERENCE.md
│   ├── VISUAL_GUIDE.md
│   ├── SETUP_CHECKLIST.md
│   └── GETTING_STARTED.md
│
├── 🖥️ electron/ (3)
│   ├── main.js
│   ├── preload.js
│   └── ScriptExecutionService.js
│
├── 🌐 public/ (1)
│   └── index.html
│
└── ⚛️ src/
    ├── 📄 Entry (2)
    │   ├── index.js
    │   └── styles.css
    │
    ├── 🗂️ model/ (2)
    │   ├── types.js
    │   └── ipcChannels.js
    │
    ├── 🔄 viewmodels/ (2)
    │   ├── useLanguagePanelViewModel.js
    │   └── useGlobalState.js
    │
    ├── 🎨 view/ (5)
    │   ├── App.jsx
    │   ├── LanguagePane.jsx
    │   ├── ControlPanel.jsx
    │   ├── DataPreviewTable.jsx
    │   └── MetricsCard.jsx
    │
    └── 📊 assets/scripts/ (2)
        ├── analysis_script.py
        └── analysis_script.R
```

---

## 📈 File Statistics

### By Category
- **Documentation**: 8 files (~5,000 lines)
- **Configuration**: 7 files (~200 lines)
- **Source Code**: 17 files (~1,100 lines)
- **Total Project**: **32 files** (~6,300 lines)

### By Technology
- **JavaScript/JSX**: 14 files
- **Python**: 1 file
- **R**: 1 file
- **JSON/Config**: 4 files
- **Markdown**: 8 files
- **HTML**: 1 file
- **CSS**: 1 file
- **PowerShell**: 1 file

### By Layer (MVVM)
- **Model**: 2 files (types, IPC channels)
- **ViewModel**: 2 files (state hooks)
- **View**: 5 files (React components)
- **Services**: 3 files (Electron, scripts)

---

## 🔍 Find Files By Purpose

### Need to modify UI/styling?
→ `src/view/*.jsx`, `tailwind.config.js`, `src/styles.css`

### Need to change business logic?
→ `src/viewmodels/*.js`

### Need to modify Python analysis?
→ `src/assets/scripts/analysis_script.py`

### Need to modify R analysis?
→ `src/assets/scripts/analysis_script.R`

### Need to change Electron behavior?
→ `electron/main.js`, `electron/ScriptExecutionService.js`

### Need help with setup?
→ `GETTING_STARTED.md`, `INSTALLATION.md`, `verify-setup.ps1`

### Need to understand architecture?
→ `ARCHITECTURE.md`, `VISUAL_GUIDE.md`

### Need quick commands?
→ `QUICK_REFERENCE.md`

---

## 🎯 Critical Files (Must Not Delete)

**Essential for Running**:
- ✅ `package.json` - Dependencies and scripts
- ✅ `electron/main.js` - Electron entry point
- ✅ `src/index.js` - React entry point
- ✅ `src/view/App.jsx` - Main UI component
- ✅ `src/assets/scripts/*.py` - Python analysis
- ✅ `src/assets/scripts/*.R` - R analysis

**Safe to Delete**:
- ❌ Documentation files (won't affect app)
- ❌ `sample_data.csv` (example data only)
- ❌ `verify-setup.ps1` (optional helper)

---

## 📝 File Naming Conventions

| Pattern | Example | Meaning |
|---------|---------|---------|
| `*.jsx` | `App.jsx` | React component file |
| `use*.js` | `useLanguagePanelViewModel.js` | React custom hook |
| `*.config.js` | `webpack.config.js` | Configuration file |
| `*_script.*` | `analysis_script.py` | External script |
| `*.md` | `README.md` | Markdown documentation |

---

## 🔒 Security-Sensitive Files

| File | Sensitivity | Why |
|------|-------------|-----|
| `electron/preload.js` | HIGH | Security bridge - only expose safe APIs |
| `electron/main.js` | HIGH | Has full Node.js access |
| `package.json` | MEDIUM | Manages dependencies |
| `src/view/*.jsx` | LOW | Sandboxed renderer |

**Best Practice**: Never modify `preload.js` to expose Node.js directly to renderer!

---

## 🎨 Files by Color Scheme

### Python Theme (Blue)
- All Python panel components use blue (`#3b82f6`)
- Files: `LanguagePane.jsx`, `ControlPanel.jsx`, theme in `tailwind.config.js`

### R Theme (Purple)
- All R panel components use purple (`#a855f7`)
- Files: Same as Python but with different color prop

### Dark Theme
- Background: `#111827`, `#1f2937`
- Defined in: `tailwind.config.js`, `public/index.html`

---

## 📦 Dependencies Map

### Runtime Dependencies (package.json)
- `react` → UI library
- `react-dom` → React renderer

### Dev Dependencies
- `electron` → Desktop framework
- `webpack` → Bundler
- `babel` → Transpiler
- `tailwindcss` → CSS framework

### Python Dependencies (requirements.txt equivalent)
- `pandas` → Data manipulation
- `matplotlib` → Visualization

### R Dependencies (DESCRIPTION equivalent)
- `tidyverse` → Data manipulation & ggplot2
- `jsonlite` → JSON handling
- `base64enc` → Image encoding

---

## 🚀 Build Output Files

After running `npm run build`:
```
build/
├── index.html (generated from public/index.html)
└── bundle.js (compiled from src/**/*.jsx + styles)
```

After running `npm run package`:
```
dist/
├── win-unpacked/ (Windows portable)
└── ML Data Studio Setup.exe (Windows installer)
```

**Note**: These folders are in `.gitignore` and not tracked

---

## 📊 Line Count by File Type

| Type | Files | Approx Lines | Percentage |
|------|-------|--------------|------------|
| Documentation | 8 | 5,000 | 79% |
| JavaScript/JSX | 14 | 1,000 | 16% |
| Python | 1 | 180 | 3% |
| R | 1 | 220 | 3% |

**Total**: ~6,400 lines across 32 files

---

## 🎯 File Importance Rating

| Rating | Files | Examples |
|--------|-------|----------|
| ⭐⭐⭐⭐⭐ Critical | 8 | `main.js`, `App.jsx`, `package.json`, scripts |
| ⭐⭐⭐⭐ Important | 10 | All ViewModel and View files |
| ⭐⭐⭐ Helpful | 7 | Configuration files, Model files |
| ⭐⭐ Optional | 8 | Documentation (helpful but not required to run) |

---

This index is comprehensive and up-to-date as of **December 2025**.

For the most current file structure, run:
```powershell
tree /F /A
```

**Total Files Created**: 32  
**Total Directories**: 8  
**Project Status**: ✅ Complete and Ready to Use
