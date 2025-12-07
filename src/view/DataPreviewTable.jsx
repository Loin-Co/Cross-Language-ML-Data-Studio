import React from 'react';

/**
 * DataPreviewTable Component
 * Displays the first 5 rows of the dataset
 */
const DataPreviewTable = ({ dataPreview, columns, rowCount, language }) => {
  const themeColor = language === 'python' ? 'python' : 'r';

  if (!dataPreview || dataPreview.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className={`text-lg font-semibold mb-3 text-${themeColor}-400`}>
          Data Preview
        </h3>
        <div className="text-gray-500 text-center py-8">
          No data loaded. Upload a CSV file to begin.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <div className="flex justify-between items-center mb-3">
        <h3 className={`text-lg font-semibold text-${themeColor}-400`}>
          Data Preview
        </h3>
        <span className="text-sm text-gray-400">
          Showing 5 of {rowCount} rows
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`text-left py-2 px-3 font-semibold text-${themeColor}-400`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataPreview.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="border-b border-gray-700 hover:bg-gray-750"
              >
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="py-2 px-3 text-gray-300">
                    {row[col] !== null && row[col] !== undefined
                      ? String(row[col])
                      : 'N/A'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataPreviewTable;
