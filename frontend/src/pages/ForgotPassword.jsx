import {
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import axios from "axios";


const API_URL =
  "http://127.0.0.1:8000";


function ForgotPassword() {

  const navigate =
    useNavigate();


  const [
    formData,
    setFormData,
  ] = useState({
    email: "",
    newPassword: "",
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
    success,
    setSuccess,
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


    setError("");

  };


  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    setError("");

    setSuccess("");


    if (
      formData.newPassword !==
      formData.confirmPassword
    ) {

      setError(
        "Passwords do not match."
      );

      return;
    }


    setLoading(true);


    try {

      const response =
        await axios.put(
          `${API_URL}/forgot-password`,
          {
            email:
              formData.email.trim(),

            new_password:
              formData.newPassword,
          }
        );


      setSuccess(
        response.data.message
      );


      setTimeout(
        () => {

          navigate(
            "/login"
          );

        },
        2000
      );


    } catch (error) {

      console.error(
        "Password reset error:",
        error
      );


      setError(
        error.response?.data?.detail ||
        "Unable to reset password. Please try again."
      );


    } finally {

      setLoading(false);

    }
  };


  return (

    <main className="auth-page-modern">

      <div className="auth-layout">


        {/* LEFT SIDE */}

        <section className="auth-welcome-panel">

          <div className="auth-brand">

            <div className="auth-brand-icon">
              🌿
            </div>

            <span>
              AgroWise AI
            </span>

          </div>


          <div className="auth-welcome-content">

            <div className="auth-small-badge">
              🔐 ACCOUNT SECURITY
            </div>


            <h1>
              Reset your password securely.
            </h1>


            <p>
              Enter your registered email address and
              choose a new password for your AgroWise AI account.
            </p>


            <div className="auth-feature-list">

              <div className="auth-feature-item">

                <span>
                  🔒
                </span>

                <div>

                  <strong>
                    Secure Password Update
                  </strong>

                  <p>
                    Your new password will be securely stored.
                  </p>

                </div>

              </div>


              <div className="auth-feature-item">

                <span>
                  🌱
                </span>

                <div>

                  <strong>
                    Continue Using AgroWise AI
                  </strong>

                  <p>
                    Access your recommendations after resetting.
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
              to="/login"
              className="auth-back-link"
            >
              ← Back to Login
            </Link>


            <div className="auth-form-header">

              <div className="auth-form-icon">
                🔐
              </div>

              <h2>
                Reset Password
              </h2>

              <p>
                Enter your account email and create a new password.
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


            {success && (

              <div className="auth-success-modern">

                <span>
                  ✅
                </span>

                <p>
                  {success}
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
                  Registered Email Address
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
                    placeholder="Enter your registered email"
                    required
                    autoComplete="email"
                  />

                </div>

              </div>



              {/* NEW PASSWORD */}

              <div className="modern-input-group">

                <label htmlFor="newPassword">
                  New Password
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
                    id="newPassword"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    required
                    minLength="6"
                    autoComplete="new-password"
                  />

                </div>

              </div>



              {/* CONFIRM PASSWORD */}

              <div className="modern-input-group">

                <label htmlFor="confirmPassword">
                  Confirm New Password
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
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your new password"
                    required
                    minLength="6"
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
                    aria-label="Show or hide passwords"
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
                disabled={
                  loading ||
                  Boolean(success)
                }
              >

                {loading ? (

                  <>

                    <span className="spinner" />

                    Resetting Password...

                  </>

                ) : (

                  <>

                    Reset Password

                    <span>
                      →
                    </span>

                  </>

                )}

              </button>


            </form>


            <div className="auth-divider">

              <span>
                Remember your password?
              </span>

            </div>


            <Link
              to="/login"
              className="auth-secondary-button"
            >
              <span>
                🔐
              </span>

              Back to Login

            </Link>


          </div>

        </section>

      </div>

    </main>
  );
}


export default ForgotPassword;