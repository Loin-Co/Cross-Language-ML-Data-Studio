#!/usr/bin/env python3
"""
Python Analysis Script for ML Data Studio
Performs data analysis and visualization using Pandas and Matplotlib
"""

import sys
import json
import pandas as pd
import matplotlib
matplotlib.use('Agg')  # Use non-interactive backend
import matplotlib.pyplot as plt
import io
import base64
import tracemalloc
import traceback
import warnings

warnings.filterwarnings('ignore')

def create_scatter_plot(df, column):
    """Create a scatter plot"""
    fig, ax = plt.subplots(figsize=(10, 6))
    
    # If column is numeric, plot against index
    if pd.api.types.is_numeric_dtype(df[column]):
        ax.scatter(df.index, df[column], alpha=0.6, color='#3b82f6', edgecolors='white', linewidth=0.5)
        ax.set_xlabel('Index', fontsize=12)
        ax.set_ylabel(column, fontsize=12)
        ax.set_title(f'Scatter Plot: {column}', fontsize=14, fontweight='bold')
    else:
        # For categorical, show value counts
        value_counts = df[column].value_counts()
        ax.scatter(range(len(value_counts)), value_counts.values, alpha=0.6, 
                  color='#3b82f6', s=100, edgecolors='white', linewidth=0.5)
        ax.set_xlabel('Category Index', fontsize=12)
        ax.set_ylabel('Count', fontsize=12)
        ax.set_title(f'Scatter Plot: {column} Value Counts', fontsize=14, fontweight='bold')
    
    ax.grid(True, alpha=0.3)
    plt.tight_layout()
    return fig

def create_box_plot(df, column):
    """Create a box plot"""
    fig, ax = plt.subplots(figsize=(10, 6))
    
    if pd.api.types.is_numeric_dtype(df[column]):
        # Numeric data
        ax.boxplot(df[column].dropna(), vert=True, patch_artist=True,
                  boxprops=dict(facecolor='#3b82f6', alpha=0.6),
                  medianprops=dict(color='red', linewidth=2),
                  whiskerprops=dict(color='#3b82f6'),
                  capprops=dict(color='#3b82f6'))
        ax.set_ylabel(column, fontsize=12)
        ax.set_title(f'Box Plot: {column}', fontsize=14, fontweight='bold')
    else:
        # Categorical - show value counts as box plot
        value_counts = df[column].value_counts()
        ax.boxplot([value_counts.values], vert=True, patch_artist=True,
                  boxprops=dict(facecolor='#3b82f6', alpha=0.6),
                  medianprops=dict(color='red', linewidth=2))
        ax.set_ylabel('Count', fontsize=12)
        ax.set_title(f'Box Plot: {column} Distribution', fontsize=14, fontweight='bold')
    
    ax.grid(True, alpha=0.3, axis='y')
    plt.tight_layout()
    return fig

def create_histogram(df, column):
    """Create a histogram"""
    fig, ax = plt.subplots(figsize=(10, 6))
    
    if pd.api.types.is_numeric_dtype(df[column]):
        # Numeric data
        ax.hist(df[column].dropna(), bins=30, color='#3b82f6', alpha=0.7, edgecolor='white')
        ax.set_xlabel(column, fontsize=12)
        ax.set_ylabel('Frequency', fontsize=12)
        ax.set_title(f'Histogram: {column}', fontsize=14, fontweight='bold')
    else:
        # Categorical - bar chart
        value_counts = df[column].value_counts().head(20)  # Top 20 categories
        ax.bar(range(len(value_counts)), value_counts.values, color='#3b82f6', alpha=0.7, edgecolor='white')
        ax.set_xlabel('Categories', fontsize=12)
        ax.set_ylabel('Count', fontsize=12)
        ax.set_title(f'Histogram: {column} (Top 20)', fontsize=14, fontweight='bold')
        ax.set_xticks(range(len(value_counts)))
        ax.set_xticklabels(value_counts.index, rotation=45, ha='right')
    
    ax.grid(True, alpha=0.3, axis='y')
    plt.tight_layout()
    return fig

