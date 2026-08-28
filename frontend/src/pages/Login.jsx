import {
  useState,
  useEffect,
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


function Login() {

  const navigate =
    useNavigate();


  const {
    login,
    token,
    user,
    authLoading,
  } = useAuth();


  /* =========================================
     REDIRECT ALREADY LOGGED-IN USER
  ========================================= */

  useEffect(() => {

    if (
      !authLoading &&
      token &&
      user
    ) {

      navigate(
        "/dashboard",
        {
          replace: true,
        }
      );

    }

  }, [
    authLoading,
    token,
    user,
    navigate,
  ]);


  const [
    formData,
    setFormData,
  ] = useState({
    email: "",
    password: "",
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


    setLoading(true);

    setError("");


    try {

      const response =
        await axios.post(
          `${API_URL}/login`,
          {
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
        "Login error:",
        error
      );


      setError(
        error.response?.data?.detail ||
        "Unable to log in. Please check your email and password."
      );


    } finally {

      setLoading(false);

    }

  };


  /* =========================================
     WAIT FOR AUTHENTICATION CHECK
  ========================================= */

  if (authLoading) {

    return null;

  }


  return (

    <main className="auth-page-modern">

      <div className="auth-layout">


        {/* LEFT SIDE */}

        <section className="auth-welcome-panel">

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
              🌱 SMART AGRICULTURE PLATFORM
            </div>


            <h1>
              Smarter decisions for a better harvest.
            </h1>


            <p>
              Access intelligent crop recommendations,
              personalized agricultural insights, and your
              complete recommendation history.
            </p>


            <div className="auth-feature-list">

              <div className="auth-feature-item">

                <span>
                  🤖
                </span>

                <div>

                  <strong>
                    AI Crop Recommendations
                  </strong>

                  <p>
                    Get data-driven crop suggestions.
                  </p>

                </div>

              </div>


              <div className="auth-feature-item">

                <span>
                  📊
                </span>

                <div>

                  <strong>
                    Personal Dashboard
                  </strong>

                  <p>
                    Monitor your agricultural insights.
                  </p>

                </div>

              </div>


              <div className="auth-feature-item">

                <span>
                  📋
                </span>

                <div>

                  <strong>
                    Recommendation History
                  </strong>

                  <p>
                    Keep track of previous results.
                  </p>

                </div>

              </div>

            </div>

          </div>


          <div className="auth-welcome-decoration decoration-leaf-one">
            🌾
          </div>

          <div className="auth-welcome-decoration decoration-leaf-two">
            🍃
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
                👋
              </div>

              <h2>
                Welcome Back
              </h2>

              <p>
                Enter your details to continue to your account.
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

                <div className="password-label-row">

                  <label htmlFor="password">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="forgot-password-link"
                  >
                    Forgot Password?
                  </Link>

                </div>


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
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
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

              </div>


              <button
                type="submit"
                className="modern-auth-submit"
                disabled={loading}
              >

                {loading ? (

                  <>

                    <span className="spinner" />

                    Logging in...

                  </>

                ) : (

                  <>

                    Login to AgroWise AI

                    <span>
                      →
                    </span>

                  </>

                )}

              </button>


            </form>


            <div className="auth-divider">

              <span>
                New to AgroWise AI?
              </span>

            </div>


            <Link
              to="/register"
              className="auth-secondary-button"
            >

              <span>
                🤖
              </span>

              Create a New Account

            </Link>


            <p className="auth-security-note">

              🔒 Your account and recommendation data are securely connected to your profile.

            </p>


          </div>

        </section>

      </div>

    </main>
  );
}


export default Login;