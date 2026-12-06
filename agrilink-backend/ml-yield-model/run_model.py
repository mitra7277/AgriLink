import joblib
import sys
import json
import numpy as np

model = joblib.load("yield_model.pkl")

soil = float(sys.argv[1])
rainfall = float(sys.argv[2])
temperature = float(sys.argv[3])

X = np.array([[soil, rainfall, temperature]])

prediction = model.predict(X)[0]

print(json.dumps({"yield": round(float(prediction), 2)}))
