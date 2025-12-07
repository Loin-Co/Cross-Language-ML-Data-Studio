/**
 * AnalysisResult Type Definition
 * @typedef {Object} AnalysisResult
 * @property {Array<Object>} dataPreview - First 5 rows of the dataset
 * @property {Array<string>} columns - List of column names
 * @property {number} rowCount - Total number of rows
 * @property {string} plotImage - Base64 encoded plot image
 * @property {Object} metrics - Performance metrics
 * @property {number} metrics.executionTime - Execution time in milliseconds
 * @property {number} metrics.memoryUsage - Memory usage in MB
 */

/**
 * Visualization Type
 * @typedef {('scatter'|'box'|'histogram')} VisualizationType
 */

/**
 * Language Type
 * @typedef {('python'|'r')} LanguageType
 */

module.exports = {
  // Type definitions are exported for documentation purposes
  // JavaScript doesn't enforce types at runtime, but this provides
  // a clear contract for the application's data structures
};
