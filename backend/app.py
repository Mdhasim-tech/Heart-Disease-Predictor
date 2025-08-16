from flask import Flask
from flask_cors import CORS
import pandas as pd
import pickle
from flask import request,jsonify

app = Flask(__name__)
CORS(app)

@app.route("/", methods=["GET"])
def home():
    return "Heart disease Prediction API is up and running..."

# Load model correctly
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

print(model.feature_names_in_)

@app.route("/predict", methods=["GET", "POST"])
def predict():
    data=request.get_json()

    # # Example input values
    # ls = data['features']

    # # Convert to DataFrame (1 row, 13 features)
    # input_df = pd.DataFrame([ls], columns=model.feature_names_in_)

    input_df=pd.DataFrame([data]).astype(float)
    # Predict
    pred = model.predict(input_df)

    # Return result as string
    return str(pred[0])

if __name__ == "__main__":
    app.run(debug=True)
