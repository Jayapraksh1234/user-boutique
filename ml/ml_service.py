"""
ml_service.py - ML microservice and utilities for User Boutique project.

Contains:
- functions to generate synthetic data
- train models: LinearRegression, PolynomialRegression, DecisionTreeRegressor, SVR, RandomForestRegressor
- save/load models and metrics
- a minimal CLI entrypoint to train models
- rich comments explaining model choices and hyperparameters
"""

import os
import json
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.svm import SVR
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
import joblib

MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', 'models')
if not os.path.exists(MODEL_DIR):
    os.makedirs(MODEL_DIR, exist_ok=True)

def generate_synthetic_data(n=1000, random_state=42):
    """Generate synthetic body measurement dataset.
    Features: height (cm), weight (kg), chest (cm), waist (cm), hip (cm)
    Target: size_factor - a synthetic continuous target representing suggested size metric.
    The dataset is intentionally simple and interpretable to allow rapid iteration.
    """
    rng = np.random.RandomState(random_state)
    height = rng.normal(165, 10, n).clip(140, 200)
    weight = rng.normal(70, 15, n).clip(40, 130)
    chest = 0.53*height + 0.3*weight + rng.normal(0, 3, n)
    waist = 0.35*height + 0.2*weight + rng.normal(0, 3, n)
    hip = 0.5*height + 0.25*weight + rng.normal(0, 3, n)
    # Construct a size_factor combining features with some noise
    size_factor = 0.01*height + 0.02*weight + 0.005*chest - 0.003*waist + rng.normal(0, 0.5, n)
    df = pd.DataFrame({
        'height': height, 'weight': weight, 'chest': chest, 'waist': waist, 'hip': hip,
        'size_factor': size_factor
    })
    return df

def evaluate_regression(y_true, y_pred):
    return {
        'MAE': float(mean_absolute_error(y_true, y_pred)),
        'RMSE': float(mean_squared_error(y_true, y_pred) ** 0.5),
        'R2': float(r2_score(y_true, y_pred))
    }

def train_models(df=None, test_size=0.2, random_state=42, save=True):
    """Train multiple regression models and return metrics and saved paths.
    Models included:
    - LinearRegression (baseline, interpretable)
    - PolynomialRegression (degree 2, via PolynomialFeatures + LinearRegression)
    - DecisionTreeRegressor (non-linear, interpretable via feature importances)
    - RandomForestRegressor (ensemble, reduces overfitting)
    - SVR (robust to outliers, may need scaling)
    """
    if df is None:
        df = generate_synthetic_data(n=800, random_state=random_state)
    X = df[['height','weight','chest','waist','hip']]
    y = df['size_factor']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=test_size, random_state=random_state)

    results = {}

    # 1) Linear Regression - baseline
    lr = LinearRegression()
    lr.fit(X_train, y_train)
    y_pred = lr.predict(X_test)
    results['LinearRegression'] = evaluate_regression(y_test, y_pred)
    if save:
        joblib.dump(lr, os.path.join(MODEL_DIR, 'linear_regression.joblib'))

    # 2) Polynomial Regression degree=2 - capture pairwise interactions
    pr = Pipeline([('poly', PolynomialFeatures(degree=2, include_bias=False)), ('lr', LinearRegression())])
    pr.fit(X_train, y_train)
    y_pred = pr.predict(X_test)
    results['PolynomialRegression'] = evaluate_regression(y_test, y_pred)
    if save:
        joblib.dump(pr, os.path.join(MODEL_DIR, 'polynomial_regression.joblib'))

    # 3) Decision Tree Regressor - good for non-linear splits and explainability
    dtr = DecisionTreeRegressor(max_depth=8, random_state=random_state)
    dtr.fit(X_train, y_train)
    y_pred = dtr.predict(X_test)
    results['DecisionTreeRegressor'] = evaluate_regression(y_test, y_pred)
    if save:
        joblib.dump(dtr, os.path.join(MODEL_DIR, 'decision_tree.joblib'))

    # 4) Random Forest Regressor - ensemble of trees to reduce variance
    rfr = RandomForestRegressor(n_estimators=100, max_depth=10, random_state=random_state, n_jobs=-1)
    rfr.fit(X_train, y_train)
    y_pred = rfr.predict(X_test)
    results['RandomForestRegressor'] = evaluate_regression(y_test, y_pred)
    if save:
        joblib.dump(rfr, os.path.join(MODEL_DIR, 'random_forest.joblib'))

    # 5) Support Vector Regressor - with scaling in pipeline
    svr_pipeline = Pipeline([('scaler', StandardScaler()), ('svr', SVR(kernel='rbf', C=1.0, epsilon=0.1))])
    svr_pipeline.fit(X_train, y_train)
    y_pred = svr_pipeline.predict(X_test)
    results['SVR'] = evaluate_regression(y_test, y_pred)
    if save:
        joblib.dump(svr_pipeline, os.path.join(MODEL_DIR, 'svr.joblib'))

    # Save metrics JSON
    metrics_path = os.path.join(MODEL_DIR, 'metrics.json')
    with open(metrics_path, 'w') as fh:
        json.dump(results, fh, indent=2)
    return results

def load_model(name):
    path = os.path.join(MODEL_DIR, name)
    if not os.path.exists(path):
        raise FileNotFoundError(path)
    return joblib.load(path)

def predict_from_dict(measurements):
    """Given measurements dict with keys: height, weight, chest, waist, hip
    Returns predictions from available models.
    """
    required = ['height','weight','chest','waist','hip']
    if not all(k in measurements for k in required):
        raise ValueError('Missing required measurement keys: ' + ','.join(required))
    X = [[measurements['height'], measurements['weight'], measurements['chest'], measurements['waist'], measurements['hip']]]
    preds = {}
    # Attempt to load each model and predict
    model_map = {
        'LinearRegression': 'linear_regression.joblib',
        'PolynomialRegression': 'polynomial_regression.joblib',
        'DecisionTreeRegressor': 'decision_tree.joblib',
        'RandomForestRegressor': 'random_forest.joblib',
        'SVR': 'svr.joblib'
    }
    for label, fname in model_map.items():
        fpath = os.path.join(MODEL_DIR, fname)
        if os.path.exists(fpath):
            try:
                mdl = joblib.load(fpath)
                preds[label] = float(mdl.predict(X)[0])
            except Exception as e:
                preds[label + '_error'] = str(e)
        else:
            preds[label + '_error'] = 'model file not found'
    return preds

if __name__ == '__main__':
    # Quick CLI entry for training and printing metrics
    print('Training models (this may take a minute)...')
    res = train_models()
    print('Training finished. Metrics:')
    print(json.dumps(res, indent=2))
