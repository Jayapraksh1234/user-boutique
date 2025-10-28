
import os
from ml.ml_service import generate_synthetic_data, train_models, predict_from_dict

def test_generate_and_train():
    df = generate_synthetic_data(n=200)
    metrics = train_models(df=df, save=False)
    assert 'LinearRegression' in metrics

def test_predict_schema(tmp_path):
    metrics = train_models(save=True)
    sample = {'height':170,'weight':70,'chest':95,'waist':80,'hip':98}
    preds = predict_from_dict(sample)
    assert isinstance(preds, dict)
    assert any(k.startswith('LinearRegression') for k in preds.keys())
