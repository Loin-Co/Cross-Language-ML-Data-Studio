#!/usr/bin/env Rscript
# R ML Training Script with ANOVA
# Performs statistical testing and model training with progressive updates

# Suppress warnings and messages
options(warn = -1)
suppressPackageStartupMessages({
  library(tidyverse)
  library(jsonlite)
  library(caret)
})

# Function to convert plot to base64
plot_to_base64 <- function(plot) {
  tmp_file <- tempfile(fileext = ".png")
  ggsave(tmp_file, plot = plot, width = 10, height = 6, dpi = 100, bg = "white")
  
  img_data <- readBin(tmp_file, "raw", file.info(tmp_file)$size)
  img_base64 <- base64enc::base64encode(img_data)
  
  unlink(tmp_file)
  
  return(img_base64)
}

# Function to create progress plot
create_progress_plot <- function(train_sizes, train_scores, test_scores, model_type, score_label) {
  plot_df <- data.frame(
    size = rep(train_sizes, 2),
    score = c(train_scores, test_scores),
    type = factor(rep(c("Training Score", "Validation Score"), each = length(train_sizes)),
                  levels = c("Training Score", "Validation Score"))
  )
  
  p <- ggplot(plot_df, aes(x = size, y = score, color = type)) +
    geom_line(size = 1.2) +
    geom_point(size = 3) +
    scale_color_manual(values = c("Training Score" = "#3b82f6", "Validation Score" = "#10b981")) +
    labs(
      title = paste("Decision Tree", model_type, "Learning Curve"),
      x = "Training Set Size",
      y = score_label,
      color = ""
    ) +
    theme_minimal() +
    theme(
      plot.title = element_text(size = 14, face = "bold"),
      axis.title = element_text(size = 12, face = "bold"),
      legend.position = "bottom",
      panel.grid.major = element_line(color = "gray90")
    )
  
  if (score_label == "Accuracy") {
    p <- p + ylim(0, 1.05)
  }
  
  return(p)
}

# Function to send progress update
send_progress <- function(step, total_steps, train_sizes, train_scores, test_scores, model_type, score_label) {
  progress_data <- list(
    type = "progress",
    step = step,
    totalSteps = total_steps,
    percentage = as.integer((step / total_steps) * 100),
    trainSizes = train_sizes,
    trainScores = train_scores,
    testScores = test_scores,
    modelType = model_type,
    scoreLabel = score_label
  )
  
  # Create current progress plot
  if (length(train_sizes) > 0) {
    plot <- create_progress_plot(train_sizes, train_scores, test_scores, model_type, score_label)
    progress_data$progressPlot <- plot_to_base64(plot)
  }
  
  cat(toJSON(progress_data, auto_unbox = TRUE, pretty = FALSE), "\n")
  flush.console()
}

