"""
05_modeling.py -- Machine Learning Models for Rent Prediction
"""
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import os
import warnings
warnings.filterwarnings('ignore')

# Create directories
os.makedirs("models", exist_ok=True)
os.makedirs("plots", exist_ok=True)

# Set plot style
plt.style.use('seaborn-v0_8-darkgrid')

# Load feature-engineered data (using relative path)
df = pd.read_csv("data/house_rent_features.csv")

print("=" * 60)
print("HOUSE RENT PREDICTION - MODELING")
print("=" * 60)

print(f"\n📊 Dataset Shape: {df.shape}")
print(f"📋 Number of features: {df.shape[1] - 1}")

# Split features and target
X = df.drop('Rent', axis=1)
y = df['Rent']

print(f"\n🎯 Target Variable: Rent")
print(f"   Mean: ${y.mean():.2f}")
print(f"   Std: ${y.std():.2f}")
print(f"   Min: ${y.min():.2f}")
print(f"   Max: ${y.max():.2f}")

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print(f"\n📊 Train set: {len(X_train)} samples ({len(X_train)/len(df)*100:.1f}%)")
print(f"📊 Test set: {len(X_test)} samples ({len(X_test)/len(df)*100:.1f}%)")

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Models to evaluate
models = {
    'Linear Regression': LinearRegression(),
    'Ridge Regression': Ridge(alpha=1.0),
    'Lasso Regression': Lasso(alpha=1.0),
    'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1),
    'Gradient Boosting': GradientBoostingRegressor(n_estimators=100, random_state=42)
}

print("\n" + "=" * 60)
print("MODEL EVALUATION")
print("=" * 60)

results = []
for name, model in models.items():
    print(f"\n🔧 Training {name}...")
    
    # Train model
    if name in ['Linear Regression', 'Ridge Regression', 'Lasso Regression']:
        model.fit(X_train_scaled, y_train)
        y_pred = model.predict(X_test_scaled)
    else:
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
    
    # Calculate metrics
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    # Cross-validation
    if name in ['Linear Regression', 'Ridge Regression', 'Lasso Regression']:
        cv_scores = cross_val_score(model, X_train_scaled, y_train, cv=5, scoring='r2')
    else:
        cv_scores = cross_val_score(model, X_train, y_train, cv=5, scoring='r2')
    
    results.append({
        'Model': name,
        'MAE': mae,
        'RMSE': rmse,
        'R²': r2,
        'CV_R²': cv_scores.mean(),
        'CV_R²_Std': cv_scores.std()
    })
    
    print(f"  MAE: ${mae:.2f}")
    print(f"  RMSE: ${rmse:.2f}")
    print(f"  R²: {r2:.4f}")
    print(f"  CV R²: {cv_scores.mean():.4f} (±{cv_scores.std():.4f})")

# Create results DataFrame
results_df = pd.DataFrame(results)
results_df = results_df.sort_values('R²', ascending=False)

print("\n" + "=" * 60)
print("MODEL COMPARISON SUMMARY")
print("=" * 60)
print(results_df.to_string(index=False))

# Save results to CSV
results_df.to_csv("models/model_results.csv", index=False)
print(f"\n✅ Model results saved to: models/model_results.csv")

# Feature importance for Random Forest
print("\n" + "=" * 60)
print("FEATURE IMPORTANCE (Random Forest)")
print("=" * 60)

rf_model = models['Random Forest']
feature_importance = pd.DataFrame({
    'Feature': X.columns,
    'Importance': rf_model.feature_importances_
}).sort_values('Importance', ascending=False)

print("\nTop 10 Most Important Features:")
print(feature_importance.head(10))

# Plot feature importance
plt.figure(figsize=(12, 8))
top_features = feature_importance.head(10)
plt.barh(top_features['Feature'], top_features['Importance'])
plt.xlabel('Importance')
plt.title('Top 10 Feature Importances - Random Forest')
plt.gca().invert_yaxis()
plt.tight_layout()
plt.savefig('plots/feature_importance.png', dpi=150, bbox_inches='tight')
plt.close()
print(f"\n✅ Feature importance plot saved to: plots/feature_importance.png")

# Model diagnostics for best model
best_model_name = results_df.iloc[0]['Model']
print(f"\n" + "=" * 60)
print(f"DIAGNOSTIC PLOTS: {best_model_name}")
print("=" * 60)

# Get predictions from best model
best_model = models[best_model_name]
if best_model_name in ['Linear Regression', 'Ridge Regression', 'Lasso Regression']:
    y_pred_best = best_model.predict(X_test_scaled)
else:
    y_pred_best = best_model.predict(X_test)

residuals = y_test - y_pred_best

# Create diagnostic plots
plt.figure(figsize=(15, 5))

plt.subplot(1, 3, 1)
plt.scatter(y_pred_best, residuals, alpha=0.5)
plt.axhline(y=0, color='r', linestyle='--')
plt.xlabel('Predicted Rent')
plt.ylabel('Residuals')
plt.title('Residual Plot')

plt.subplot(1, 3, 2)
plt.hist(residuals, bins=30, edgecolor='black', alpha=0.7)
plt.xlabel('Residuals')
plt.ylabel('Frequency')
plt.title('Residual Distribution')

plt.subplot(1, 3, 3)
plt.scatter(y_test, y_pred_best, alpha=0.5)
plt.plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 'r--', linewidth=2)
plt.xlabel('Actual Rent')
plt.ylabel('Predicted Rent')
plt.title('Actual vs Predicted')

plt.tight_layout()
plt.savefig('plots/model_diagnostics.png', dpi=150, bbox_inches='tight')
plt.close()
print("✅ Model diagnostic plots saved to: plots/model_diagnostics.png")

# Save predictions
predictions_df = pd.DataFrame({
    'Actual': y_test.values,
    'Predicted': y_pred_best,
    'Residual': residuals
})
predictions_df.to_csv('models/predictions.csv', index=False)
print("✅ Predictions saved to: models/predictions.csv")

print("\n" + "=" * 60)
print("✅ MODELING COMPLETE!")
print(f"📁 Results saved to: models/ directory")
print(f"📁 Plots saved to: plots/ directory")
print("=" * 60)

# Final summary
print("\n" + "=" * 60)
print("FINAL SUMMARY")
print("=" * 60)
print(f"Best Model: {best_model_name}")
print(f"Test R² Score: {results_df.iloc[0]['R²']:.4f}")
print(f"Test MAE: ${results_df.iloc[0]['MAE']:.2f}")
print(f"Test RMSE: ${results_df.iloc[0]['RMSE']:.2f}")
print("=" * 60)