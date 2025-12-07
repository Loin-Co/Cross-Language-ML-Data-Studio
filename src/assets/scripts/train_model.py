#!/usr/bin/env python3
"""
Machine Learning Training Script
Trains a Decision Tree Classifier and tracks training progress
"""

import sys
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, learning_curve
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

def create_progress_plot(train_sizes, train_scores, test_scores, model_type='Classification', score_label='Accuracy'):
    """Create a learning curve plot showing training progress"""
    plt.close('all')
    fig, ax = plt.subplots(figsize=(10, 6))
    
    # Calculate mean and std
    train_mean = np.mean(train_scores, axis=1)
    train_std = np.std(train_scores, axis=1)
    test_mean = np.mean(test_scores, axis=1)
    test_std = np.std(test_scores, axis=1)
    
    # Plot learning curves
    ax.plot(train_sizes, train_mean, 'o-', color='#3b82f6', label='Training Score', linewidth=2)
    ax.fill_between(train_sizes, train_mean - train_std, train_mean + train_std, 
                     alpha=0.2, color='#3b82f6')
    
    ax.plot(train_sizes, test_mean, 'o-', color='#10b981', label='Validation Score', linewidth=2)
    ax.fill_between(train_sizes, test_mean - test_std, test_mean + test_std, 
                     alpha=0.2, color='#10b981')
    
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

def plot_to_base64(fig):
    """Convert matplotlib figure to base64 encoded string"""
    buf = io.BytesIO()
    fig.savefig(buf, format='png', dpi=100, bbox_inches='tight')
    buf.seek(0)
    img_base64 = base64.b64encode(buf.read()).decode('utf-8')
    buf.close()
    plt.close(fig)
    return img_base64

def train_decision_tree(filepath):
    """Train a Decision Tree Classifier or Regressor on the dataset"""
    start_time = time.time()
    
    try:
        # Load data
        df = pd.read_csv(filepath)
        
        # Separate features and target
        # Assume the last column is the target variable
        X = df.iloc[:, :-1].copy()
        y = df.iloc[:, -1].copy()
        
        # Handle categorical features - encode them
        label_encoders = {}
        for column in X.columns:
            if X[column].dtype == 'object' or X[column].dtype == 'category':
                le = LabelEncoder()
                X[column] = le.fit_transform(X[column].astype(str))
                label_encoders[column] = le
        
        # Determine if this is classification or regression
        is_classification = False
        target_encoder = None
        
        # Check if target is categorical or has few unique values
        if y.dtype == 'object' or y.dtype == 'category':
            is_classification = True
            target_encoder = LabelEncoder()
            y = target_encoder.fit_transform(y.astype(str))
        elif len(y.unique()) < 20:  # If less than 20 unique values, treat as classification
            is_classification = True
            y = y.astype(int)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Create appropriate model
        if is_classification:
            model = DecisionTreeClassifier(
                max_depth=5,
                min_samples_split=5,
                min_samples_leaf=2,
                random_state=42
            )
            scoring = 'accuracy'
            model_type = 'Classification'
        else:
            model = DecisionTreeRegressor(
                max_depth=5,
                min_samples_split=5,
                min_samples_leaf=2,
                random_state=42
            )
            scoring = 'r2'
            model_type = 'Regression'
        
        # Generate learning curve for progress visualization
        train_sizes = np.linspace(0.1, 1.0, 10)
        train_sizes_abs, train_scores, test_scores = learning_curve(
            model, X_train, y_train, 
            train_sizes=train_sizes,
            cv=5,
            n_jobs=-1,
            scoring=scoring
        )
        
        # Train final model on full training set
        model.fit(X_train, y_train)
        
        # Make predictions
        y_pred = model.predict(X_test)
        
        # Calculate performance metric
        if is_classification:
            score = accuracy_score(y_test, y_pred)
            score_label = 'Accuracy'
        else:
            score = r2_score(y_test, y_pred)
            rmse = np.sqrt(mean_squared_error(y_test, y_pred))
            score_label = 'R² Score'
        
        # Get feature importance
        feature_importance = dict(zip(
            X.columns.tolist(),
            model.feature_importances_.tolist()
        ))
        
        # Create progress plot
        progress_fig = create_progress_plot(
            train_sizes_abs, train_scores, test_scores, 
            model_type, score_label
        )
        progress_plot = plot_to_base64(progress_fig)
        
        train_time = time.time() - start_time
        
        # Prepare result
        result = {
            'accuracy': float(score),
            'trainTime': float(train_time),
            'featureImportance': feature_importance,
            'progressPlot': progress_plot,
            'numFeatures': len(X.columns),
            'numSamples': len(df),
            'trainSamples': len(X_train),
            'testSamples': len(X_test),
            'modelType': model_type,
            'scoreLabel': score_label
        }
        
        # Add RMSE for regression
        if not is_classification:
            result['rmse'] = float(rmse)
        
        print(json.dumps(result))
        
    except Exception as e:
        import traceback
        error_result = {
            'error': str(e),
            'traceback': traceback.format_exc()
        }
        print(json.dumps(error_result), file=sys.stderr)
        sys.exit(1)

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'Usage: train_model.py <filepath>'}), file=sys.stderr)
        sys.exit(1)
    
    filepath = sys.argv[1]
    train_decision_tree(filepath)
