"""
Streamlit App -- House Rent Prediction
Run locally with:  streamlit run app.py
Deploy free on Streamlit Community Cloud, Hugging Face Spaces, or Render.
"""
import json
import joblib
import numpy as np
import pandas as pd
import streamlit as st

st.set_page_config(page_title="House Rent Predictor", page_icon="🏠", layout="centered")

MODEL_DIR = "models/"


@st.cache_resource
def load_artifacts():
    model = joblib.load(MODEL_DIR + "best_model.joblib")
    scaler = joblib.load(MODEL_DIR + "scaler.joblib")
    with open(MODEL_DIR + "feature_names.json") as f:
        feature_names = json.load(f)
    with open(MODEL_DIR + "meta.json") as f:
        meta = json.load(f)
    return model, scaler, feature_names, meta


model, scaler, feature_names, meta = load_artifacts()

st.title("🏠 House Rent Prediction")
st.write("Enter property details below to estimate the expected monthly rent.")

col1, col2 = st.columns(2)
with col1:
    bhk = st.selectbox("BHK (Bedrooms)", [1, 2, 3, 4, 5], index=1)
    size = st.number_input("Size (sqft)", min_value=200, max_value=5000, value=900, step=50)
    bathroom = st.selectbox("Bathrooms", [1, 2, 3, 4, 5, 6], index=1)
    floor = st.number_input("Floor", min_value=0, max_value=60, value=3)
    total_floors = st.number_input("Total Floors in Building", min_value=1, max_value=60, value=10)
    age = st.number_input("Building Age (years)", min_value=0, max_value=80, value=8)
with col2:
    distance = st.number_input("Distance to City Center (km)", min_value=0.0, max_value=60.0, value=5.0)
    city = st.selectbox("City", ["Metro City A", "Metro City B", "Metro City C",
                                  "Tier2 City D", "Tier2 City E", "Tier3 City F"])
    area_type = st.selectbox("Area Type", ["Super Area", "Carpet Area", "Built Area"])
    furnishing = st.selectbox("Furnishing Status", ["Unfurnished", "Semi-Furnished", "Furnished"])
    tenant = st.selectbox("Tenant Preferred", ["Family", "Bachelors", "Both"])
    parking = st.selectbox("Parking Available", ["Yes", "No"])
    contact = st.selectbox("Point of Contact", ["Owner", "Agent", "Builder"])

if st.button("Predict Rent", type="primary"):
    # Recreate the engineered features exactly as in training
    floor_ratio = floor / max(total_floors, 1)
    size_per_bhk = size / bhk
    bath_per_bhk = bathroom / bhk
    age_cat = ("New" if age <= 5 else "Recent" if age <= 15 else "Established" if age <= 30 else "Old")
    dist_band = ("Central" if distance <= 3 else "Near" if distance <= 8 else
                 "Suburban" if distance <= 15 else "Far")

    raw = {
        "BHK": bhk, "Size_sqft": size, "Bathroom": bathroom, "Floor": floor,
        "Total_Floors": total_floors, "Building_Age_Years": age,
        "Distance_to_City_Center_km": distance, "Floor_Ratio": floor_ratio,
        "Size_per_BHK": size_per_bhk, "Bath_per_BHK": bath_per_bhk,
        f"Area_Type_{area_type}": 1, f"City_{city}": 1,
        f"Furnishing_Status_{furnishing}": 1, f"Tenant_Preferred_{tenant}": 1,
        f"Parking_Available_{parking}": 1, f"Point_of_Contact_{contact}": 1,
        f"Age_Category_{age_cat}": 1, f"Proximity_Band_{dist_band}": 1,
    }
    row = pd.DataFrame([{col: raw.get(col, 0) for col in feature_names}])

    X_input = scaler.transform(row) if meta["uses_scaled_input"] else row
    prediction = model.predict(X_input)[0]

    st.success(f"### Estimated Monthly Rent: **{prediction:,.0f}**")
    st.caption(f"Model used: {meta['best_model_name']}. This is an estimate based on historical "
               "listing patterns and should be used as a reference point, not a guarantee.")

st.divider()
st.caption("AI Mini-Project · House Rent Prediction · Trained on a simulated listings dataset.")