def create_sepal_scatter_plot(df, column):
    """Create a scatter plot of two numeric columns with labeled axes"""
    # Clear any existing plots to avoid caching
    plt.close('all')
    plt.clf()
    
    fig, ax = plt.subplots(figsize=(10, 6))
    
    # Check if column parameter contains two columns separated by '|'
    if '|' in column:
        cols = column.split('|')
        x_col = cols[0].strip()
        y_col = cols[1].strip() if len(cols) > 1 else cols[0].strip()
        
        print(f"DEBUG: Plotting {x_col} (X-axis) vs {y_col} (Y-axis)", file=sys.stderr)
        
        if x_col in df.columns and y_col in df.columns:
            # User selected specific columns - X-axis is first parameter, Y-axis is second
            x_data = df[x_col]
            y_data = df[y_col]
            
            # Handle categorical columns - convert to numeric codes
            if not pd.api.types.is_numeric_dtype(x_data):
                # Categorical X - convert to numeric codes
                x_categories = x_data.astype('category')
                x_data_plot = x_categories.cat.codes
                x_labels = x_categories.cat.categories.tolist()
            else:
                x_data_plot = x_data
                x_labels = None
            
            if not pd.api.types.is_numeric_dtype(y_data):
                # Categorical Y - convert to numeric codes
                y_categories = y_data.astype('category')
                y_data_plot = y_categories.cat.codes
                y_labels = y_categories.cat.categories.tolist()
            else:
                y_data_plot = y_data
                y_labels = None
            
            ax.scatter(x_data_plot, y_data_plot, 
                      alpha=0.6, color='#3b82f6', s=50, edgecolors='white', linewidth=0.5)
            
            # Set labels
            ax.set_xlabel(f'{x_col}', fontsize=12, fontweight='bold')
            ax.set_ylabel(f'{y_col}', fontsize=12, fontweight='bold')
            title_text = f'{x_col} vs {y_col}'
            ax.set_title(title_text, fontsize=14, fontweight='bold')
            print(f"DEBUG: Set plot title to: {title_text}", file=sys.stderr)
            
            # Set categorical tick labels if needed
            if x_labels:
                ax.set_xticks(range(len(x_labels)))
                ax.set_xticklabels(x_labels, rotation=45, ha='right')
            if y_labels:
                ax.set_yticks(range(len(y_labels)))
                ax.set_yticklabels(y_labels)
            
            ax.grid(True, alpha=0.3)
            plt.tight_layout()
            return fig
        else:
            print(f"DEBUG: Columns not found - x_col={x_col}, y_col={y_col}, available={df.columns.tolist()}", file=sys.stderr)
    
    # Try to find sepal length and width columns (case-insensitive)
    sepal_length_col = None
    sepal_width_col = None
    
    for col in df.columns:
        col_lower = col.lower()
        if 'sepal' in col_lower and 'length' in col_lower:
            sepal_length_col = col
        elif 'sepal' in col_lower and 'width' in col_lower:
            sepal_width_col = col
    
    if sepal_length_col and sepal_width_col:
        # Both sepal columns found - create sepal scatter plot
        ax.scatter(df[sepal_length_col], df[sepal_width_col], 
                  alpha=0.6, color='#3b82f6', s=50, edgecolors='white', linewidth=0.5)
        ax.set_xlabel(f'{sepal_length_col} (cm)', fontsize=12, fontweight='bold')
        ax.set_ylabel(f'{sepal_width_col} (cm)', fontsize=12, fontweight='bold')
        ax.set_title('Sepal Length vs Sepal Width', fontsize=14, fontweight='bold')
        ax.grid(True, alpha=0.3)
    else:
        # Sepal columns not found - use first two numeric columns
        numeric_cols = df.select_dtypes(include=['number']).columns.tolist()
        
        if len(numeric_cols) >= 2:
            x_col = numeric_cols[0]
            y_col = numeric_cols[1]
            ax.scatter(df[x_col], df[y_col], 
                      alpha=0.6, color='#3b82f6', s=50, edgecolors='white', linewidth=0.5)
            ax.set_xlabel(f'{x_col}', fontsize=12, fontweight='bold')
            ax.set_ylabel(f'{y_col}', fontsize=12, fontweight='bold')
            ax.set_title(f'{x_col} vs {y_col}', fontsize=14, fontweight='bold')
            ax.grid(True, alpha=0.3)
        else:
            # Not enough numeric columns
            ax.text(0.5, 0.5, f'Need at least 2 numeric columns for scatter plot\n' +
                    f'Available columns: {", ".join(df.columns[:5])}',
                    ha='center', va='center', fontsize=12, color='red')
            ax.set_title('Error: Insufficient Numeric Columns', fontsize=14, fontweight='bold')
    
    plt.tight_layout()
    return fig

