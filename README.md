House Rent Prediction — AI Mini-Project

Predicting monthly rental prices of residential properties from listing
attributes (size, location, furnishing, etc.) using supervised regression.

Problem Statement
Renters and landlords both struggle to judge whether a listed rent is fair
for a given property. This project builds a regression model that estimates
a property's expected monthly rent from its attributes, giving both sides a
fast, data-driven reference price and helping rental platforms flag listings
that are significantly over- or under-priced.

## Task Type
Supervised Machine Learning → **Regression**

## Project Structure
```
house_rent_project/
├── data/
│   ├── house_rent_raw.csv          # generated raw dataset
│   ├── house_rent_clean.csv        # after cleaning
│   ├── house_rent_features.csv     # after feature engineering
│   ├── cleaning_report.txt
│   ├── eda_insights.txt
│   ├── eda_summary_stats.csv
│   ├── model_comparison.csv
│   └── feature_importance.csv
├── images/                         # all EDA & evaluation charts
├── scripts/
│   ├── 01_generate_data.py         # data acquisition / simulation
│   ├── 02_cleaning.py              # cleaning & preprocessing
│   ├── 03_eda.py                   # exploratory data analysis
│   ├── 04_feature_engineering.py
│   └── 05_modeling.py              # training, tuning, evaluation
├── models/
│   ├── best_model.joblib
│   ├── scaler.joblib
│   ├── feature_names.json
│   └── meta.json
├── app/
│   ├── app.py                      # Streamlit deployment demo
│   ├── requirements.txt
│   └── models/                     # bundled model artifacts for deployment
└── README.md
```

## How to Run

```bash
 1. Install dependencies
pip install pandas numpy scikit-learn matplotlib seaborn joblib streamlit

 2. Reproduce the pipeline end to end
python scripts/01_generate_data.py
python scripts/02_cleaning.py
python scripts/03_eda.py
python scripts/04_feature_engineering.py
python scripts/05_modeling.py

 3. Launch the deployment demo
cd app
streamlit run app.py
```

## Data
This sandbox environment has no internet access, so a live download from
Kaggle/UCI was not possible. A realistic **synthetic dataset (3,200+ listings)**
was generated using domain-informed rules that mirror a real rental-listings
dataset (city tier, size, BHK, furnishing, distance-to-center, building age,
etc., each contributing to rent with realistic weights + noise), with
injected missing values, duplicates, and outliers so the cleaning/EDA/modeling
steps are genuine. To reproduce this project on real data, swap
`scripts/01_generate_data.py` for a loader that reads a Kaggle "House Rent
Prediction Dataset" CSV — the rest of the pipeline (columns permitting) needs
no changes.

## Models Compared
| Model | RMSE | MAE | R² |
|---|---|---|---|
| Gradient Boosting | 4,373 | 2,295 | **0.929** |
| Random Forest | 4,394 | 2,216 | 0.928 |
| Decision Tree | 4,948 | 2,729 | 0.909 |
| Ridge Regression | 6,672 | 4,642 | 0.834 |
| Linear Regression | 6,674 | 4,646 | 0.834 |

**Best model: Gradient Boosting Regressor** (tuned via grid search / 5-fold CV).

## Key Insights
- Size (sqft) and City tier are the dominant drivers of rent.
- BHK and bathroom count matter, but mostly through their correlation with size.
- Furnishing status adds a measurable premium independent of size.
- Distance to city center and building age have only marginal effects once
  size and city are accounted for.

## Deployment
A Streamlit app (`app/app.py`) lets a user enter property attributes and get
an instant rent estimate. It can be hosted for free on **Streamlit Community
Cloud**, **Hugging Face Spaces**, or **Render**.

## Team
Emmanuel  Okoth CS/MG/3350/09/22, 
Cleopas Namaswa CS/MK/1117/09/23, 
Ignatious Campell CS/MK/1423/09/23, 
Nahason Ombaso CS/MK/1727/09/23, 
Malton Naini CS/M/0377/01/24

## License
Educational project — AI Mini Group Project.
