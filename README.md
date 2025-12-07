# Cross-Language ML Data Studio

A desktop application built with Electron and React that enables side-by-side comparison of Python and R data analysis and visualizations. Perfect for data scientists who want to compare Matplotlib (Python) and ggplot2 (R) visualization styles.

## 🎯 Features

- **Split-Screen Interface**: Compare Python and R analysis simultaneously
- **Multiple Visualization Types**: Scatter plots, box plots, and histograms
- **Interactive Controls**: Dynamic column selection and visualization type switching
- **Performance Metrics**: Track execution time and memory usage for both languages
- **MVVM Architecture**: Clean separation of concerns with Model-View-ViewModel pattern
- **Dark Mode UI**: Beautiful dark theme with language-specific color coding (Blue for Python, Purple for R)

## 🏗️ Architecture

This application follows the **MVVM (Model-View-ViewModel)** pattern:

### Model Layer (`src/model/`)
- **types.js**: Data type definitions and schemas
- **ipcChannels.js**: IPC communication constants
- **ScriptExecutionService.js** (Electron Main): Spawns Python/R processes

### ViewModel Layer (`src/viewmodels/`)
- **useLanguagePanelViewModel.js**: Core hook managing state and business logic for each pane
- **useGlobalState.js**: Optional shared state between Python and R panels

### View Layer (`src/view/`)
- **App.jsx**: Main application layout
- **LanguagePane.jsx**: Reusable component for Python/R panes
- **ControlPanel.jsx**: Visualization controls (dropdowns)
- **DataPreviewTable.jsx**: Data table display
- **MetricsCard.jsx**: Performance metrics display

## 📋 Prerequisites

Before running this application, ensure you have:

### Required Software
1. **Node.js** (v16 or higher)
2. **Python 3.x** with the following packages:
   ```bash
   pip install pandas matplotlib
   ```
3. **R 4.x** with the following packages:
   ```r
   install.packages(c("tidyverse", "jsonlite", "base64enc"))
   ```

### Verify Installation
```powershell
# Check Node.js
node --version

# Check Python
python --version

# Check R
Rscript --version
```

## 🚀 Getting Started

### 1. Install Dependencies
```powershell
npm install
```

### 2. Development Mode
Run the application in development mode with hot reload:
```powershell
npm run dev
```

This will:
- Start the webpack dev server on http://localhost:3000
- Launch the Electron application
- Enable automatic reloading on file changes

### 3. Build for Production
```powershell
# Build React app
npm run build

# Package Electron app
npm run package
```

## 📖 Usage Guide

### Loading Data
1. Click the "Upload CSV" button on either the Python or R panel
2. Select a CSV file from your system
3. The application will automatically:
   - Load and preview the data (first 5 rows)
   - Detect numeric columns
   - Generate a default visualization

### Changing Visualizations
1. Use the **Visualization Type** dropdown to select:
   - Scatter Plot
   - Box Plot
   - Histogram
2. Use the **Select Column** dropdown to choose which column to visualize
3. The plot updates automatically when you change settings

### Comparing Languages
- Upload the same CSV file to both panels
- Choose the same visualization type and column
- Compare the visual styles and performance metrics side-by-side

## 📁 Project Structure

```
cross-language-ml-studio/
├── electron/
│   ├── main.js                    # Electron main process
│   ├── preload.js                 # IPC bridge
│   └── ScriptExecutionService.js  # Python/R process spawner
├── public/
│   └── index.html                 # HTML template
├── src/
│   ├── assets/
│   │   └── scripts/
│   │       ├── analysis_script.py # Python analysis script
│   │       └── analysis_script.R  # R analysis script
│   ├── model/
│   │   ├── types.js               # Type definitions
│   │   └── ipcChannels.js         # IPC constants
│   ├── viewmodels/
│   │   ├── useLanguagePanelViewModel.js
│   │   └── useGlobalState.js
│   ├── view/
│   │   ├── App.jsx                # Main app component
│   │   ├── LanguagePane.jsx       # Language panel component
│   │   ├── ControlPanel.jsx       # Controls component
│   │   ├── DataPreviewTable.jsx   # Table component
│   │   └── MetricsCard.jsx        # Metrics component
│   ├── index.js                   # React entry point
│   └── styles.css                 # Global styles
├── package.json
├── webpack.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 UI Components

### Color Scheme
- **Python Panel**: Blue theme (`#3b82f6`)
- **R Panel**: Purple theme (`#a855f7`)
- **Background**: Dark gray (`#111827`, `#1f2937`)

### Responsive Layout
- Split-screen grid layout
- Scrollable panels
- Adaptive component sizing

## 🔧 Configuration

### Tailwind CSS
Custom color palette defined in `tailwind.config.js`:
```javascript
colors: {
  python: { /* Blue shades */ },
  r: { /* Purple shades */ }
}
```

### Webpack
Development server runs on port 3000 with hot module replacement enabled.

## 📊 Sample Data

Create a sample CSV file to test the application:

```csv
age,income,score,category
25,50000,85.5,A
30,60000,90.2,B
35,75000,88.7,A
40,80000,92.1,C
28,55000,87.3,B
```

## 🐛 Troubleshooting

### Python/R Not Found
Ensure Python and R are in your system PATH:
```powershell
# Add to PATH if needed
$env:Path += ";C:\Python39;C:\Program Files\R\R-4.x\bin"
```

### Missing Python Packages
```bash
pip install pandas matplotlib
```

### Missing R Packages
```r
install.packages(c("tidyverse", "jsonlite", "base64enc"))
```

### Electron Not Starting
```powershell
# Clear node modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

## 🛠️ Development

### Adding New Visualization Types
1. Update the visualization types in `ControlPanel.jsx`
2. Add corresponding functions in `analysis_script.py` and `analysis_script.R`
3. Update the switch statements in both scripts

### Modifying the UI
- Edit React components in `src/view/`
- Update Tailwind classes for styling
- Modify `src/styles.css` for global styles

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- UI powered by [React](https://reactjs.org/) and [Tailwind CSS](https://tailwindcss.com/)
- Data analysis using [Pandas](https://pandas.pydata.org/) and [Tidyverse](https://www.tidyverse.org/)
- Visualizations with [Matplotlib](https://matplotlib.org/) and [ggplot2](https://ggplot2.tidyverse.org/)

---

**Built with ❤️ for the Data Science Community**