def plot_to_base64(fig):
    """Convert matplotlib figure to base64 encoded string"""
    # Get the title from the figure for debugging
    axes = fig.get_axes()
    if axes:
        title = axes[0].get_title()
        print(f"DEBUG: Encoding plot with title: {title}", file=sys.stderr)
    
    buf = io.BytesIO()
    fig.savefig(buf, format='png', dpi=100, bbox_inches='tight')
    buf.seek(0)
    img_base64 = base64.b64encode(buf.read()).decode('utf-8')
    buf.close()
    plt.close(fig)
    return img_base64

def analyze_data(filepath, plot_type, column):
    """Main analysis function"""
    # Start memory tracking
    tracemalloc.start()
    
    try:
        # Read CSV file
        df = pd.read_csv(filepath)
        
        # DATA CLEANING: Check for missing values and fill with column mean
        missing_info = {}
        cleaned_columns = []
        
        for col in df.columns:
            missing_count = df[col].isnull().sum()
            if missing_count > 0:
                missing_info[col] = int(missing_count)
                
                # Fill missing values based on column type
                if pd.api.types.is_numeric_dtype(df[col]):
                    # Fill numeric columns with mean
                    mean_value = df[col].mean()
                    df[col].fillna(mean_value, inplace=True)
                    cleaned_columns.append(f"{col} (filled {missing_count} with mean: {mean_value:.2f})")
                else:
                    # Fill categorical columns with mode
                    mode_value = df[col].mode()[0] if not df[col].mode().empty else 'Unknown'
                    df[col].fillna(mode_value, inplace=True)
                    cleaned_columns.append(f"{col} (filled {missing_count} with mode: {mode_value})")
        
        total_missing = sum(missing_info.values())
        
        # Get columns
        columns = df.columns.tolist()
        
        # For sepal_scatter, column validation is handled within create_sepal_scatter_plot
        if plot_type != 'sepal_scatter':
            # Auto-select column if 'auto' or empty
            if not column or column == 'auto':
                # Try to find first numeric column
                numeric_cols = df.select_dtypes(include=['number']).columns.tolist()
                column = numeric_cols[0] if numeric_cols else columns[0]
            
            # Validate column exists
            if column not in columns:
                column = columns[0]
        
        # Get data preview (first 5 rows)
        preview = df.head(5).to_dict('records')
        
        # Create visualization based on plot type
        if plot_type == 'scatter':
            fig = create_scatter_plot(df, column)
        elif plot_type == 'box':
            fig = create_box_plot(df, column)
        elif plot_type == 'histogram':
            fig = create_histogram(df, column)
        elif plot_type == 'sepal_scatter':
            fig = create_sepal_scatter_plot(df, column)
        else:
            fig = create_scatter_plot(df, column)  # Default
        
        # Convert plot to base64
        plot_image = plot_to_base64(fig)
        
        # Get memory usage
        current, peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        memory_mb = peak / 1024 / 1024
        
        # Prepare result
        result = {
            'dataPreview': preview,
            'columns': columns,
            'rowCount': len(df),
            'plotImage': plot_image,
            'dataCleaning': {
                'totalMissing': total_missing,
                'missingByColumn': missing_info,
                'cleanedColumns': cleaned_columns
            },
            'metrics': {
                'memoryUsage': round(memory_mb, 2),
                'executionTime': 0  # Will be set by Node.js
            }
        }
        
        # Output as JSON
        print(json.dumps(result))
        
    except Exception as e:
        error_result = {
            'error': str(e),
            'traceback': traceback.format_exc()
        }
        print(json.dumps(error_result), file=sys.stderr)
        sys.exit(1)

if __name__ == '__main__':
    if len(sys.argv) < 4:
        print(json.dumps({'error': 'Usage: analysis_script.py <filepath> <plot_type> <column>'}), 
              file=sys.stderr)
        sys.exit(1)
    
    filepath = sys.argv[1]
    plot_type = sys.argv[2]
    column = sys.argv[3]
    
    analyze_data(filepath, plot_type, column)
