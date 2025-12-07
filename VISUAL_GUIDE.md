# Visual Project Overview

## 🏗️ Application Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         ELECTRON DESKTOP APPLICATION                         │
│                     Cross-Language ML Data Studio                            │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
         ┌──────────▼─────────┐         ┌──────────▼─────────┐
         │   MAIN PROCESS     │         │ RENDERER PROCESS   │
         │   (Node.js/        │◄───IPC──┤   (Chromium/       │
         │    Electron)       │────────►│    React)          │
         └──────────┬─────────┘         └──────────┬─────────┘
                    │                               │
         ┌──────────▼─────────┐         ┌──────────▼─────────┐
         │ Script Execution   │         │   React UI         │
         │ Service            │         │   Components       │
         └──────────┬─────────┘         └────────────────────┘
                    │
         ┌──────────┴─────────┐
         │                    │
    ┌────▼─────┐         ┌────▼─────┐
    │  Python  │         │    R     │
    │  Process │         │  Process │
    └──────────┘         └──────────┘
```

## 📊 MVVM Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER INTERACTION                             │
│  Click "Upload CSV" → Select file → Choose visualization        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                   ┌─────────▼─────────┐
                   │   VIEW LAYER      │
                   │   (React JSX)     │
                   │                   │
                   │  • App.jsx        │
                   │  • LanguagePane   │
                   │  • ControlPanel   │
                   │  • DataPreview    │
                   │  • MetricsCard    │
                   └─────────┬─────────┘
                             │
                         (Props/Events)
                             │
                   ┌─────────▼─────────┐
                   │ VIEWMODEL LAYER   │
                   │  (React Hooks)    │
                   │                   │
                   │  useState()       │
                   │  useCallback()    │
                   │  uploadFile()     │
                   │  updateViz()      │
                   └─────────┬─────────┘
                             │
                         (IPC Call)
                             │
                   ┌─────────▼─────────┐
                   │   MODEL LAYER     │
                   │  (Electron Main)  │
                   │                   │
                   │  ScriptService    │
                   │  spawn Python/R   │
                   └─────────┬─────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
            ┌───────▼──────┐  ┌──────▼───────┐
            │    Python    │  │      R       │
            │    Script    │  │    Script    │
            │              │  │              │
            │  • Load CSV  │  │  • Load CSV  │
            │  • Create    │  │  • Create    │
            │    Plot      │  │    Plot      │
            │  • Return    │  │  • Return    │
            │    JSON      │  │    JSON      │
            └───────┬──────┘  └──────┬───────┘
                    │                 │
                    └────────┬────────┘
                             │
                    (JSON Response)
                             │
                   ┌─────────▼─────────┐
                   │   VIEWMODEL       │
                   │   Update State    │
                   └─────────┬─────────┘
                             │
                   ┌─────────▼─────────┐
                   │      VIEW         │
                   │   Re-render UI    │
                   └───────────────────┘
```

## 🔄 Process Communication Flow

```
┌──────────────────────────────────────────────────────────────┐
│ RENDERER PROCESS (React - Sandboxed)                         │
│                                                               │
│  window.electronAPI.runPython(filepath, type, column)        │
│           │                                                   │
│           │ (Exposed via contextBridge)                      │
│           ▼                                                   │
└───────────┼───────────────────────────────────────────────────┘
            │
            │ IPC Channel: 'RUN_PYTHON'
            │
┌───────────▼───────────────────────────────────────────────────┐
│ PRELOAD SCRIPT (Security Bridge)                             │
│                                                               │
│  contextBridge.exposeInMainWorld('electronAPI', {            │
│    runPython: (args) => ipcRenderer.invoke('RUN_PYTHON',     │
│                                             args)             │
│  })                                                           │
│           │                                                   │
│           ▼                                                   │
└───────────┼───────────────────────────────────────────────────┘
            │
            │ IPC Invoke
            │
┌───────────▼───────────────────────────────────────────────────┐
│ MAIN PROCESS (Electron - Full Node.js Access)                │
│                                                               │
│  ipcMain.handle('RUN_PYTHON', async (event, args) => {       │
│    return await scriptService.spawnPythonProcess(args);      │
│  })                                                           │
│           │                                                   │
│           ▼                                                   │
│  const python = spawn('python', [script, ...args]);          │
│           │                                                   │
│           ▼                                                   │
└───────────┼───────────────────────────────────────────────────┘
            │
            │ Spawn Child Process
            │
┌───────────▼───────────────────────────────────────────────────┐
│ PYTHON PROCESS (External)                                    │
│                                                               │
│  • Read CSV file                                             │
│  • Process data with Pandas                                  │
│  • Create visualization with Matplotlib                      │
│  • Encode plot as Base64                                     │
│  • Output JSON to stdout                                     │
│           │                                                   │
│           ▼ (stdout)                                          │
│  {                                                            │
│    dataPreview: [...],                                       │
│    columns: [...],                                           │
│    plotImage: "base64string",                                │
│    metrics: { ... }                                          │
│  }                                                            │
└───────────┼───────────────────────────────────────────────────┘
            │
            │ Parse JSON
            │
┌───────────▼───────────────────────────────────────────────────┐
│ MAIN PROCESS                                                  │
│                                                               │
│  Parse stdout → Add execution time → Return to renderer      │
│           │                                                   │
│           ▼                                                   │
└───────────┼───────────────────────────────────────────────────┘
            │
            │ IPC Response
            │
┌───────────▼───────────────────────────────────────────────────┐
│ RENDERER PROCESS                                              │
│                                                               │
│  • Receive result                                            │
│  • Update React state                                        │
│  • Re-render components                                      │
│  • Display data, plot, and metrics                           │
└───────────────────────────────────────────────────────────────┘
```

