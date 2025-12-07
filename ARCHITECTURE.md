# MVVM Architecture Documentation

## Overview

This application implements the **Model-View-ViewModel (MVVM)** architectural pattern, providing a clear separation of concerns between data, business logic, and presentation.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         VIEW LAYER                              │
│  (React Components - Pure UI, No Business Logic)                │
├─────────────────────────────────────────────────────────────────┤
│  App.jsx                                                         │
│    ├── LanguagePane.jsx (Python)                                │
│    │     ├── ControlPanel.jsx                                   │
│    │     ├── DataPreviewTable.jsx                               │
│    │     └── MetricsCard.jsx                                    │
│    └── LanguagePane.jsx (R)                                     │
│          ├── ControlPanel.jsx                                   │
│          ├── DataPreviewTable.jsx                               │
│          └── MetricsCard.jsx                                    │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      VIEWMODEL LAYER                            │
│  (React Hooks - State Management & Business Logic)              │
├─────────────────────────────────────────────────────────────────┤
│  useLanguagePanelViewModel.js                                   │
│    • Manages state (isLoading, dataPreview, plotUrl, etc.)      │
│    • Business logic (uploadFile, updateVisualizationSettings)   │
│    • Communicates with Model via IPC                            │
│                                                                  │
│  useGlobalState.js                                              │
│    • Shared state between panels                                │
│    • Cross-panel synchronization                                │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                       MODEL LAYER                               │
│  (Electron Main Process + External Scripts)                     │
├─────────────────────────────────────────────────────────────────┤
│  ScriptExecutionService.js (Electron Main)                      │
│    • spawnPythonProcess()                                       │
│    • spawnRProcess()                                            │
│    • Process management & error handling                        │
│                                                                  │
│  types.js                                                        │
│    • Data type definitions                                       │
│    • AnalysisResult schema                                      │
│                                                                  │
│  ipcChannels.js                                                 │
│    • IPC communication constants                                │
│                                                                  │
│  External Scripts:                                              │
│    ├── analysis_script.py (Python + Pandas + Matplotlib)        │
│    └── analysis_script.R (R + Tidyverse + ggplot2)             │
└─────────────────────────────────────────────────────────────────┘
```

## Layer Responsibilities

### 1. MODEL Layer (`src/model/`, `electron/`, `src/assets/scripts/`)

**Purpose**: Data management, business rules, and external service communication

**Components**:
- **types.js**: Defines the data contract
  ```javascript
  AnalysisResult {
    dataPreview: Array<Object>
    columns: Array<string>
    rowCount: number
    plotImage: string (base64)
    metrics: { executionTime, memoryUsage }
  }
  ```

- **ScriptExecutionService.js**: Core service for executing external scripts
  - Spawns Python/R child processes
  - Manages process lifecycle
  - Handles stdout/stderr
  - Calculates execution time
  - Returns structured AnalysisResult

- **ipcChannels.js**: Communication channel definitions
  - `RUN_PYTHON`: Execute Python analysis
  - `RUN_R`: Execute R analysis

- **analysis_script.py**: Python implementation
  - Data loading (pandas)
  - Visualization (matplotlib)
  - Memory tracking (tracemalloc)
  - JSON output

- **analysis_script.R**: R implementation
  - Data loading (readr)
  - Visualization (ggplot2)
  - Performance metrics
  - JSON output

**Key Principles**:
- ✅ Contains all data access logic
- ✅ No UI dependencies
- ✅ Reusable across different views
- ✅ Testable in isolation

---

### 2. VIEWMODEL Layer (`src/viewmodels/`)

**Purpose**: Presentation logic, state management, and coordination between Model and View

**Components**:

#### `useLanguagePanelViewModel.js`
The core hook that manages a single language panel.

**State Management**:
```javascript
{
  isLoading: boolean,
  error: string | null,
  dataPreview: Array<Object>,
  columns: Array<string>,
  rowCount: number,
  plotUrl: string | null,
  metrics: { executionTime, memoryUsage },
  selectedVisualization: 'scatter' | 'box' | 'histogram',
  selectedColumn: string,
  currentFile: string | null
}
```

**Methods**:
- `uploadFile(file)`: Handles file upload and initial analysis
- `updateVisualizationSettings(vizType, column)`: Re-runs analysis with new settings
- `clearData()`: Resets all state

**Business Logic**:
1. Validates user input
2. Calls appropriate IPC method (Python or R)
3. Processes results
4. Updates UI state
5. Handles errors gracefully

#### `useGlobalState.js`
Context provider for shared state.

**Purpose**:
- Synchronize file selection across panels (optional)
- Enable comparison mode
- Share global settings

**Key Principles**:
- ✅ Contains all presentation logic
- ✅ No direct DOM manipulation
- ✅ No knowledge of Model implementation details
- ✅ Exposes only what View needs

---

### 3. VIEW Layer (`src/view/`)

**Purpose**: Pure UI components with data binding

**Components**:

#### `App.jsx`
- Main application shell
- Layout structure (header, footer, split-screen)
- Wraps app in GlobalStateProvider
- Instantiates two LanguagePane components

#### `LanguagePane.jsx`
- Reusable container for Python/R panels
- Consumes useLanguagePanelViewModel hook
- File upload handling
- Passes data to child components via props
- **No business logic** - delegates to ViewModel

#### `ControlPanel.jsx`
- Visualization type dropdown
- Column selector dropdown
- Receives data via props
- Emits events to parent (onChange handlers)

#### `DataPreviewTable.jsx`
- Displays tabular data
- Renders first 5 rows
- Pure presentation component

#### `MetricsCard.jsx`
- Displays performance metrics
- Execution time and memory usage
- Color-coded by language

**Key Principles**:
- ✅ Pure presentational components
- ✅ Receive all data via props
- ✅ Emit events via callbacks
- ✅ No state management (except local UI state)
- ✅ No API calls or business logic

---

## Data Flow

### 1. File Upload Flow
```
User clicks "Upload CSV" (View)
        ↓
