import React from 'react';
import LanguagePane from './LanguagePane';
import { GlobalStateProvider } from '../viewmodels/useGlobalState';

/**
 * App Component
 * Main application layout with side-by-side Python and R panes
 */
const App = () => {
  return (
    <GlobalStateProvider>
      <div className="h-screen flex flex-col bg-gray-900 text-white">
        {/* App Header */}
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-python-500 to-r-500 bg-clip-text text-transparent">
                Cross-Language ML Data Studio
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Compare Python (Matplotlib) and R (ggplot2) visualizations side-by-side
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-python-500 rounded-full"></div>
                <span className="text-sm text-gray-400">Python</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-r-500 rounded-full"></div>
                <span className="text-sm text-gray-400">R</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content - Split View */}
        <main className="flex-1 grid grid-cols-2 gap-4 p-4 overflow-hidden">
          {/* Python Pane */}
          <LanguagePane language="python" />

          {/* R Pane */}
          <LanguagePane language="r" />
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 border-t border-gray-700 px-6 py-3">
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>Built with Electron, React, Python, and R</span>
            <span>MVVM Architecture</span>
          </div>
        </footer>
      </div>
    </GlobalStateProvider>
  );
};

export default App;