# Main training function
train_model_progressive <- function(filepath) {
  tryCatch({
    start_time <- Sys.time()
    
    # Read CSV file
    df <- read_csv(filepath, show_col_types = FALSE)
    
    # Separate features and target (last column is target)
    target_col <- ncol(df)
    X <- df[, -target_col, drop = FALSE]
    y <- df[[target_col]]
    
    # Convert character/factor columns in X to numeric
    for (col in names(X)) {
      if (!is.numeric(X[[col]])) {
        X[[col]] <- as.numeric(as.factor(X[[col]]))
      }
    }
    
    # Determine if classification or regression
    is_classification <- FALSE
    if (is.character(y) || is.factor(y)) {
      is_classification <- TRUE
      y <- as.factor(y)
    } else if (is.numeric(y)) {
      # For numeric columns, only treat as classification if:
      # 1. All values are integers (no decimals)
      # 2. Fewer than 10 unique values
      unique_vals <- unique(y)
      all_integers <- all(y == floor(y))
      if (all_integers && length(unique_vals) < 10) {
        is_classification <- TRUE
        y <- as.factor(as.character(y))
      }
    }
    
    if (is_classification) {
      model_type <- "Classification"
      score_label <- "Accuracy"
    } else {
      model_type <- "Regression"
      score_label <- "R² Score"
    }
    
    # Perform ANOVA if classification with numeric features
    anova_results <- NULL
    statistical_significance <- NULL
    if (is_classification && ncol(X) > 0) {
      # Perform one-way ANOVA on first numeric column
      first_numeric_col <- names(X)[1]
      anova_formula <- as.formula(paste(first_numeric_col, "~ y"))
      anova_df <- data.frame(value = X[[first_numeric_col]], group = y)
      names(anova_df) <- c(first_numeric_col, "group")
      
      anova_model <- aov(as.formula(paste(first_numeric_col, "~ group")), data = anova_df)
      anova_summary <- summary(anova_model)
      
      p_value <- anova_summary[[1]]$`Pr(>F)`[1]
      f_value <- anova_summary[[1]]$`F value`[1]
      
      anova_results <- list(
        feature = first_numeric_col,
        fValue = round(f_value, 4),
        pValue = round(p_value, 4)
      )
      
      if (p_value < 0.001) {
        statistical_significance <- sprintf("There is a highly significant difference (p < 0.001, F = %.2f). The groups differ substantially.", f_value)
      } else if (p_value < 0.05) {
        statistical_significance <- sprintf("There is a significant difference (p = %.4f, F = %.2f). The groups differ statistically.", p_value, f_value)
      } else {
        statistical_significance <- sprintf("There is no significant difference (p = %.4f, F = %.2f). The groups are statistically similar.", p_value, f_value)
      }
    }
    
    # Split data
    set.seed(42)
    train_idx <- createDataPartition(y, p = 0.8, list = FALSE)
    X_train <- X[train_idx, , drop = FALSE]
    X_test <- X[-train_idx, , drop = FALSE]
    y_train <- y[train_idx]
    y_test <- y[-train_idx]
    
    # Progressive training
    train_sizes_values <- seq(0.1, 1.0, by = 0.1)
    total_steps <- length(train_sizes_values)
    
    train_sizes_abs <- c()
    train_scores <- c()
    test_scores <- c()
    
    for (i in seq_along(train_sizes_values)) {
      train_size <- train_sizes_values[i]
      
      # Calculate actual size
      size <- as.integer(nrow(X_train) * train_size)
      if (size < 10) size <- min(10, nrow(X_train))
      
      # For classification, ensure all factor levels are present in subset
      if (is_classification) {
        # Check if we have all levels
        unique_levels <- levels(y_train)
        max_attempts <- 10
        attempt <- 0
        
        repeat {
          attempt <- attempt + 1
          subset_idx <- sample(1:nrow(X_train), size)
          y_subset_check <- y_train[subset_idx]
          
          # Check if all levels are present
          if (all(unique_levels %in% y_subset_check) || attempt >= max_attempts) {
            break
          }
        }
        
        # If still missing levels after max attempts, use sequential sampling
        if (!all(unique_levels %in% y_train[subset_idx])) {
          subset_idx <- 1:size
        }
      } else {
        # For regression, simple sequential sampling
        subset_idx <- 1:size
      }
      
      # Get subset
      X_train_subset <- X_train[subset_idx, , drop = FALSE]
      y_train_subset <- y_train[subset_idx]
      
      # Train model
      if (is_classification) {
        model <- train(X_train_subset, y_train_subset, method = "rpart", 
                      trControl = trainControl(method = "none"),
                      tuneGrid = data.frame(cp = 0.01))
        
        train_pred <- predict(model, X_train_subset)
        test_pred <- predict(model, X_test)
        
        train_score <- mean(train_pred == y_train_subset)
        test_score <- mean(test_pred == y_test)
      } else {
        model <- train(X_train_subset, y_train_subset, method = "rpart",
                      trControl = trainControl(method = "none"),
                      tuneGrid = data.frame(cp = 0.01))
        
        train_pred <- predict(model, X_train_subset)
        test_pred <- predict(model, X_test)
        
        # Calculate R²
        train_score <- 1 - sum((y_train_subset - train_pred)^2) / sum((y_train_subset - mean(y_train_subset))^2)
        test_score <- 1 - sum((y_test - test_pred)^2) / sum((y_test - mean(y_test))^2)
      }
      
      train_sizes_abs <- c(train_sizes_abs, size)
      train_scores <- c(train_scores, train_score)
      test_scores <- c(test_scores, test_score)
      
      # Send progress
      send_progress(i, total_steps, train_sizes_abs, train_scores, test_scores, model_type, score_label)
      
      # Small delay
      Sys.sleep(0.3)
    }
    
    # Train final model
    final_model <- train(X_train, y_train, method = "rpart",
                        trControl = trainControl(method = "none"),
                        tuneGrid = data.frame(cp = 0.01))
    
    final_pred <- predict(final_model, X_test)
    
    if (is_classification) {
      final_score <- mean(final_pred == y_test)
    } else {
      final_score <- 1 - sum((y_test - final_pred)^2) / sum((y_test - mean(y_test))^2)
      rmse <- sqrt(mean((y_test - final_pred)^2))
    }
    
    # Create final plot
    final_plot <- create_progress_plot(train_sizes_abs, train_scores, test_scores, model_type, score_label)
    final_plot_base64 <- plot_to_base64(final_plot)
    
    train_time <- as.numeric(difftime(Sys.time(), start_time, units = "secs"))
    
    # Prepare final result
    result <- list(
      type = "complete",
      accuracy = final_score,
      trainTime = train_time,
      progressPlot = final_plot_base64,
      numFeatures = ncol(X),
      numSamples = nrow(df),
      trainSamples = nrow(X_train),
      testSamples = nrow(X_test),
      modelType = model_type,
      scoreLabel = score_label
    )
    
    if (!is_classification) {
      result$rmse <- rmse
    }
    
    if (!is.null(anova_results)) {
      result$anovaResults <- anova_results
      result$statisticalSignificance <- statistical_significance
    }
    
    cat(toJSON(result, auto_unbox = TRUE, pretty = FALSE), "\n")
    flush.console()
    
  }, error = function(e) {
    error_result <- list(
      type = "error",
      error = as.character(e$message)
    )
    cat(toJSON(error_result, auto_unbox = TRUE), file = stderr())
    quit(status = 1)
  })
}

# Main execution
args <- commandArgs(trailingOnly = TRUE)

if (length(args) < 1) {
  error_result <- list(error = "Usage: train_model_progressive.R <filepath>")
  cat(toJSON(error_result, auto_unbox = TRUE), file = stderr())
  quit(status = 1)
}

filepath <- args[1]
train_model_progressive(filepath)
