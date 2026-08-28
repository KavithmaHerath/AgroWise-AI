import {
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import {
  useAuth,
} from "../context/AuthContext";


const API_URL =
  "http://127.0.0.1:8000";


function Register() {

  const navigate =
    useNavigate();


  const {
    login,
  } = useAuth();


  const [
    formData,
    setFormData,
  ] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });


  const [
    loading,
    setLoading,
  ] = useState(false);


  const [
    error,
    setError,
  ] = useState("");


  const [
    showPassword,
    setShowPassword,
  ] = useState(false);


  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);


  const handleChange = (
    event
  ) => {

    const {
      name,
      value,
    } = event.target;


    setFormData({
      ...formData,
      [name]: value,
    });


    if (error) {
      setError("");
    }
  };


  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    setError("");


    if (
      formData.password !==
      formData.confirmPassword
    ) {

      setError(
        "Passwords do not match. Please try again."
      );

      return;
    }


    if (
      formData.password.length < 6
    ) {

      setError(
        "Password must contain at least 6 characters."
      );

      return;
    }


    setLoading(true);


    try {

      const response =
        await axios.post(
          `${API_URL}/register`,
          {

            name:
              formData.name.trim(),

            email:
              formData.email.trim(),

            password:
              formData.password,

          }
        );


      login(
        response.data.access_token
      );


      navigate(
        "/dashboard"
      );


    } catch (error) {

      console.error(
        "Registration error:",
        error
      );


      setError(
        error.response?.data?.detail ||
        "Unable to create your account."
      );


    } finally {

      setLoading(false);

    }
  };


  return (

    <main className="auth-page-modern">

      <div className="auth-layout">


        {/* LEFT SIDE */}

        <section className="auth-welcome-panel register-welcome-panel">

          <div className="auth-brand">

            <div className="auth-brand-icon">
              🤖
            </div>

            <span>
              AgroWise AI
            </span>

          </div>


          <div className="auth-welcome-content">

            <div className="auth-small-badge">
              🌱 JOIN SMART AGRICULTURE
            </div>


            <h1>
              Start your smart farming journey.
            </h1>


            <p>
              Create your AgroWise AI account and get access
              to intelligent crop recommendations, insights,
              and personalized agricultural tools.
            </p>


            <div className="auth-feature-list">

              <div className="auth-feature-item">

                <span>
                  🌾
                </span>

                <div>

                  <strong>
                    Personalized Recommendations
                  </strong>

                  <p>
                    Get crop suggestions based on agricultural data.
                  </p>

                </div>

              </div>


              <div className="auth-feature-item">

                <span>
                  📈
                </span>

                <div>

                  <strong>
                    Track Your Insights
                  </strong>

                  <p>
                    Access your recommendations anytime.
                  </p>

                </div>

              </div>


              <div className="auth-feature-item">

                <span>
                  🧑‍🌾
                </span>

                <div>

                  <strong>
                    Grow with Confidence
                  </strong>

                  <p>
                    Use AI-supported insights for smarter decisions.
                  </p>

                </div>

              </div>

            </div>

          </div>


          <div className="auth-welcome-decoration decoration-leaf-one">
            🌱
          </div>

          <div className="auth-welcome-decoration decoration-leaf-two">
            🌾
          </div>

        </section>



        {/* RIGHT SIDE */}

        <section className="auth-form-panel">

          <div className="auth-form-wrapper">


            <Link
              to="/"
              className="auth-back-link"
            >
              ← Back to Home
            </Link>


            <div className="auth-mobile-brand">

              <div className="auth-mobile-logo">
                🌿
              </div>

              <span>
                AgroWise AI
              </span>

            </div>


            <div className="auth-form-header">

              <div className="auth-form-icon">
                🤖
              </div>

              <h2>
                Create Your Account
              </h2>

              <p>
                Join AgroWise AI and start exploring smarter agricultural insights.
              </p>

            </div>


            {error && (

              <div className="auth-error-modern">

                <span>
                  ⚠️
                </span>

                <p>
                  {error}
                </p>

              </div>

            )}


            <form
              onSubmit={handleSubmit}
              className="modern-auth-form"
            >


              {/* NAME */}

              <div className="modern-input-group">

                <label htmlFor="name">
                  Full Name
                </label>


                <div className="modern-input-wrapper">

                  <span className="modern-input-icon">
                    👤
                  </span>


                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    autoComplete="name"
                  />

                </div>

              </div>



              {/* EMAIL */}

              <div className="modern-input-group">

                <label htmlFor="email">
                  Email Address
                </label>


                <div className="modern-input-wrapper">

                  <span className="modern-input-icon">
                    ✉️
                  </span>


                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    autoComplete="email"
                  />

                </div>

              </div>



              {/* PASSWORD */}

              <div className="modern-input-group">

                <label htmlFor="password">
                  Password
                </label>


                <div className="modern-input-wrapper">

                  <span className="modern-input-icon">
                    🔒
                  </span>


                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    autoComplete="new-password"
                  />


                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    aria-label="Show or hide password"
                  >
                    {
                      showPassword
                        ? "🙈"
                        : "👁️"
                    }
                  </button>

                </div>


                <small className="password-hint">
                  Use at least 6 characters.
                </small>

              </div>



              {/* CONFIRM PASSWORD */}

              <div className="modern-input-group">

                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>


                <div className="modern-input-wrapper">

                  <span className="modern-input-icon">
                    🔐
                  </span>


                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    id="confirmPassword"
                    name="confirmPassword"
                    value={
                      formData.confirmPassword
                    }
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    autoComplete="new-password"
                  />


                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    aria-label="Show or hide confirm password"
                  >
                    {
                      showConfirmPassword
                        ? "🙈"
                        : "👁️"
                    }
                  </button>

                </div>

              </div>



              <button
                type="submit"
                className="modern-auth-submit"
                disabled={loading}
              >

                {loading ? (

                  <>

                    <span className="spinner" />

                    Creating Account...

                  </>

                ) : (

                  <>

                    Create My Account

                    <span>
                      →
                    </span>

                  </>

                )}

              </button>


            </form>


            <div className="auth-divider">

              <span>
                Already have an account?
              </span>

            </div>


            <Link
              to="/login"
              className="auth-secondary-button"
            >
              <span>
                👋
              </span>

              Login to Your Account

            </Link>


            <p className="auth-security-note">

              🔒 Your personal recommendations are securely connected to your account.

            </p>


          </div>

        </section>

      </div>

    </main>
  );
}


export default Register;