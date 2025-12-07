import React from 'react';

/**
 * ControlPanel Component
 * Renders visualization controls (dropdowns for plot type and column selection)
 */
const ControlPanel = ({
  selectedVisualization,
  selectedColumn,
  selectedColumn2,
  availableColumns,
  onVisualizationChange,
  onColumnChange,
  language,
  disabled,
}) => {
  const themeColor = language === 'python' ? 'python' : 'r';

  const visualizationTypes = [
    { value: 'scatter', label: 'Scatter Plot' },
    { value: 'box', label: 'Box Plot' },
    { value: 'histogram', label: 'Histogram' },
    { value: 'sepal_scatter', label: 'Sepal Scatter (Length vs Width)' },
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <h3 className={`text-lg font-semibold mb-4 text-${themeColor}-400`}>
        Visualization Controls
      </h3>
      <div className="space-y-4">
        {/* Visualization Type Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Visualization Type
          </label>
          <select
            value={selectedVisualization}
            onChange={(e) => onVisualizationChange(e.target.value, selectedColumn, selectedColumn2)}
            disabled={disabled}
            className={`w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white 
              focus:outline-none focus:ring-2 focus:ring-${themeColor}-500 
              disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {visualizationTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Column Selectors */}
        {selectedVisualization === 'sepal_scatter' ? (
          <div className="grid grid-cols-2 gap-4">
            {/* X-Axis Column */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                X-Axis Column
              </label>
              <select
                value={selectedColumn}
                onChange={(e) => {
                  const newXCol = e.target.value;
                  const currentYCol = selectedColumn2 || (availableColumns.length > 1 ? availableColumns[1] : availableColumns[0]);
                  onColumnChange(selectedVisualization, newXCol, currentYCol);
                }}
                disabled={disabled || availableColumns.length === 0}
                className={`w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white 
                  focus:outline-none focus:ring-2 focus:ring-${themeColor}-500 
                  disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {availableColumns.length === 0 ? (
                  <option>No columns available</option>
                ) : (
                  availableColumns.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))
                )}
              </select>
            </div>
            {/* Y-Axis Column */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Y-Axis Column
              </label>
              <select
                value={selectedColumn2 || (availableColumns.length > 1 ? availableColumns[1] : availableColumns[0])}
                onChange={(e) => {
                  const newYCol = e.target.value;
                  onColumnChange(selectedVisualization, selectedColumn, newYCol);
                }}
                disabled={disabled || availableColumns.length === 0}
                className={`w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white 
                  focus:outline-none focus:ring-2 focus:ring-${themeColor}-500 
                  disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {availableColumns.length === 0 ? (
                  <option>No columns available</option>
                ) : (
                  availableColumns.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Select Column
            </label>
            <select
              value={selectedColumn}
              onChange={(e) => onColumnChange(selectedVisualization, e.target.value)}
              disabled={disabled || availableColumns.length === 0}
              className={`w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white 
                focus:outline-none focus:ring-2 focus:ring-${themeColor}-500 
                disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {availableColumns.length === 0 ? (
                <option>No columns available</option>
              ) : (
                availableColumns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))
              )}
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;
