"""
02_cleaning.py -- Data Cleaning and Preprocessing
"""
import pandas as pd
import numpy as np
import os

# Create data directory if it doesn't exist
os.makedirs("data", exist_ok=True)

# Load raw data (using relative path)
df = pd.read_csv("data/house_rent_raw.csv")

print(f"Initial data shape: {df.shape}")
print(f"Initial columns: {df.columns.tolist()}")

# Display first few rows
print("\nFirst 5 rows of raw data:")
print(df.head())

# 1. Handle missing values
print(f"\nMissing values before cleaning:")
print(df.isnull().sum())

# Drop rows with missing critical columns
critical_cols = ['Rent', 'BHK', 'Size_sqft', 'City']
df = df.dropna(subset=critical_cols)

# For other columns, fill with appropriate values
df['Bathroom'] = df['Bathroom'].fillna(df['Bathroom'].median())
df['Floor'] = df['Floor'].fillna(1)
df['Total_Floors'] = df['Total_Floors'].fillna(1)
# Remove Year_Built reference since it doesn't exist
df['Building_Age_Years'] = df['Building_Age_Years'].fillna(df['Building_Age_Years'].median())
df['Distance_to_City_Center_km'] = df['Distance_to_City_Center_km'].fillna(df['Distance_to_City_Center_km'].median())

# 2. Remove duplicates
df = df.drop_duplicates(subset=['City', 'BHK', 'Size_sqft', 'Rent'])

# 3. Handle outliers using IQR method
def remove_outliers(df, column):
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    return df[(df[column] >= lower_bound) & (df[column] <= upper_bound)]

# Remove outliers for numeric columns
numeric_cols = ['Rent', 'BHK', 'Bathroom', 'Size_sqft', 'Building_Age_Years']
for col in numeric_cols:
    if col in df.columns:
        df = remove_outliers(df, col)

print(f"\nData shape after cleaning: {df.shape}")
print(f"\nMissing values after cleaning:")
print(df.isnull().sum())

# Save cleaned data (using relative path)
df.to_csv("data/house_rent_clean.csv", index=False)
print(f"\n✅ Data cleaning complete! Saved to: data/house_rent_clean.csv")
print(f"📊 Cleaned data shape: {df.shape}")