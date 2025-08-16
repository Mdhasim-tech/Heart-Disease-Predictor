"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    age: '',
    sex: '',
    cp: '',
    trestbps: '',
    chol: '',
    fbs: '',
    restecg: '',
    thalach: '',
    exang: '',
    oldpeak: '',
    slope: '',
    ca: '',
    thal: ''
  });
  const [predictionResult, setPredictionResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Prediction request failed")
      }

      const data = await response.json()
      console.log("Prediction result:", data)

      setPredictionResult(data);

    } catch (error) {
      console.error("Error submitting form:", error)
    }
  };

  return (
    <div className="container">


      <div className="form">
        <h1 className="form-title">Heart Disease Prediction</h1>
        <p className="form-subtitle">Enter your health details to get a prediction</p>
        <div>
          <span>Age</span>
          <input type="text" name="age" value={formData.age} onChange={handleChange} />
        </div>
        <div>
          <span>Gender</span>
          <select name="sex" value={formData.sex} onChange={handleChange}>
            <option value="">Select</option>
            <option value="0">Male</option>
            <option value="1">Female</option>
          </select>
        </div>
        <div>
          <span>Chest Pain level (CP)</span>
          <input type="text" name="cp" value={formData.cp} onChange={handleChange} />
        </div>
        <div>
          <span>Resting Blood Pressure (trestbps)</span>
          <input type="text" name="trestbps" value={formData.trestbps} onChange={handleChange} />
        </div>
        <div>
          <span>Serum Cholesterol (chol)</span>
          <input type="text" name="chol" value={formData.chol} onChange={handleChange} />
        </div>
        <div>
          <span>Fasting Blood Sugar 120 mg/dl (fbs)</span>
          <select name="fbs" value={formData.fbs} onChange={handleChange}>
            <option value="">Select</option>
            <option value="1">True</option>
            <option value="0">False</option>
          </select>
        </div>
        <div>
          <span>Resting ECG (restecg)</span>
          <input type="text" name="restecg" value={formData.restecg} onChange={handleChange} />
        </div>
        <div>
          <span>Maximum Heart Rate (thalach)</span>
          <input type="text" name="thalach" value={formData.thalach} onChange={handleChange} />
        </div>
        <div>
          <span>Exercise Induced Angina (exang)</span>
          <select name="exang" value={formData.exang} onChange={handleChange}>
            <option value="">Select</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
        </div>
        <div>
          <span>ST Depression (oldpeak)</span>
          <input type="text" name="oldpeak" value={formData.oldpeak} onChange={handleChange} />
        </div>
        <div>
          <span>Slope of Peak Exercise ST Segment (slope)</span>
          <input type="text" name="slope" value={formData.slope} onChange={handleChange} />
        </div>
        <div>
          <span>Number of Major Vessels Colored by Fluoroscopy (ca)</span>
          <input type="text" name="ca" value={formData.ca} onChange={handleChange} />
        </div>
        <div>
          <span>Thalassemia (thal)</span>
          <input type="text" name="thal" value={formData.thal} onChange={handleChange} />
        </div>
        <button onClick={handleSubmit}>Submit</button>
      </div>
      {predictionResult && (
        <div className="prediction-result">
          <h3>Prediction Result</h3>
          <p>
            {predictionResult === 1
              ? "⚠️ High Risk of Heart Disease"
              : predictionResult === 0
                ? "✅ Low Risk of Heart Disease"
                : predictionResult}
          </p>
        </div>
      )}
    </div>
  );
}
