#!/usr/bin/env python3
"""
Progressive Machine Learning Training Script
Trains a Decision Tree and sends incremental progress updates
"""

import sys
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, r2_score, mean_squared_error
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import io
import base64
import time
import warnings

warnings.filterwarnings('ignore')

def plot_to_base64(fig):
    """Convert matplotlib figure to base64 encoded string"""
    buf = io.BytesIO()
    fig.savefig(buf, format='png', dpi=100, bbox_inches='tight')
    buf.seek(0)
    img_base64 = base64.b64encode(buf.read()).decode('utf-8')
    buf.close()
    plt.close(fig)
    return img_base64

def create_progress_plot(train_sizes, train_scores, test_scores, model_type='Classification', score_label='Accuracy'):
    """Create a learning curve plot showing training progress"""
    plt.close('all')
    fig, ax = plt.subplots(figsize=(10, 6))
    
    # Plot learning curves
    ax.plot(train_sizes, train_scores, 'o-', color='#3b82f6', label='Training Score', linewidth=2, markersize=8)
    ax.plot(train_sizes, test_scores, 'o-', color='#10b981', label='Validation Score', linewidth=2, markersize=8)
    
    ax.set_xlabel('Training Set Size', fontsize=12, fontweight='bold')
    ax.set_ylabel(score_label, fontsize=12, fontweight='bold')
    ax.set_title(f'Decision Tree {model_type} Learning Curve', fontsize=14, fontweight='bold')
    ax.legend(loc='lower right', fontsize=10)
    ax.grid(True, alpha=0.3)
    
    # Set y-axis limits based on score type
    if score_label == 'Accuracy':
        ax.set_ylim([0, 1.05])
    
    plt.tight_layout()
    return fig

def send_progress(step, total_steps, train_sizes, train_scores, test_scores, model_type, score_label):
    """Send progress update to parent process"""
    progress_data = {
        'type': 'progress',
        'step': step,
        'totalSteps': total_steps,
        'percentage': int((step / total_steps) * 100),
        'trainSizes': train_sizes,
        'trainScores': train_scores,
        'testScores': test_scores,
        'modelType': model_type,
        'scoreLabel': score_label
    }
    
    # Create current progress plot
    if len(train_sizes) > 0:
        fig = create_progress_plot(train_sizes, train_scores, test_scores, model_type, score_label)
        progress_data['progressPlot'] = plot_to_base64(fig)
    
    print(json.dumps(progress_data), flush=True)
    sys.stdout.flush()

def train_decision_tree_progressive(filepath):
    """Train a Decision Tree with progressive updates"""
    start_time = time.time()
    
    try:
        # Load data
        df = pd.read_csv(filepath)
        
        # Separate features and target
        X = df.iloc[:, :-1].copy()
        y = df.iloc[:, -1].copy()
        
        # Handle categorical features
        label_encoders = {}
        for column in X.columns:
            if X[column].dtype == 'object' or X[column].dtype == 'category':
                le = LabelEncoder()
                X[column] = le.fit_transform(X[column].astype(str))
                label_encoders[column] = le
        
        # Determine if classification or regression
        is_classification = False
        target_encoder = None
        
        if y.dtype == 'object' or y.dtype == 'category':
            is_classification = True
            target_encoder = LabelEncoder()
            y = target_encoder.fit_transform(y.astype(str))
        elif pd.api.types.is_numeric_dtype(y):
            # For numeric columns, only treat as classification if:
            # 1. All values are integers (no decimals)
            # 2. Fewer than 10 unique values
            all_integers = (y == y.astype(int)).all()
            if all_integers and len(y.unique()) < 10:
                is_classification = True
                y = y.astype(int)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y if is_classification else None
        )
        
        # Keep y_train and y_test as pandas Series to use .iloc
        if isinstance(y_train, np.ndarray):
            y_train = pd.Series(y_train, index=X_train.index)
        if isinstance(y_test, np.ndarray):
            y_test = pd.Series(y_test, index=X_test.index)
        
        # Create model
        if is_classification:
            model = DecisionTreeClassifier(
                max_depth=5,
                min_samples_split=5,
                min_samples_leaf=2,
                random_state=42
            )
            scoring = accuracy_score
            model_type = 'Classification'
            score_label = 'Accuracy'
        else:
            model = DecisionTreeRegressor(
                max_depth=5,
                min_samples_split=5,
                min_samples_leaf=2,
                random_state=42
            )
            scoring = r2_score
            model_type = 'Regression'
            score_label = 'R² Score'
        
        # Progressive training with different training set sizes
        train_sizes_values = np.linspace(0.1, 1.0, 10)
        total_steps = len(train_sizes_values)
        
        train_sizes_abs = []
        train_scores = []
        test_scores = []
        
        for i, train_size in enumerate(train_sizes_values):
            # Calculate actual size
            size = int(len(X_train) * train_size)
            if size < 10:
                size = min(10, len(X_train))
            
            # Get subset of training data
            X_train_subset = X_train.iloc[:size]
            y_train_subset = y_train.iloc[:size]
            
            # Train model on this subset
            model.fit(X_train_subset, y_train_subset)
            
            # Evaluate
            train_pred = model.predict(X_train_subset)
            test_pred = model.predict(X_test)
            
            train_score = scoring(y_train_subset, train_pred)
            test_score = scoring(y_test, test_pred)
            
            train_sizes_abs.append(size)
            train_scores.append(float(train_score))
            test_scores.append(float(test_score))
            
            # Send progress update
            send_progress(i + 1, total_steps, train_sizes_abs.copy(), 
                         train_scores.copy(), test_scores.copy(), 
                         model_type, score_label)
            
            # Small delay to make progress visible
            time.sleep(0.3)
        
        # Train final model on full training set
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        final_score = scoring(y_test, y_pred)
        
        # Get feature importance
        feature_importance = dict(zip(
            X.columns.tolist(),
            model.feature_importances_.tolist()
        ))
        
        # Create final plot
        final_fig = create_progress_plot(
            train_sizes_abs, train_scores, test_scores,
            model_type, score_label
        )
        final_plot = plot_to_base64(final_fig)
        
        train_time = time.time() - start_time
        
        # Send final result
        result = {
            'type': 'complete',
            'accuracy': float(final_score),
            'trainTime': float(train_time),
            'featureImportance': feature_importance,
            'progressPlot': final_plot,
            'numFeatures': len(X.columns),
            'numSamples': len(df),
            'trainSamples': len(X_train),
            'testSamples': len(X_test),
            'modelType': model_type,
            'scoreLabel': score_label
        }
        
        if not is_classification:
            rmse = np.sqrt(mean_squared_error(y_test, y_pred))
            result['rmse'] = float(rmse)
        
        print(json.dumps(result), flush=True)
        
    except Exception as e:
        import traceback
        error_result = {
            'type': 'error',
            'error': str(e),
            'traceback': traceback.format_exc()
        }
        print(json.dumps(error_result), file=sys.stderr)
        sys.exit(1)

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'Usage: train_model_progressive.py <filepath>'}), file=sys.stderr)
        sys.exit(1)
    
    filepath = sys.argv[1]
    train_decision_tree_progressive(filepath)