## 📁 Directory Tree with Responsibilities

```
cross-language-ml-studio/
│
├── 📦 electron/                    ═══ BACKEND (Node.js)
│   ├── main.js                     ─── Window creation & IPC setup
│   ├── preload.js                  ─── Secure API exposure
│   └── ScriptExecutionService.js   ─── Process spawning logic
│
├── ⚛️ src/
│   │
│   ├── 🗂️ model/                   ═══ DATA LAYER
│   │   ├── types.js                ─── Type definitions
│   │   └── ipcChannels.js          ─── IPC constants
│   │
│   ├── 🔄 viewmodels/              ═══ BUSINESS LOGIC LAYER
│   │   ├── useLanguagePanel...js   ─── State & logic per panel
│   │   └── useGlobalState.js       ─── Shared state context
│   │
│   ├── 🎨 view/                    ═══ PRESENTATION LAYER
│   │   ├── App.jsx                 ─── Main layout
│   │   ├── LanguagePane.jsx        ─── Panel container
│   │   ├── ControlPanel.jsx        ─── Dropdowns
│   │   ├── DataPreviewTable.jsx    ─── Table component
│   │   └── MetricsCard.jsx         ─── Metrics display
│   │
│   ├── 📊 assets/scripts/          ═══ EXTERNAL PROCESSES
│   │   ├── analysis_script.py      ─── Python analysis
│   │   └── analysis_script.R       ─── R analysis
│   │
│   ├── index.js                    ─── React entry point
│   └── styles.css                  ─── Global styles
│
├── ⚙️ public/
│   └── index.html                  ─── HTML template
│
└── 🔧 Configuration Files
    ├── package.json                ─── Dependencies & scripts
    ├── webpack.config.js           ─── Build configuration
    ├── tailwind.config.js          ─── Theme configuration
    └── postcss.config.js           ─── CSS processing
```

## 🎨 UI Layout Structure

