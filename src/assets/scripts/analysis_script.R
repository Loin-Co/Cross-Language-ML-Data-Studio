#!/usr/bin/env Rscript
# R Analysis Script for ML Data Studio
# Performs data analysis and visualization using Tidyverse and ggplot2

# Suppress warnings and messages
options(warn = -1)
suppressPackageStartupMessages({
  library(tidyverse)
  library(jsonlite)
})

# Function to create scatter plot
create_scatter_plot <- function(df, column) {
  if (is.numeric(df[[column]])) {
    # Numeric scatter plot
    p <- ggplot(df, aes(x = seq_len(nrow(df)), y = .data[[column]])) +
      geom_point(color = "#a855f7", alpha = 0.6, size = 3) +
      labs(
        title = paste("Scatter Plot:", column),
        x = "Index",
        y = column
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12),
        panel.grid.major = element_line(color = "gray90"),
        panel.grid.minor = element_line(color = "gray95")
      )
  } else {
    # Categorical scatter plot (value counts)
    value_counts <- df %>%
      count(.data[[column]], name = "count") %>%
      arrange(desc(count))
    
    p <- ggplot(value_counts, aes(x = seq_len(nrow(value_counts)), y = count)) +
      geom_point(color = "#a855f7", alpha = 0.6, size = 4) +
      labs(
        title = paste("Scatter Plot:", column, "Value Counts"),
        x = "Category Index",
        y = "Count"
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12)
      )
  }
  
  return(p)
}

# Function to create box plot
create_box_plot <- function(df, column) {
  if (is.numeric(df[[column]])) {
    # Numeric box plot
    p <- ggplot(df, aes(x = "", y = .data[[column]])) +
      geom_boxplot(fill = "#a855f7", alpha = 0.6, color = "#7e22ce") +
      labs(
        title = paste("Box Plot:", column),
        x = "",
        y = column
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12),
        axis.text.x = element_blank()
      )
  } else {
    # Categorical - box plot of value counts
    value_counts <- df %>%
      count(.data[[column]], name = "count")
    
    p <- ggplot(value_counts, aes(x = "", y = count)) +
      geom_boxplot(fill = "#a855f7", alpha = 0.6, color = "#7e22ce") +
      labs(
        title = paste("Box Plot:", column, "Distribution"),
        x = "",
        y = "Count"
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12),
        axis.text.x = element_blank()
      )
  }
  
  return(p)
}

# Function to create histogram
create_histogram <- function(df, column) {
  if (is.numeric(df[[column]])) {
    # Numeric histogram
    p <- ggplot(df, aes(x = .data[[column]])) +
      geom_histogram(bins = 30, fill = "#a855f7", alpha = 0.7, color = "white") +
      labs(
        title = paste("Histogram:", column),
        x = column,
        y = "Frequency"
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12)
      )
  } else {
    # Categorical - bar chart
    value_counts <- df %>%
      count(.data[[column]], name = "count") %>%
      arrange(desc(count)) %>%
      head(20)
    
    p <- ggplot(value_counts, aes(x = reorder(.data[[column]], -count), y = count)) +
      geom_bar(stat = "identity", fill = "#a855f7", alpha = 0.7, color = "white") +
      labs(
        title = paste("Histogram:", column, "(Top 20)"),
        x = "Categories",
        y = "Count"
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12),
        axis.text.x = element_text(angle = 45, hjust = 1)
      )
  }
  
  return(p)
}

# Function to create sepal scatter plot with two columns
create_sepal_scatter <- function(df, column) {
  # Check if column parameter contains two columns separated by '|'
  if (grepl("\\|", column)) {
    cols <- strsplit(column, "\\|")[[1]]
    x_col <- trimws(cols[1])
    y_col <- trimws(if (length(cols) > 1) cols[2] else cols[1])
    
    cat(sprintf("DEBUG: Plotting %s (X-axis) vs %s (Y-axis)\n", x_col, y_col), file = stderr())
    
    if (x_col %in% colnames(df) && y_col %in% colnames(df)) {
      # User selected specific columns
      x_data <- df[[x_col]]
      y_data <- df[[y_col]]
      
      # Handle categorical columns - convert to numeric
      if (!is.numeric(x_data)) {
        x_data <- as.numeric(as.factor(x_data))
      }
      if (!is.numeric(y_data)) {
        y_data <- as.numeric(as.factor(y_data))
      }
      
      plot_df <- data.frame(x = x_data, y = y_data)
      
      p <- ggplot(plot_df, aes(x = x, y = y)) +
        geom_point(color = "#a855f7", alpha = 0.6, size = 3) +
        labs(
          title = paste(x_col, "vs", y_col),
          x = x_col,
          y = y_col
        ) +
        theme_minimal() +
        theme(
          plot.title = element_text(size = 14, face = "bold"),
          axis.title = element_text(size = 12, face = "bold"),
          panel.grid.major = element_line(color = "gray90")
        )
      
      cat(sprintf("DEBUG: Set plot title to: %s vs %s\n", x_col, y_col), file = stderr())
      return(p)
    }
  }
  
  # Fallback: use first two numeric columns
  numeric_cols <- names(df)[sapply(df, is.numeric)]
  
  if (length(numeric_cols) >= 2) {
    x_col <- numeric_cols[1]
    y_col <- numeric_cols[2]
    
    p <- ggplot(df, aes(x = .data[[x_col]], y = .data[[y_col]])) +
      geom_point(color = "#a855f7", alpha = 0.6, size = 3) +
      labs(
        title = paste(x_col, "vs", y_col),
        x = x_col,
        y = y_col
      ) +
      theme_minimal() +
      theme(
        plot.title = element_text(size = 14, face = "bold"),
        axis.title = element_text(size = 12, face = "bold")
      )
  } else {
    # Not enough numeric columns
    p <- ggplot() +
      annotate("text", x = 0.5, y = 0.5, 
               label = paste("Need at least 2 numeric columns for scatter plot\n",
                           "Available columns:", paste(colnames(df)[1:min(5, ncol(df))], collapse = ", ")),
               size = 5, color = "red") +
      theme_void() +
      labs(title = "Error: Insufficient Numeric Columns")
  }
  
  return(p)
}

