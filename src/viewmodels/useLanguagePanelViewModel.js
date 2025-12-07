import { useState, useCallback, useEffect } from 'react';

/**
 * ViewModel hook for managing a single language panel (Python or R)
 * This hook encapsulates all business logic and state management for a language pane
 * 
 * @param {string} language - 'python' or 'r'
 * @returns {Object} ViewModel state and methods
 */
export const useLanguagePanelViewModel = (language) => {
  // State Management
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dataPreview, setDataPreview] = useState([]);
  const [columns, setColumns] = useState([]);
  const [rowCount, setRowCount] = useState(0);
  const [plotUrl, setPlotUrl] = useState(null);
  const [plotVersion, setPlotVersion] = useState(0);
  const [metrics, setMetrics] = useState({
    executionTime: 0,
    memoryUsage: 0,
  });
  
  // Data cleaning and summary statistics state
  const [dataCleaning, setDataCleaning] = useState(null);
  const [summaryStatistics, setSummaryStatistics] = useState(null);
  const [anovaResults, setAnovaResults] = useState(null);
  
  // ML Training state
  const [isTraining, setIsTraining] = useState(false);
  const [trainingResults, setTrainingResults] = useState(null);
  const [trainingProgressUrl, setTrainingProgressUrl] = useState(null);
  const [trainingProgressVersion, setTrainingProgressVersion] = useState(0);
  const [trainingProgress, setTrainingProgress] = useState(null);

  // Set up training progress listener
  useEffect(() => {
    if (window.electronAPI && window.electronAPI.onTrainingProgress) {
      const cleanup = window.electronAPI.onTrainingProgress((progressData) => {
        setTrainingProgress({
          step: progressData.step,
          totalSteps: progressData.totalSteps,
          percentage: progressData.percentage,
        });
        
        // Update progress graph
        if (progressData.progressPlot) {
          if (trainingProgressUrl && trainingProgressUrl.startsWith('blob:')) {
            URL.revokeObjectURL(trainingProgressUrl);
          }
          
          const binaryString = atob(progressData.progressPlot);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const blob = new Blob([bytes], { type: 'image/png' });
          const blobUrl = URL.createObjectURL(blob);
          
          setTrainingProgressUrl(blobUrl);
          setTrainingProgressVersion(prev => prev + 1);
        }
      });
      
      return cleanup;
    }
  }, [trainingProgressUrl]);

  // Current selections
  const [currentFile, setCurrentFile] = useState(null);
  const [selectedVisualization, setSelectedVisualization] = useState('scatter');
  const [selectedColumn, setSelectedColumn] = useState('');
  const [selectedColumn2, setSelectedColumn2] = useState('');

  /**
   * Upload and analyze a CSV file
   * @param {File} file - The CSV file to analyze
   */
  const uploadFile = useCallback(async (file) => {
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setCurrentFile(file.path);

    try {
      // Default to first column if none selected
      const column = selectedColumn || 'auto';
      // For sepal_scatter, pass second column as well
      const columnParam = selectedVisualization === 'sepal_scatter' && selectedColumn2
        ? `${column}|${selectedColumn2}`
        : column;

      // Call the appropriate IPC method based on language
      const result = language === 'python'
        ? await window.electronAPI.runPython(file.path, selectedVisualization, columnParam)
        : await window.electronAPI.runR(file.path, selectedVisualization, columnParam);

      if (result.error) {
        throw new Error(result.error);
      }

      // Update state with results
      setDataPreview(result.dataPreview || []);
      setColumns(result.columns || []);
      setRowCount(result.rowCount || 0);
      
      if (result.plotImage) {
        // Revoke previous URL to free memory
        if (plotUrl && plotUrl.startsWith('blob:')) {
          URL.revokeObjectURL(plotUrl);
        }
        
        // Convert base64 to blob and create object URL
        const binaryString = atob(result.plotImage);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: 'image/png' });
        const blobUrl = URL.createObjectURL(blob);
        
        console.log(`[uploadFile] Setting NEW plotUrl (blob): ${blobUrl}`);
        setPlotUrl(blobUrl);
        setPlotVersion(prev => {
          const newVersion = prev + 1;
          console.log(`[uploadFile] Plot version updated: ${prev} -> ${newVersion}`);
          return newVersion;
        });
      } else {
        setPlotUrl(null);
      }
      
      setMetrics(result.metrics || { executionTime: 0, memoryUsage: 0 });
      
      // Set data cleaning info (Python only)
      setDataCleaning(result.dataCleaning || null);
      
      // Set summary statistics (R only)
      setSummaryStatistics(result.summaryStatistics || null);
      
      // Run ANOVA test for R
      if (language === 'r' && file.path) {
        console.log('[ANOVA] Starting ANOVA test for file:', file.path);
        try {
          const anovaResult = await window.electronAPI.runAnova(file.path);
          console.log('[ANOVA] Result received:', anovaResult);
          if (anovaResult && !anovaResult.error && anovaResult.hasResults) {
            console.log('[ANOVA] Setting ANOVA results:', anovaResult.anovaResults);
            setAnovaResults(anovaResult.anovaResults);
          } else {
            console.log('[ANOVA] No results or error:', anovaResult);
            setAnovaResults(null);
          }
        } catch (anovaErr) {
          console.error('[ANOVA] ANOVA test failed:', anovaErr);
          setAnovaResults(null);
        }
      }

      // Auto-select first column if not already selected
      if (!selectedColumn && result.columns && result.columns.length > 0) {
        setSelectedColumn(result.columns[0]);
      }
      // Auto-select second column for sepal_scatter
      if (!selectedColumn2 && result.columns && result.columns.length > 1) {
        setSelectedColumn2(result.columns[1]);
      }
    } catch (err) {
      setError(err.message);
      console.error(`Error in ${language} analysis:`, err);
    } finally {
      setIsLoading(false);
    }
  }, [language, selectedVisualization, selectedColumn, selectedColumn2]);

  /**
   * Update visualization settings and re-run analysis
   * @param {string} vizType - Visualization type (scatter, box, histogram)
   * @param {string} column - Column to visualize
   */
  const updateVisualizationSettings = useCallback(async (vizType, column, column2 = null) => {
    console.log(`updateVisualizationSettings called with:`, { vizType, column, column2, currentSelectedColumn2: selectedColumn2 });
    
    // Determine the actual second column to use
    let actualColumn2 = selectedColumn2;
    if (column2 !== null) {
      actualColumn2 = column2;
    }

    console.log(`actualColumn2 determined as:`, actualColumn2);

    // Re-run analysis if we have a file
    if (currentFile) {
      // Update state and clear plot immediately
      setSelectedVisualization(vizType);
      setSelectedColumn(column);
      if (column2 !== null) {
        setSelectedColumn2(column2);
      }
      setIsLoading(true);
      setError(null);
      setPlotUrl(null);

      try {
        // For sepal_scatter, pass second column as well
        const columnParam = vizType === 'sepal_scatter' && actualColumn2
          ? `${column}|${actualColumn2}`
          : column;
        
        console.log(`Calling ${language} with: file="${currentFile}", vizType="${vizType}", columnParam="${columnParam}"`);
        
        const result = language === 'python'
          ? await window.electronAPI.runPython(currentFile, vizType, columnParam)
          : await window.electronAPI.runR(currentFile, vizType, columnParam);

        if (result.error) {
          throw new Error(result.error);
        }

        console.log(`Received result, plotImage length: ${result.plotImage ? result.plotImage.length : 0}`);
        
        if (result.plotImage) {
          // Revoke previous URL to free memory
          if (plotUrl && plotUrl.startsWith('blob:')) {
            URL.revokeObjectURL(plotUrl);
          }
          
          // Convert base64 to blob and create object URL
          const binaryString = atob(result.plotImage);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const blob = new Blob([bytes], { type: 'image/png' });
          const blobUrl = URL.createObjectURL(blob);
          
          console.log(`Setting NEW plotUrl (blob): ${blobUrl}`);
          setPlotUrl(blobUrl);
          setPlotVersion(prev => {
            const newVersion = prev + 1;
            console.log(`Plot version updated: ${prev} -> ${newVersion}`);
            return newVersion;
          });
        } else {
          setPlotUrl(null);
        }
        
        setMetrics(result.metrics || { executionTime: 0, memoryUsage: 0 });
        
        // Set data cleaning info (Python only)
        setDataCleaning(result.dataCleaning || null);
        
        // Set summary statistics (R only)
        setSummaryStatistics(result.summaryStatistics || null);
      } catch (err) {
        setError(err.message);
        console.error(`Error updating ${language} visualization:`, err);
      } finally {
        setIsLoading(false);
      }
    }
  }, [language, currentFile, selectedColumn2]);

  /**
   * Train a machine learning model
   */
  const trainModel = useCallback(async () => {
    if (!currentFile) return;
    
    setIsTraining(true);
    setError(null);
    setTrainingResults(null);
    setTrainingProgressUrl(null);
    setTrainingProgress(null);
    
    try {
      const result = language === 'python'
        ? await window.electronAPI.trainModel(currentFile)
        : await window.electronAPI.trainRModel(currentFile);
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      // Set training results
      setTrainingResults({
        accuracy: result.accuracy,
        trainTime: result.trainTime,
        featureImportance: result.featureImportance,
        modelType: result.modelType || 'Classification',
        scoreLabel: result.scoreLabel || 'Accuracy',
        rmse: result.rmse,
        anovaResults: result.anovaResults,
        statisticalSignificance: result.statisticalSignificance,
      });
      
      // Convert final progress plot to blob URL
      if (result.progressPlot) {
        if (trainingProgressUrl && trainingProgressUrl.startsWith('blob:')) {
          URL.revokeObjectURL(trainingProgressUrl);
        }
        
        const binaryString = atob(result.progressPlot);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: 'image/png' });
        const blobUrl = URL.createObjectURL(blob);
        
        setTrainingProgressUrl(blobUrl);
        setTrainingProgressVersion(prev => prev + 1);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error training model:', err);
    } finally {
      setIsTraining(false);
      setTrainingProgress(null);
    }
  }, [currentFile, trainingProgressUrl]);
  
  /**
   * Clear all data and reset to initial state
   */
  const clearData = useCallback(() => {
    setDataPreview([]);
    setColumns([]);
    setRowCount(0);
    setPlotUrl(null);
    setMetrics({ executionTime: 0, memoryUsage: 0 });
    setDataCleaning(null);
    setSummaryStatistics(null);
    setAnovaResults(null);
    setCurrentFile(null);
    setError(null);
    setIsTraining(false);
    setTrainingResults(null);
    setTrainingProgressUrl(null);
    setTrainingProgress(null);
  }, []);

  return {
    // State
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
    availableColumns: columns,
    
    // ML Training state
    isTraining,
    trainingResults,
    trainingProgressUrl,
    trainingProgressVersion,
    trainingProgress,

    // Methods
    uploadFile,
    updateVisualizationSettings,
    trainModel,
    clearData,
  };
};
