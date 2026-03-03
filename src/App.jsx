import { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    id: "",
    age: "",
    gender: "Male",
    bmi: "",
    daily_steps: "",
    sleep_hours: "",
    water_intake_l: "",
    calories_consumed: "",
    smoker: 0,
    alcohol: 0,
    resting_hr: "",
    systolic_bp: "",
    diastolic_bp: "",
    cholesterol: "",
    family_history: 0
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await axios.post("http://127.0.0.1:8000/predict", {
        ...formData,
        id: Number(formData.id),
        age: Number(formData.age),
        bmi: Number(formData.bmi),
        daily_steps: Number(formData.daily_steps),
        sleep_hours: Number(formData.sleep_hours),
        water_intake_l: Number(formData.water_intake_l),
        calories_consumed: Number(formData.calories_consumed),
        smoker: Number(formData.smoker),
        alcohol: Number(formData.alcohol),
        resting_hr: Number(formData.resting_hr),
        systolic_bp: Number(formData.systolic_bp),
        diastolic_bp: Number(formData.diastolic_bp),
        cholesterol: Number(formData.cholesterol),
        family_history: Number(formData.family_history)
      });

      setResult(res.data);
    } catch (error) {
      alert("Prediction failed. Check backend.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Health Disease Risk Prediction
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {Object.keys(formData).map((key) => (
            <div key={key} className="flex flex-col">
              <label className="text-sm text-gray-600 mb-1 capitalize">
                {key.replace(/_/g, " ")}
              </label>

              {key === "gender" ? (
                <select
                  name="gender"
                  onChange={handleChange}
                  className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              ) : (
                <input
                  type="number"
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  required
                  className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
                />
              )}
            </div>
          ))}

          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
          >
            {loading ? "Predicting..." : "Predict Risk"}
          </button>
        </form>

        {result && (
          <div
            className={`mt-6 p-6 rounded-xl text-center shadow-lg transition-all duration-500 ${
              result.predicted_disease_risk === 1
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            <h2 className="text-2xl font-bold mb-2">
              {result.predicted_disease_risk === 1
                ? "High Risk 🔴"
                : "Low Risk 🟢"}
            </h2>
            <p className="text-lg">
              Confidence: {result.confidence}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;