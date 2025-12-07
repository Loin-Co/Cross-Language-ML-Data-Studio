import React from 'react';

/**
 * MetricsCard Component
 * Displays execution time and memory usage metrics
 */
const MetricsCard = ({ metrics, language }) => {
  const themeColor = language === 'python' ? 'python' : 'r';

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <h3 className={`text-lg font-semibold mb-3 text-${themeColor}-400`}>
        Performance Metrics
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900 rounded p-3">
          <div className="text-gray-400 text-sm mb-1">Execution Time</div>
          <div className={`text-2xl font-bold text-${themeColor}-500`}>
            {metrics.executionTime ? `${metrics.executionTime}ms` : '--'}
          </div>
        </div>
        <div className="bg-gray-900 rounded p-3">
          <div className="text-gray-400 text-sm mb-1">Memory Usage</div>
          <div className={`text-2xl font-bold text-${themeColor}-500`}>
            {metrics.memoryUsage ? `${metrics.memoryUsage.toFixed(2)}MB` : '--'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsCard;
