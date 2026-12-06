import numpy as np
from sklearn.linear_model import LinearRegression
import joblib
import json

# Train dummy model (you can replace with real dataset later)
X = np.array([
    [50, 800, 25],    # soil_quality, rainfall, temperature
    [60, 900, 28],
    [40, 700, 22],
    [70, 950, 30],
    [55, 850, 26]
])

y = np.array([18, 22, 14, 25, 20])  # crop yield in quintals

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, "yield_model.pkl")
print("Model saved!")
