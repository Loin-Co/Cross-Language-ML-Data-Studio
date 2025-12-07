#!/usr/bin/env Rscript
# R ANOVA Statistical Test Script
# Performs one-way ANOVA to test if numeric features differ by categorical groups

# Suppress warnings and messages
options(warn = -1)
suppressPackageStartupMessages({
  library(tidyverse)
  library(jsonlite)
})

# Main ANOVA function
perform_anova <- function(filepath) {
  tryCatch({
    # Read CSV file
    df <- read_csv(filepath, show_col_types = FALSE)
    
    # Find categorical columns (for grouping)
    categorical_cols <- names(df)[sapply(df, function(col) {
      is.character(col) || is.factor(col) || 
      (is.numeric(col) && length(unique(col)) < 10 && all(col == floor(col)))
    })]
    
    # Find numeric columns (for testing)
    numeric_cols <- names(df)[sapply(df, is.numeric)]
    
    anova_results <- list()
    
    if (length(categorical_cols) > 0 && length(numeric_cols) > 0) {
      # Use first categorical column as grouping variable
      group_col <- categorical_cols[1]
      group_data <- df[[group_col]]
      
      # Convert to factor if not already
      if (!is.factor(group_data)) {
        group_data <- as.factor(as.character(group_data))
      }
      
      # Perform ANOVA for each numeric column
      for (num_col in numeric_cols) {
        numeric_data <- df[[num_col]]
        
        # Skip if all values are the same
        if (length(unique(numeric_data)) < 2) {
          next
        }
        
        # Create dataframe for ANOVA
        anova_df <- data.frame(
          value = numeric_data,
          group = group_data
        )
        
        # Remove NA values
        anova_df <- na.omit(anova_df)
        
        # Check if we have at least 2 groups with data
        if (length(unique(anova_df$group)) < 2) {
          next
        }
        
        # Perform one-way ANOVA
        anova_model <- aov(value ~ group, data = anova_df)
        anova_summary <- summary(anova_model)
        
        p_value <- anova_summary[[1]]$`Pr(>F)`[1]
        f_value <- anova_summary[[1]]$`F value`[1]
        
        # Determine statistical significance
        if (p_value < 0.001) {
          interpretation <- sprintf("Highly significant difference (p < 0.001, F = %.2f). The groups differ substantially.", f_value)
          significance <- "highly_significant"
        } else if (p_value < 0.05) {
          interpretation <- sprintf("Significant difference (p = %.4f, F = %.2f). The groups differ statistically.", p_value, f_value)
          significance <- "significant"
        } else {
          interpretation <- sprintf("No significant difference (p = %.4f, F = %.2f). The groups are statistically similar.", p_value, f_value)
          significance <- "not_significant"
        }
        
        # Store result
        anova_results[[num_col]] <- list(
          feature = num_col,
          groupBy = group_col,
          fValue = round(f_value, 4),
          pValue = round(p_value, 4),
          significance = significance,
          interpretation = interpretation,
          numGroups = length(unique(anova_df$group)),
          sampleSize = nrow(anova_df)
        )
      }
    }
    
    # Prepare result
    result <- list(
      anovaResults = anova_results,
      hasResults = length(anova_results) > 0,
      groupColumn = if (length(categorical_cols) > 0) categorical_cols[1] else NULL,
      testedColumns = names(anova_results)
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

if (length(args) < 1) {
  error_result <- list(error = "Usage: anova_test.R <filepath>")
  cat(toJSON(error_result, auto_unbox = TRUE), file = stderr())
  quit(status = 1)
}

filepath <- args[1]
perform_anova(filepath)
