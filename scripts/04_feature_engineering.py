"""
04_feature_engineering.py -- Feature Engineering
"""
import pandas as pd
import numpy as np
import os

# Create data directory if it doesn't exist
os.makedirs("data", exist_ok=True)

# Load the cleaned data (using relative path)
df = pd.read_csv("data/house_rent_clean.csv")

print(f"📊 Original shape: {df.shape}")

# 1. New feature: floor ratio (relative position in building)
df["Floor_Ratio"] = df["Floor"] / df["Total_Floors"].replace(0, 1)

# 2. New feature: size per bedroom (space generosity)
df["Size_per_BHK"] = df["Size_sqft"] / df["BHK"].replace(0, 1)

# 3. New feature: bathroom-to-BHK ratio
df["Bath_per_BHK"] = df["Bathroom"] / df["BHK"].replace(0, 1)

# 4. Bucket building age into categories (captures non-linear effect)
df["Age_Category"] = pd.cut(df["Building_Age_Years"], bins=[-1, 5, 15, 30, 100],
                             labels=["New", "Recent", "Established", "Old"])

# 5. Bucket distance into proximity bands
df["Proximity_Band"] = pd.cut(df["Distance_to_City_Center_km"], bins=[-1, 3, 8, 15, 100],
                               labels=["Central", "Near", "Suburban", "Far"])

# 6. Drop identifier column (not predictive) and near-zero-variance-ish columns
if 'Listing_ID' in df.columns:
    model_df = df.drop(columns=["Listing_ID"])
else:
    model_df = df.copy()

# 7. One-hot encode categoricals
cat_cols = ["Area_Type", "City", "Furnishing_Status", "Tenant_Preferred",
            "Parking_Available", "Point_of_Contact", "Age_Category", "Proximity_Band"]

# Only encode columns that exist
existing_cat_cols = [col for col in cat_cols if col in model_df.columns]
model_df = pd.get_dummies(model_df, columns=existing_cat_cols, drop_first=True)

# Save to data directory with relative path
model_df.to_csv("data/house_rent_features.csv", index=False)

print(f"📊 Final shape: {model_df.shape}")
print("\nNew engineered columns: Floor_Ratio, Size_per_BHK, Bath_per_BHK, Age_Category, Proximity_Band")
print(f"\nColumns in final dataset ({len(model_df.columns)} total):")
print(model_df.columns.tolist())
print(f"\n✅ Feature engineering complete! Data saved to: data/house_rent_features.csv")