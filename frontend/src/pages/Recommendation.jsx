import {
  useState,
} from "react";

import axios from "axios";

import {
  useAuth,
} from "../context/AuthContext";

const API_URL =
  "http://127.0.0.1:8000";

const initialFormData = {
  N: "",
  P: "",
  K: "",
  temperature: "",
  humidity: "",
  ph: "",
  rainfall: "",
};

function Recommendation() {
  const { token, isAuthenticated } =
    useAuth();

  const [formData, setFormData] =
    useState(initialFormData);

  const [recommendation, setRecommendation] =
    useState("");

  const [confidence, setConfidence] =
    useState(null);

  const [topPredictions, setTopPredictions] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    setLoading(true);

    setRecommendation("");

    setConfidence(null);

    setTopPredictions([]);

    setError("");

    try {
      const headers = {};

      if (
        isAuthenticated &&
        token
      ) {
        headers.Authorization =
          `Bearer ${token}`;
      }

      const response =
        await axios.post(
          `${API_URL}/recommend`,
          {
            N:
              Number(formData.N),

            P:
              Number(formData.P),

            K:
              Number(formData.K),

            temperature:
              Number(
                formData.temperature
              ),

            humidity:
              Number(
                formData.humidity
              ),

            ph:
              Number(
                formData.ph
              ),

            rainfall:
              Number(
                formData.rainfall
              ),
          },
          {
            headers,
          }
        );

      setRecommendation(
        response.data.recommended_crop
      );

      setConfidence(
        response.data.confidence
      );

      setTopPredictions(
        response.data.top_predictions ||
        []
      );

    } catch (error) {
      console.error(
        "Recommendation error:",
        error
      );

      setError(
        error.response?.data?.detail ||
        "Unable to get a recommendation. Please make sure the AgroWise AI backend is running."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(
      initialFormData
    );

    setRecommendation("");

    setConfidence(null);

    setTopPredictions([]);

    setError("");
  };

  return (
    <main className="page-container">

      <section className="page-header">

        <div className="section-icon">
          🌾
        </div>

        <h1>
          Crop Recommendation
        </h1>

        <p>
          Enter your soil nutrients and
          environmental conditions to
          receive an AI-powered crop
          recommendation.
        </p>

        {!isAuthenticated && (
          <div className="guest-notice">
            👋 You are using AgroWise AI as
            a guest. Create an account to
            keep a personal recommendation
            history.
          </div>
        )}

      </section>

      <section className="card recommendation-card">

        <form onSubmit={handleSubmit}>

          <div className="form-section-header">

            <div>

              <h3>
                🧪 Soil Nutrients
              </h3>

              <p>
                Enter the primary nutrients
                available in your soil.
              </p>

            </div>

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label htmlFor="N">
                <span className="input-icon">
                  N
                </span>

                Nitrogen
              </label>

              <input
                type="number"
                id="N"
                name="N"
                value={formData.N}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 90"
              />

            </div>

            <div className="form-group">

              <label htmlFor="P">
                <span className="input-icon phosphorus">
                  P
                </span>

                Phosphorus
              </label>

              <input
                type="number"
                id="P"
                name="P"
                value={formData.P}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 42"
              />

            </div>

            <div className="form-group">

              <label htmlFor="K">
                <span className="input-icon potassium">
                  K
                </span>

                Potassium
              </label>

              <input
                type="number"
                id="K"
                name="K"
                value={formData.K}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 43"
              />

            </div>

          </div>

          <div className="form-section-header environment-header">

            <div>

              <h3>
                🌦 Environmental Conditions
              </h3>

              <p>
                Provide the current
                environmental measurements.
              </p>

            </div>

          </div>

          <div className="form-grid environment-grid">

            <div className="form-group">

              <label htmlFor="temperature">
                🌡 Temperature (°C)
              </label>

              <input
                type="number"
                id="temperature"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 20.87"
              />

            </div>

            <div className="form-group">

              <label htmlFor="humidity">
                💧 Humidity (%)
              </label>

              <input
                type="number"
                id="humidity"
                name="humidity"
                value={formData.humidity}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 82"
              />

            </div>

            <div className="form-group">

              <label htmlFor="ph">
                ⚗️ Soil pH
              </label>

              <input
                type="number"
                id="ph"
                name="ph"
                value={formData.ph}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 6.5"
              />

            </div>

            <div className="form-group">

              <label htmlFor="rainfall">
                🌧 Rainfall (mm)
              </label>

              <input
                type="number"
                id="rainfall"
                name="rainfall"
                value={formData.rainfall}
                onChange={handleChange}
                step="any"
                required
                placeholder="e.g. 202"
              />

            </div>

          </div>

          <div className="button-group">

            <button
              type="submit"
              className="recommend-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="spinner" />
                  Analyzing Conditions...
                </>
              ) : (
                <>
                  ✨ Get AI Recommendation
                </>
              )}

            </button>

            <button
              type="button"
              className="reset-button"
              onClick={handleReset}
              disabled={loading}
            >
              ↻ Reset
            </button>

          </div>

        </form>

        {recommendation && (

          <div className="result">

            <div className="result-top">

              <div className="result-icon">
                🌾
              </div>

              <div>

                <span className="result-label">
                  AI RECOMMENDATION
                </span>

                <h3>
                  Recommended Crop
                </h3>

              </div>

            </div>

            <div className="crop-name">
              {recommendation}
            </div>

            {confidence !== null && (
              <p>
                Model Confidence:{" "}
                <strong>
                  {confidence}%
                </strong>
              </p>
            )}

            <p className="result-description">
              Based on the soil nutrients
              and environmental conditions
              you provided, our machine
              learning model identified this
              as the most suitable crop.
            </p>

          </div>

        )}

        {error && (

          <div className="error">

            <div className="error-icon">
              ⚠️
            </div>

            <div>

              <h3>
                Connection Error
              </h3>

              <p>
                {error}
              </p>

            </div>

          </div>

        )}

      </section>

    </main>
  );
}

export default Recommendation;