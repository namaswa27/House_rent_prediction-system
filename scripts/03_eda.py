"""
03_eda.py -- Exploratory Data Analysis
"""
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import os
import warnings
warnings.filterwarnings('ignore')

# Create directories if they don't exist
os.makedirs("data", exist_ok=True)
os.makedirs("plots", exist_ok=True)
os.makedirs("images", exist_ok=True)

# Set plot style
plt.style.use('seaborn-v0_8-darkgrid')
sns.set_palette("husl")

# Load cleaned data (using relative path)
df = pd.read_csv("data/house_rent_clean.csv")

print("=" * 60)
print("HOUSE RENT DATA - EXPLORATORY DATA ANALYSIS")
print("=" * 60)

print(f"\n📊 Dataset Shape: {df.shape}")
print(f"📋 Columns: {df.columns.tolist()}")

print("\n" + "=" * 60)
print("1. BASIC STATISTICS")
print("=" * 60)
print(df.describe())

print("\n" + "=" * 60)
print("2. DATA TYPES AND MISSING VALUES")
print("=" * 60)
print(df.dtypes)
print(f"\nMissing values:\n{df.isnull().sum()}")

print("\n" + "=" * 60)
print("3. CATEGORICAL VARIABLES DISTRIBUTION")
print("=" * 60)

categorical_cols = ['City', 'Property_Type', 'Furnishing_Status', 'Tenant_Preferred', 
                    'Area_Type', 'Point_of_Contact']

for col in categorical_cols:
    if col in df.columns:
        print(f"\n{col}:")
        print(df[col].value_counts().head())

# Plot 1: Rent Distribution
plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
plt.hist(df['Rent'], bins=30, edgecolor='black', alpha=0.7)
plt.xlabel('Monthly Rent')
plt.ylabel('Frequency')
plt.title('Rent Distribution')

plt.subplot(1, 2, 2)
# Fix: Use DataFrame boxplot instead of Series
df[['Rent']].boxplot()
plt.ylabel('Monthly Rent')
plt.title('Rent Boxplot')

plt.tight_layout()
plt.savefig('plots/01_rent_distribution.png', dpi=150, bbox_inches='tight')
plt.close()
print("\n✅ Rent distribution plots saved to: plots/01_rent_distribution.png")

# Plot 2: Rent by City
plt.figure(figsize=(12, 6))
city_avg = df.groupby('City')['Rent'].mean().sort_values(ascending=True)
city_avg.plot(kind='barh')
plt.xlabel('Average Monthly Rent')
plt.ylabel('City')
plt.title('Average Rent by City')
plt.tight_layout()
plt.savefig('plots/02_rent_by_city.png', dpi=150, bbox_inches='tight')
plt.close()
print("✅ Rent by city plot saved to: plots/02_rent_by_city.png")

# Plot 3: Rent vs Size
plt.figure(figsize=(12, 5))

plt.subplot(1, 2, 1)
plt.scatter(df['Size_sqft'], df['Rent'], alpha=0.3)
plt.xlabel('Size (sqft)')
plt.ylabel('Rent')
plt.title('Rent vs Size')

plt.subplot(1, 2, 2)
plt.scatter(df['BHK'], df['Rent'], alpha=0.3)
plt.xlabel('BHK')
plt.ylabel('Rent')
plt.title('Rent vs BHK')

plt.tight_layout()
plt.savefig('plots/03_rent_vs_features.png', dpi=150, bbox_inches='tight')
plt.close()
print("✅ Rent vs features plots saved to: plots/03_rent_vs_features.png")

# Plot 4: Correlation Heatmap
plt.figure(figsize=(12, 10))
numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
corr_matrix = df[numeric_cols].corr()
sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', center=0, fmt='.2f', linewidths=0.5)
plt.title('Correlation Matrix', fontsize=16)
plt.tight_layout()
plt.savefig('plots/04_correlation_matrix.png', dpi=150, bbox_inches='tight')
plt.close()
print("✅ Correlation matrix saved to: plots/04_correlation_matrix.png")

# Plot 5: Rent by Furnishing Status
plt.figure(figsize=(10, 6))
if 'Furnishing_Status' in df.columns:
    df.boxplot(column='Rent', by='Furnishing_Status')
    plt.title('Rent by Furnishing Status')
    plt.suptitle('')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('plots/06_rent_by_furnishing.png', dpi=150, bbox_inches='tight')
    plt.close()
    print("✅ Rent by furnishing plot saved to: plots/06_rent_by_furnishing.png")

# Summary statistics
print("\n" + "=" * 60)
print("SUMMARY STATISTICS")
print("=" * 60)

print(f"\nTotal Records: {len(df)}")
print(f"Unique Cities: {df['City'].nunique()}")
print(f"Rent Range: ${df['Rent'].min():.2f} - ${df['Rent'].max():.2f}")
print(f"Average Rent: ${df['Rent'].mean():.2f}")
print(f"Median Rent: ${df['Rent'].median():.2f}")
print(f"Average Size: {df['Size_sqft'].mean():.2f} sqft")
print(f"Average BHK: {df['BHK'].mean():.2f}")
print(f"Average Bathrooms: {df['Bathroom'].mean():.2f}")

# City-wise statistics
print("\n" + "=" * 60)
print("CITY-WISE STATISTICS")
print("=" * 60)
city_stats = df.groupby('City').agg({
    'Rent': ['mean', 'median', 'min', 'max', 'count'],
    'Size_sqft': 'mean',
    'BHK': 'mean'
}).round(2)
print(city_stats)

print("\n" + "=" * 60)
print("✅ EDA COMPLETE!")
print(f"📁 All plots saved to: plots/ directory")
print("=" * 60)