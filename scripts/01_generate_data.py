"""
01_generate_data.py
--------------------
Generates a realistic synthetic house-rent dataset that mirrors the structure
and relationships found in real-world rental listing datasets (e.g. the
"House Rent Prediction Dataset" commonly found on Kaggle).

NOTE ON DATA SOURCE:
This sandbox environment has no internet access, so a live Kaggle/UCI
download is not possible. Instead we simulate a realistic listings dataset
using domain-informed generative rules (city tiers, size-to-rent scaling,
furnishing premiums, distance decay, etc.) plus injected noise, missing
values, duplicates and outliers -- so the downstream cleaning, EDA and
modeling steps are genuine and non-trivial, exactly as they would be on a
real scraped/downloaded dataset.
"""
import numpy as np
import pandas as pd

rng = np.random.default_rng(42)
N = 3200

cities = {
    # city: (tier_multiplier, base_rent_per_sqft)
    "Metro City A": (1.00, 28),
    "Metro City B": (0.92, 24),
    "Metro City C": (0.85, 21),
    "Tier2 City D": (0.55, 13),
    "Tier2 City E": (0.50, 12),
    "Tier3 City F": (0.35, 8),
}
city_names = list(cities.keys())
city_probs = [0.22, 0.18, 0.16, 0.16, 0.14, 0.14]

furnishing_levels = {"Unfurnished": 1.0, "Semi-Furnished": 1.12, "Furnished": 1.28}
area_types = ["Super Area", "Carpet Area", "Built Area"]
tenant_pref = ["Family", "Bachelors", "Both"]
contact_type = ["Owner", "Agent", "Builder"]

rows = []
for i in range(N):
    city = rng.choice(city_names, p=city_probs)
    tier_mult, base_psf = cities[city]

    bhk = rng.choice([1, 2, 3, 4, 5], p=[0.18, 0.34, 0.30, 0.13, 0.05])
    size = max(220, rng.normal(bhk * 380 + 150, 130))
    bathrooms = min(bhk + 1, max(1, bhk - rng.integers(0, 2)))
    total_floors = rng.integers(1, 25)
    floor = rng.integers(0, total_floors + 1)
    age = max(0, rng.normal(12, 8))
    dist_km = max(0.2, rng.exponential(6))
    furnishing = rng.choice(list(furnishing_levels.keys()), p=[0.45, 0.35, 0.20])
    area_type = rng.choice(area_types, p=[0.55, 0.30, 0.15])
    tenant = rng.choice(tenant_pref, p=[0.45, 0.30, 0.25])
    contact = rng.choice(contact_type, p=[0.45, 0.40, 0.15])
    parking = rng.choice(["Yes", "No"], p=[0.6, 0.4])

    # ---- Rent generation formula (ground truth relationships) ----
    rent = size * base_psf
    rent *= tier_mult
    rent *= furnishing_levels[furnishing]
    rent *= (1 + 0.05 * bathrooms)
    rent *= (1 - 0.012 * min(dist_km, 25))          # farther from center -> cheaper
    rent *= (1 - 0.004 * age)                        # older building -> slightly cheaper
    rent *= (1 + 0.01 * min(floor, 20))               # higher floor -> small premium
    rent *= (1.05 if parking == "Yes" else 1.0)
    rent += rng.normal(0, rent * 0.08)                # noise
    rent = max(1500, rent)

    rows.append({
        "BHK": bhk,
        "Size_sqft": round(size, 1),
        "Area_Type": area_type,
        "City": city,
        "Furnishing_Status": furnishing,
        "Tenant_Preferred": tenant,
        "Bathroom": bathrooms,
        "Floor": floor,
        "Total_Floors": total_floors,
        "Building_Age_Years": round(age, 1),
        "Distance_to_City_Center_km": round(dist_km, 2),
        "Parking_Available": parking,
        "Point_of_Contact": contact,
        "Rent": round(rent, 0),
    })

df = pd.DataFrame(rows)

# ---------- Inject realistic data-quality issues ----------
# Missing values
for col, frac in [("Building_Age_Years", 0.04), ("Distance_to_City_Center_km", 0.03),
                   ("Parking_Available", 0.02), ("Tenant_Preferred", 0.015)]:
    idx = rng.choice(df.index, size=int(len(df) * frac), replace=False)
    df.loc[idx, col] = np.nan

# Duplicate rows
dup_idx = rng.choice(df.index, size=40, replace=False)
df = pd.concat([df, df.loc[dup_idx]], ignore_index=True)

# Outliers (data-entry style errors)
out_idx = rng.choice(df.index, size=15, replace=False)
df.loc[out_idx, "Rent"] = df.loc[out_idx, "Rent"] * rng.uniform(6, 10, size=15)
out_idx2 = rng.choice(df.index, size=10, replace=False)
df.loc[out_idx2, "Size_sqft"] = df.loc[out_idx2, "Size_sqft"] * rng.uniform(5, 8, size=10)

# Inconsistent text casing / whitespace (common real-world messiness)
noise_idx = rng.choice(df.index, size=60, replace=False)
df.loc[noise_idx, "City"] = df.loc[noise_idx, "City"].str.upper()

df = df.sample(frac=1, random_state=42).reset_index(drop=True)
df.insert(0, "Listing_ID", [f"LST{100000+i}" for i in range(len(df))])

df.to_csv("data/house_rent_raw.csv", index=False)
print("Saved raw dataset:", df.shape)
print(df.head())
