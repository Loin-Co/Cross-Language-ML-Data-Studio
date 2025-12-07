import pandas as pd
import numpy as np

# Set random seed for reproducibility
np.random.seed(42)

# Initialize data dictionary with patient demographics and vital signs
data = {
    'PatientID': [f'P{str(i).zfill(4)}' for i in range(1, 101)],
    'Age': np.random.randint(18, 90, 100),
    'Gender': np.random.choice(['M', 'F'], 100),
    'BMI': np.round(np.random.uniform(18.5, 40.0, 100), 1),
    'BloodPressure_Systolic': np.random.randint(90, 180, 100),
    'BloodPressure_Diastolic': np.random.randint(60, 120, 100),
    'HeartRate': np.random.randint(60, 100, 100),
    'Temperature': np.round(np.random.uniform(36.0, 39.5, 100), 1),
    'RespiratoryRate': np.random.randint(12, 25, 100),
    'OxygenSaturation': np.random.randint(85, 100, 100),
    
    # Blood chemistry
    'Glucose': np.random.randint(70, 200, 100),
    'Cholesterol_Total': np.random.randint(150, 300, 100),
    'Cholesterol_LDL': np.random.randint(50, 190, 100),
    'Cholesterol_HDL': np.random.randint(30, 80, 100),
    'Triglycerides': np.random.randint(50, 250, 100),
    
    # Complete Blood Count (CBC)
    'WBC_Count': np.round(np.random.uniform(4.0, 11.0, 100), 1),
    'RBC_Count': np.round(np.random.uniform(4.2, 6.0, 100), 1),
    'Hemoglobin': np.round(np.random.uniform(12.0, 18.0, 100), 1),
    'Hematocrit': np.round(np.random.uniform(36.0, 54.0, 100), 1),
    'Platelet_Count': np.random.randint(150, 400, 100),
    
    # Electrolytes
    'Sodium': np.random.randint(135, 145, 100),
    'Potassium': np.round(np.random.uniform(3.5, 5.5, 100), 1),
    'Calcium': np.round(np.random.uniform(8.5, 10.5, 100), 1),
    
    # Kidney function
    'Creatinine': np.round(np.random.uniform(0.6, 1.5, 100), 2),
    'BUN': np.random.randint(7, 25, 100),
    
    # Liver function
    'ALT': np.random.randint(7, 60, 100),
    'AST': np.random.randint(10, 50, 100),
    'Bilirubin': np.round(np.random.uniform(0.1, 1.5, 100), 2),
    'Albumin': np.round(np.random.uniform(3.5, 5.5, 100), 1),
    'ProteinTotal': np.round(np.random.uniform(6.0, 8.5, 100), 1),
}

# Add 70 biomarker levels to reach 100 columns total
for i in range(1, 71):
    data[f'BiomarkerLevel_{i}'] = np.round(np.random.uniform(0.1, 100.0, 100), 2)

# Create DataFrame
df = pd.DataFrame(data)

# Save to CSV
df.to_csv('medical_records.csv', index=False)

print(f'Successfully created medical_records.csv with {len(df)} rows and {len(df.columns)} columns')
print(f'\nFirst few columns: {list(df.columns[:10])}')
print(f'\nDataset shape: {df.shape}')