LanguagePane calls uploadFile() (View → ViewModel)
        ↓
uploadFile() validates and calls IPC (ViewModel → Model)
        ↓
Electron Main spawns Python/R process (Model)
        ↓
Script executes and returns JSON (Model)
        ↓
ViewModel receives result via IPC (Model → ViewModel)
        ↓
ViewModel updates state (ViewModel)
        ↓
View re-renders with new data (ViewModel → View)
```

### 2. Visualization Update Flow
```
User changes dropdown (View)
        ↓
onChange handler fires (View → ViewModel)
        ↓
updateVisualizationSettings() called (ViewModel)
        ↓
ViewModel calls IPC with new parameters (ViewModel → Model)
        ↓
Model executes script with new settings (Model)
        ↓
Results flow back through ViewModel to View (Model → ViewModel → View)
```

## IPC Communication

### Electron IPC Architecture
```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────┐
│  Renderer       │         │  Preload Script  │         │  Main       │
│  (React)        │ ──────> │  (Bridge)        │ ──────> │  Process    │
│                 │         │                  │         │             │
│  window.        │         │  contextBridge   │         │  ipcMain    │
│  electronAPI    │         │  exposeInMain... │         │  .handle()  │
└─────────────────┘         └──────────────────┘         └─────────────┘
```

**Why This Design?**
- Security: Renderer process has no direct Node.js access
- Isolation: Clear API boundary
- Type Safety: Explicit method definitions

### IPC Methods

**runPython(filepath, plotType, column)**
```javascript
// Renderer
const result = await window.electronAPI.runPython(
  'data.csv', 
  'scatter', 
  'age'
);

// Main Process
ipcMain.handle('RUN_PYTHON', async (event, { filepath, plotType, column }) => {
  return await scriptService.spawnPythonProcess(filepath, plotType, column);
});
```

**runR(filepath, plotType, column)**
```javascript
// Similar to runPython but calls R script
```

## Benefits of MVVM in This Application

### 1. Separation of Concerns
- **Model**: Data access and external scripts
- **ViewModel**: State management and business logic
- **View**: Pure UI rendering

### 2. Reusability
- `LanguagePane` is reused for both Python and R
- Same ViewModel hook with different language parameter
- Shared UI components (ControlPanel, MetricsCard, etc.)

### 3. Testability
- **Model**: Test script execution in isolation
- **ViewModel**: Test hooks with mocked IPC
- **View**: Test components with mocked props

### 4. Maintainability
- Clear file organization
- Easy to locate and modify functionality
- Changes to one layer don't affect others

### 5. Scalability
- Easy to add new visualization types
- Simple to add more languages (Julia, Scala, etc.)
- Can extend with new features without refactoring

## Design Patterns Used

### 1. Observer Pattern
React's state management automatically notifies views of changes

### 2. Command Pattern
IPC handlers act as commands that encapsulate requests

### 3. Strategy Pattern
Different visualization types handled by strategy functions

### 4. Factory Pattern
Script execution service creates appropriate child processes

### 5. Singleton Pattern
Electron main process is a singleton

## Best Practices Followed

### ViewModel Best Practices
✅ **Single Responsibility**: Each hook has one clear purpose
✅ **Immutability**: State updates use functional patterns
✅ **Error Handling**: Comprehensive try-catch blocks
✅ **Loading States**: Explicit loading indicators

### View Best Practices
✅ **Prop Drilling Avoided**: Context API for global state
✅ **Component Composition**: Small, focused components
✅ **Conditional Rendering**: Clean loading/error states
✅ **Accessibility**: Semantic HTML and ARIA labels

### Model Best Practices
✅ **Process Isolation**: External scripts run in separate processes
✅ **Error Recovery**: Graceful failure handling
✅ **Performance Tracking**: Built-in metrics
✅ **Resource Cleanup**: Proper process termination

## Testing Strategy

### Unit Tests
- **Model**: Test ScriptExecutionService methods
- **ViewModel**: Test hooks with React Testing Library
- **View**: Test components with snapshot tests

### Integration Tests
- Test IPC communication flow
- Test file upload end-to-end
- Test visualization updates

### E2E Tests
- Test complete user workflows with Spectron/Playwright

## Future Enhancements

### Easy Additions (Thanks to MVVM)
1. **Add New Languages**: Create new script, update service
2. **Add New Viz Types**: Update scripts and dropdown options
3. **Export Features**: Add methods to ViewModel
4. **Comparison Mode**: Sync both panels via GlobalState
5. **Save/Load Projects**: Extend Model with persistence

## Conclusion

The MVVM architecture provides a robust, scalable foundation for this cross-language data analysis tool. Each layer has clear responsibilities, making the codebase maintainable and extensible.