```
╔════════════════════════════════════════════════════════════════════╗
║  🎯 Cross-Language ML Data Studio                                 ║
║  Compare Python (Matplotlib) and R (ggplot2) visualizations       ║
╠════════════════════════════════════════════════════════════════════╣
║                                                                    ║
║  ┌──────────────────────────┬──────────────────────────┐          ║
║  │  🐍 PYTHON PANEL         │  📊 R PANEL              │          ║
║  ├──────────────────────────┼──────────────────────────┤          ║
║  │  [Upload CSV]            │  [Upload CSV]            │          ║
║  │                          │                          │          ║
║  │  ┌───────────────────┐   │  ┌───────────────────┐   │          ║
║  │  │ Visualization Type│   │  │ Visualization Type│   │          ║
║  │  │ [Scatter ▼]       │   │  │ [Box ▼]           │   │          ║
║  │  └───────────────────┘   │  └───────────────────┘   │          ║
║  │  ┌───────────────────┐   │  ┌───────────────────┐   │          ║
║  │  │ Select Column     │   │  │ Select Column     │   │          ║
║  │  │ [age ▼]          │   │  │ [income ▼]        │   │          ║
║  │  └───────────────────┘   │  └───────────────────┘   │          ║
║  │                          │                          │          ║
║  │  ┌───────────────────┐   │  ┌───────────────────┐   │          ║
║  │  │ Data Preview      │   │  │ Data Preview      │   │          ║
║  │  │ ┌───┬────┬─────┐ │   │  │ ┌───┬────┬─────┐ │   │          ║
║  │  │ │age│inc │score│ │   │  │ │age│inc │score│ │   │          ║
║  │  │ ├───┼────┼─────┤ │   │  │ ├───┼────┼─────┤ │   │          ║
║  │  │ │25 │50k │85.5 │ │   │  │ │25 │50k │85.5 │ │   │          ║
║  │  │ └───┴────┴─────┘ │   │  │ └───┴────┴─────┘ │   │          ║
║  │  └───────────────────┘   │  └───────────────────┘   │          ║
║  │                          │                          │          ║
║  │  ┌───────────────────┐   │  ┌───────────────────┐   │          ║
║  │  │ 📈 Visualization  │   │  │ 📈 Visualization  │   │          ║
║  │  │ (Matplotlib)      │   │  │ (ggplot2)         │   │          ║
║  │  │                   │   │  │                   │   │          ║
║  │  │   [Plot Image]    │   │  │   [Plot Image]    │   │          ║
║  │  │                   │   │  │                   │   │          ║
║  │  └───────────────────┘   │  └───────────────────┘   │          ║
║  │                          │                          │          ║
║  │  ┌───────────────────┐   │  ┌───────────────────┐   │          ║
║  │  │ ⚡ Performance    │   │  │ ⚡ Performance    │   │          ║
║  │  │ Time: 145ms       │   │  │ Time: 132ms       │   │          ║
║  │  │ Memory: 12.5MB    │   │  │ Memory: 15.2MB    │   │          ║
║  │  └───────────────────┘   │  └───────────────────┘   │          ║
║  └──────────────────────────┴──────────────────────────┘          ║
║                                                                    ║
╠════════════════════════════════════════════════════════════════════╣
║  Built with Electron, React, Python, and R | MVVM Architecture    ║
╚════════════════════════════════════════════════════════════════════╝
```

## 🔐 Security Model

```
┌────────────────────────────────────────────────────────────┐
│  RENDERER PROCESS (Sandboxed)                              │
│  • No Node.js access                                       │
│  • No direct file system access                            │
│  • Only access to window.electronAPI                       │
│  • contextIsolation: true                                  │
│  • nodeIntegration: false                                  │
└─────────────────┬──────────────────────────────────────────┘
                  │
                  │ Secure Bridge
                  │
┌─────────────────▼──────────────────────────────────────────┐
│  PRELOAD SCRIPT                                            │
│  • Runs in isolated context                               │
│  • Uses contextBridge to expose safe APIs                 │
│  • Only exposes specific methods                          │
└─────────────────┬──────────────────────────────────────────┘
                  │
                  │ IPC Channel
                  │
┌─────────────────▼──────────────────────────────────────────┐
│  MAIN PROCESS                                              │
│  • Full Node.js access                                     │
│  • File system access                                      │
│  • Can spawn processes                                     │
│  • Handles all privileged operations                       │
└────────────────────────────────────────────────────────────┘
```

## 📦 Build Pipeline

```
Source Code
    │
    ├─> React Components (.jsx)
    │       │
    │       ├─> Babel Transpile
    │       │       │
    │       │       └─> ES5 JavaScript
    │       │
    │       └─> Webpack Bundle
    │               │
    │               └─> bundle.js
    │
    ├─> Tailwind CSS (.css)
    │       │
    │       ├─> PostCSS Process
    │       │       │
    │       │       └─> Compiled CSS
    │       │
    │       └─> Inline in bundle
    │
    └─> Electron Main (.js)
            │
            └─> No transpilation needed
                    │
                    └─> Ready for execution

Final Build:
├── build/
│   ├── index.html
│   └── bundle.js
├── electron/
│   ├── main.js
│   ├── preload.js
│   └── ScriptExecutionService.js
└── src/assets/scripts/
    ├── analysis_script.py
    └── analysis_script.R
```

---

**Legend**:
- 📦 = Backend/Node.js
- ⚛️ = React/Frontend
- 🗂️ = Data/Models
- 🔄 = Logic/ViewModels
- 🎨 = UI/Views
- 📊 = External Scripts
- ⚙️ = Configuration
