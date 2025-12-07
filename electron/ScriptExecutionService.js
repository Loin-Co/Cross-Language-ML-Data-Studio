const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

class ScriptExecutionService {
  constructor() {
    this.scriptsDir = path.join(__dirname, '../src/assets/scripts');
  }

  /**
   * Execute Python analysis script
   * @param {string} filepath - Path to CSV file
   * @param {string} plotType - Type of plot (scatter, box, histogram)
   * @param {string} column - Column name to analyze
   * @returns {Promise<AnalysisResult>}
   */
  spawnPythonProcess(filepath, plotType, column) {
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(this.scriptsDir, 'analysis_script.py');
      const startTime = Date.now();

      // Use virtual environment Python if it exists, otherwise use system Python
      const venvPython = path.join(__dirname, '../.venv/Scripts/python.exe');
      const pythonCommand = fs.existsSync(venvPython) ? venvPython : 'python';

      // Spawn Python process
      const python = spawn(pythonCommand, [scriptPath, filepath, plotType, column]);

      let stdout = '';
      let stderr = '';

      python.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      python.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      python.on('close', (code) => {
        const executionTime = Date.now() - startTime;

        if (code !== 0) {
          reject(new Error(`Python script failed: ${stderr}`));
          return;
        }

        try {
          const result = JSON.parse(stdout);
          result.metrics.executionTime = executionTime;
          resolve(result);
        } catch (error) {
          reject(new Error(`Failed to parse Python output: ${error.message}\n${stdout}`));
        }
      });

      python.on('error', (error) => {
        reject(new Error(`Failed to start Python process: ${error.message}`));
      });
    });
  }

  /**
   * Execute R analysis script
   * @param {string} filepath - Path to CSV file
   * @param {string} plotType - Type of plot (scatter, box, histogram)
   * @param {string} column - Column name to analyze
   * @returns {Promise<AnalysisResult>}
   */
  spawnRProcess(filepath, plotType, column) {
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(this.scriptsDir, 'analysis_script.R');
      const startTime = Date.now();

      // Add R to PATH if it exists
      const rBinPath = 'C:\\Program Files\\R\\R-4.5.2\\bin';
      const env = { ...process.env };
      if (fs.existsSync(rBinPath)) {
        env.PATH = `${rBinPath};${env.PATH}`;
      }

      // Spawn R process with updated environment
      const rProcess = spawn('Rscript', [scriptPath, filepath, plotType, column], { env });

      let stdout = '';
      let stderr = '';

      rProcess.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      rProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      rProcess.on('close', (code) => {
        const executionTime = Date.now() - startTime;

        if (code !== 0) {
          reject(new Error(`R script failed: ${stderr}`));
          return;
        }

        try {
          const result = JSON.parse(stdout);
          result.metrics.executionTime = executionTime;
          resolve(result);
        } catch (error) {
          reject(new Error(`Failed to parse R output: ${error.message}\n${stdout}`));
        }
      });

      rProcess.on('error', (error) => {
        reject(new Error(`Failed to start R process: ${error.message}`));
      });
    });
  }

  /**
   * Train a machine learning model with progressive updates
   * @param {string} filepath - Path to CSV file
   * @param {Function} onProgress - Callback for progress updates
   * @returns {Promise<Object>}
   */
  trainModelProgressive(filepath, onProgress) {
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(this.scriptsDir, 'train_model_progressive.py');
      const startTime = Date.now();

      // Use virtual environment Python if it exists, otherwise use system Python
      const venvPython = path.join(__dirname, '../.venv/Scripts/python.exe');
      const pythonCommand = fs.existsSync(venvPython) ? venvPython : 'python';

      // Spawn Python process
      const python = spawn(pythonCommand, [scriptPath, filepath]);

      let stdoutBuffer = '';
      let stderr = '';

      python.stdout.on('data', (data) => {
        stdoutBuffer += data.toString();
        
        // Process complete JSON objects
        const lines = stdoutBuffer.split('\n');
        stdoutBuffer = lines.pop(); // Keep incomplete line in buffer
        
        lines.forEach(line => {
          if (line.trim()) {
            try {
              const update = JSON.parse(line);
              if (update.type === 'progress' && onProgress) {
                onProgress(update);
              } else if (update.type === 'complete') {
                update.executionTime = Date.now() - startTime;
                resolve(update);
              }
            } catch (e) {
              // Ignore parsing errors for partial data
            }
          }
        });
      });

      python.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      python.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`Python training script failed: ${stderr}`));
        }
      });

      python.on('error', (error) => {
        reject(new Error(`Failed to start Python training process: ${error.message}`));
      });
    });
  }

  /**
   * Train an R model with progressive updates
   * @param {string} filepath - Path to CSV file
   * @param {Function} onProgress - Callback for progress updates
   * @returns {Promise<Object>}
   */
  trainRModelProgressive(filepath, onProgress) {
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(this.scriptsDir, 'train_model_progressive.R');
      const startTime = Date.now();

      // Add R to PATH if it exists
      const rBinPath = 'C:\\Program Files\\R\\R-4.5.2\\bin';
      const env = { ...process.env };
      if (fs.existsSync(rBinPath)) {
        env.PATH = `${rBinPath};${env.PATH}`;
      }

      // Spawn R process
      const rProcess = spawn('Rscript', [scriptPath, filepath], { env });

      let stdoutBuffer = '';
      let stderr = '';

      rProcess.stdout.on('data', (data) => {
        stdoutBuffer += data.toString();
        
        // Process complete JSON objects
        const lines = stdoutBuffer.split('\n');
        stdoutBuffer = lines.pop(); // Keep incomplete line in buffer
        
        lines.forEach(line => {
          if (line.trim()) {
            try {
              const update = JSON.parse(line);
              if (update.type === 'progress' && onProgress) {
                onProgress(update);
              } else if (update.type === 'complete') {
                update.executionTime = Date.now() - startTime;
                resolve(update);
              }
            } catch (e) {
              // Ignore parsing errors for partial data
            }
          }
        });
      });

      rProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      rProcess.on('close', (code) => {
        if (code !== 0) {
          reject(new Error(`R training script failed: ${stderr}`));
        }
      });

      rProcess.on('error', (error) => {
        reject(new Error(`Failed to start R training process: ${error.message}`));
      });
    });
  }

  /**
   * Execute R ANOVA test script
   * @param {string} filepath - Path to CSV file
   * @returns {Promise<Object>}
   */
  runAnovaTest(filepath) {
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(this.scriptsDir, 'anova_test.R');
      const startTime = Date.now();

      // Set up environment to suppress R warnings
      const env = { ...process.env };
      env.R_DEFAULT_PACKAGES = 'base';

      // Spawn R process
      const rProcess = spawn('Rscript', [scriptPath, filepath], { env });

      let stdout = '';
      let stderr = '';

      rProcess.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      rProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      rProcess.on('close', (code) => {
        const executionTime = Date.now() - startTime;

        if (code !== 0) {
          reject(new Error(`ANOVA script failed: ${stderr}`));
          return;
        }

        try {
          const result = JSON.parse(stdout);
          result.executionTime = executionTime;
          resolve(result);
        } catch (error) {
          reject(new Error(`Failed to parse ANOVA output: ${error.message}\n${stdout}`));
        }
      });

      rProcess.on('error', (error) => {
        reject(new Error(`Failed to start ANOVA process: ${error.message}`));
      });
    });
  }
}

module.exports = ScriptExecutionService;