# Function to convert plot to base64
plot_to_base64 <- function(plot) {
  tmp_file <- tempfile(fileext = ".png")
  ggsave(tmp_file, plot = plot, width = 10, height = 6, dpi = 100, bg = "white")
  
  img_data <- readBin(tmp_file, "raw", file.info(tmp_file)$size)
  img_base64 <- base64enc::base64encode(img_data)
  
  unlink(tmp_file)
  
  return(img_base64)
}

# Main analysis function
analyze_data <- function(filepath, plot_type, column) {
  tryCatch({
    # Start time measurement
    start_time <- Sys.time()
    
    # Read CSV file
    df <- read_csv(filepath, show_col_types = FALSE)
    
    # SUMMARY STATISTICS: Calculate for numeric columns
    numeric_cols <- names(df)[sapply(df, is.numeric)]
    summary_stats <- list()
    
    if (length(numeric_cols) > 0) {
      for (col in numeric_cols) {
        col_data <- df[[col]]
        summary_stats[[col]] <- list(
          min = round(min(col_data, na.rm = TRUE), 2),
          max = round(max(col_data, na.rm = TRUE), 2),
          mean = round(mean(col_data, na.rm = TRUE), 2),
          median = round(median(col_data, na.rm = TRUE), 2),
          sd = round(sd(col_data, na.rm = TRUE), 2),
          q1 = round(quantile(col_data, 0.25, na.rm = TRUE), 2),
          q3 = round(quantile(col_data, 0.75, na.rm = TRUE), 2)
        )
      }
    }
    
    # Get columns
    columns <- colnames(df)
    
    # For sepal_scatter, column validation is handled within create_sepal_scatter
    if (plot_type != "sepal_scatter") {
      # Auto-select column if 'auto' or empty
      if (column == "auto" || column == "") {
        # Try to find first numeric column
        numeric_cols <- names(df)[sapply(df, is.numeric)]
        column <- if (length(numeric_cols) > 0) numeric_cols[1] else columns[1]
      }
      
      # Validate column exists
      if (!(column %in% columns)) {
        column <- columns[1]
      }
    }
    
    # Get data preview (first 5 rows)
    preview <- df %>%
      head(5) %>%
      mutate(across(everything(), as.character))
    
    # Create visualization based on plot type
    plot <- switch(plot_type,
      "scatter" = create_scatter_plot(df, column),
      "box" = create_box_plot(df, column),
      "histogram" = create_histogram(df, column),
      "sepal_scatter" = create_sepal_scatter(df, column),
      create_scatter_plot(df, column)  # default
    )
    
    # Convert plot to base64
    plot_image <- plot_to_base64(plot)
    
    # Calculate memory usage (approximate)
    memory_mb <- as.numeric(object.size(df)) / 1024 / 1024
    
    # Calculate execution time
    end_time <- Sys.time()
    execution_time <- as.numeric(difftime(end_time, start_time, units = "secs")) * 1000
    
    # Prepare result
    result <- list(
      dataPreview = preview,
      columns = columns,
      rowCount = nrow(df),
      plotImage = plot_image,
      summaryStatistics = summary_stats,
      metrics = list(
        memoryUsage = round(memory_mb, 2),
        executionTime = round(execution_time, 0)
      )
    )
    
    # Output as JSON
    cat(toJSON(result, auto_unbox = TRUE, pretty = FALSE))
    
  }, error = function(e) {
    error_result <- list(
      error = as.character(e$message)
    )
    cat(toJSON(error_result, auto_unbox = TRUE), file = stderr())
    quit(status = 1)
  })
}

# Main execution
args <- commandArgs(trailingOnly = TRUE)

if (length(args) < 3) {
  error_result <- list(error = "Usage: analysis_script.R <filepath> <plot_type> <column>")
  cat(toJSON(error_result, auto_unbox = TRUE), file = stderr())
  quit(status = 1)
}

filepath <- args[1]
plot_type <- args[2]
column <- args[3]

analyze_data(filepath, plot_type, column)
