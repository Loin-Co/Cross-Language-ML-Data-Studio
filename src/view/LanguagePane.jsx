import React, { useRef } from 'react';
import { useLanguagePanelViewModel } from '../viewmodels/useLanguagePanelViewModel';
import ControlPanel from './ControlPanel';
import DataPreviewTable from './DataPreviewTable';
import MetricsCard from './MetricsCard';

/**
 * LanguagePane Component
 * A reusable component for displaying Python or R analysis panes
 */
const LanguagePane = ({ language }) => {
  const fileInputRef = useRef(null);
  
  // Initialize ViewModel
  const viewModel = useLanguagePanelViewModel(language);

  const {
    isLoading,
    error,
    dataPreview,
    columns,
    rowCount,
    plotUrl,
    plotVersion,
    metrics,
    dataCleaning,
    summaryStatistics,
    anovaResults,
    selectedVisualization,
    selectedColumn,
    selectedColumn2,
    availableColumns,
    uploadFile,
    updateVisualizationSettings,
    trainModel,
    clearData,
    isTraining,
    trainingResults,
    trainingProgressUrl,
    trainingProgressVersion,
    trainingProgress,
  } = viewModel;

  // Theme colors
  const themeColor = language === 'python' ? 'python' : 'r';
  const displayName = language === 'python' ? 'Python' : 'R';
  const bgGradient = language === 'python' 
    ? 'from-python-800 to-python-900' 
    : 'from-r-800 to-r-900';

  // Handle file selection
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadFile(file);
    }
  };

  // Handle upload button click
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden">
      {/* Header */}
      <div className={`bg-gradient-to-r ${bgGradient} px-6 py-4 border-b border-gray-700`}>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full bg-${themeColor}-500`}></span>
            {displayName} Analysis
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handleUploadClick}
              disabled={isLoading}
              className={`px-4 py-2 bg-${themeColor}-600 hover:bg-${themeColor}-700 
                text-white rounded-md font-medium transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? 'Processing...' : 'Upload CSV'}
            </button>
            {dataPreview.length > 0 && (
              <button
                onClick={clearData}
                disabled={isLoading}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 
                  text-white rounded-md font-medium transition-colors
                  disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Error Display */}
        {error && (
          <div className="bg-red-900/50 border border-red-700 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg
                className="w-6 h-6 text-red-400 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h4 className="text-red-300 font-semibold mb-1">Error</h4>
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-4">
              <div className={`w-12 h-12 border-4 border-${themeColor}-500 border-t-transparent rounded-full animate-spin`}></div>
              <p className="text-gray-400">Analyzing data...</p>
            </div>
          </div>
        )}

        {/* Control Panel */}
        {!isLoading && dataPreview.length > 0 && (
          <ControlPanel
            selectedVisualization={selectedVisualization}
            selectedColumn={selectedColumn}
            selectedColumn2={selectedColumn2}
            availableColumns={availableColumns}
            onVisualizationChange={updateVisualizationSettings}
            onColumnChange={updateVisualizationSettings}
            language={language}
            disabled={isLoading}
          />
        )}

        {/* Data Preview Table */}
        {!isLoading && (
          <DataPreviewTable
            dataPreview={dataPreview}
            columns={columns}
            rowCount={rowCount}
            language={language}
          />
        )}

        {/* Data Cleaning Results (Python Only) */}
        {!isLoading && dataCleaning && dataCleaning.totalMissing > 0 && (
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className={`text-lg font-semibold mb-3 text-${themeColor}-400`}>
              Data Cleaning Results
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 font-semibold">⚠️ Total Missing Values:</span>
                <span className="text-white font-bold">{dataCleaning.totalMissing}</span>
              </div>
              {dataCleaning.cleanedColumns && dataCleaning.cleanedColumns.length > 0 && (
                <div>
                  <p className="text-gray-400 text-sm mb-2">Cleaning Actions Performed:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {dataCleaning.cleanedColumns.map((action, idx) => (
                      <li key={idx} className="text-green-400 text-sm">{action}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Summary Statistics (R Only) */}
        {!isLoading && summaryStatistics && Object.keys(summaryStatistics).length > 0 && (
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className={`text-lg font-semibold mb-3 text-${themeColor}-400`}>
              Summary Statistics
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Column</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Min</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Q1</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Median</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Mean</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Q3</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Max</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-400">Std Dev</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(summaryStatistics).map(([col, stats]) => (
                    <tr key={col} className="border-b border-gray-700 hover:bg-gray-750">
                      <td className={`py-2 px-3 font-semibold text-${themeColor}-400`}>{col}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.min}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.q1}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.median}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.mean}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.q3}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.max}</td>
                      <td className="py-2 px-3 text-gray-300">{stats.sd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Plot Visualization */}
        {!isLoading && plotUrl && (
          <div key={plotVersion} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className={`text-lg font-semibold mb-3 text-${themeColor}-400`}>
              Visualization
            </h3>
            <div className="bg-white rounded-lg p-4 flex items-center justify-center">
              <img
                key={plotVersion}
                src={plotUrl}
                alt={`${displayName} Visualization`}
                className="max-w-full h-auto"
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>
        )}

        {/* Metrics Card */}
        {!isLoading && dataPreview.length > 0 && (
          <MetricsCard metrics={metrics} language={language} />
        )}
        
        {/* ML Training Section - Python and R */}
        {!isLoading && dataPreview.length > 0 && (
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className={`text-lg font-semibold mb-4 text-${themeColor}-400`}>
              Machine Learning Training
            </h3>
            
            <div className="space-y-4">
              {/* Start Training Button */}
              <button
                onClick={trainModel}
                disabled={isTraining}
                className={`w-full px-4 py-3 bg-${themeColor}-600 hover:bg-${themeColor}-700 text-white font-semibold rounded-lg transition-colors ${
                  isTraining ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isTraining ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Training Model... {trainingProgress ? `${trainingProgress.percentage}%` : ''}
                  </span>
                ) : (
                  language === 'python' 
                    ? 'Start Training Decision Tree Classifier'
                    : 'Start Training with Anova Test'
                )}
              </button>
              
              {/* Training Progress Bar */}
              {isTraining && trainingProgress && (
                <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Training Progress</span>
                    <span>Step {trainingProgress.step} of {trainingProgress.totalSteps}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-${themeColor}-600 to-${themeColor}-400 transition-all duration-300 ease-out`}
                      style={{ width: `${trainingProgress.percentage}%` }}
                    ></div>
                  </div>
                  <div className={`text-center text-${themeColor}-400 font-semibold mt-2`}>
                    {trainingProgress.percentage}%
                  </div>
                </div>
              )}
              
              {/* Training Results */}
              {trainingResults && (
                <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                  <h4 className="text-python-300 font-semibold mb-3">
                    Training Results ({trainingResults.modelType})
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm">
                        {trainingResults.scoreLabel || 'Model Accuracy'}
                      </p>
                      <p className="text-2xl font-bold text-green-400">
                        {(trainingResults.accuracy * 100).toFixed(2)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Training Time</p>
                      <p className="text-2xl font-bold text-python-400">
                        {trainingResults.trainTime.toFixed(3)}s
                      </p>
                    </div>
                    {trainingResults.rmse !== undefined && (
                      <div className="col-span-2">
                        <p className="text-gray-400 text-sm">Root Mean Squared Error</p>
                        <p className="text-xl font-bold text-yellow-400">
                          {trainingResults.rmse.toFixed(4)}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* ANOVA Results for R */}
                  {trainingResults.anovaResults && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <h5 className="text-python-300 font-semibold mb-2">Statistical Analysis (ANOVA)</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Feature Tested:</span>
                          <span className="text-white font-medium">{trainingResults.anovaResults.feature}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">F-Value:</span>
                          <span className="text-white font-medium">{trainingResults.anovaResults.fValue}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">P-Value:</span>
                          <span className={`font-medium ${trainingResults.anovaResults.pValue < 0.05 ? 'text-green-400' : 'text-yellow-400'}`}>
                            {trainingResults.anovaResults.pValue}
                          </span>
                        </div>
                        <div className="mt-3 p-3 bg-gray-800 rounded border border-gray-600">
                          <p className="text-sm text-gray-300">
                            <span className="font-semibold text-python-400">Interpretation: </span>
                            {trainingResults.statisticalSignificance}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Training Progress Graph */}
              {trainingProgressUrl && (
                <div key={trainingProgressVersion} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                  <h4 className="text-python-300 font-semibold mb-3">Training Progress</h4>
                  <div className="bg-white rounded-lg p-4 flex items-center justify-center">
                    <img
                      key={trainingProgressVersion}
                      src={trainingProgressUrl}
                      alt="Training Progress"
                      className="max-w-full h-auto"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguagePane;
