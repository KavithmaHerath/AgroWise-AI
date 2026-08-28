import {
  useState,
} from "react";

import axios from "axios";

import {
  useAuth,
} from "../context/AuthContext";


const API_URL =
  "http://127.0.0.1:8000";


function Profile() {

  const {
    token,
    user,
  } = useAuth();


  const [
    editingName,
    setEditingName,
  ] = useState(false);


  const [
    name,
    setName,
  ] = useState(
    user?.name || ""
  );


  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");


  const [
    newPassword,
    setNewPassword,
  ] = useState("");


  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");


  const [
    loadingName,
    setLoadingName,
  ] = useState(false);


  const [
    loadingPassword,
    setLoadingPassword,
  ] = useState(false);


  const [
    successMessage,
    setSuccessMessage,
  ] = useState("");


  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");


  const clearMessages = () => {

    setSuccessMessage("");

    setErrorMessage("");

  };


  /* =========================================
     UPDATE NAME
  ========================================= */

  const handleNameUpdate =
    async (event) => {

      event.preventDefault();

      clearMessages();


      if (
        name.trim().length < 2
      ) {

        setErrorMessage(
          "Name must contain at least 2 characters."
        );

        return;
      }


      setLoadingName(true);


      try {

        await axios.put(

          `${API_URL}/me`,

          {
            name: name.trim(),
          },

          {

            headers: {

              Authorization:
                `Bearer ${token}`,

            },

          }
        );


        setSuccessMessage(
          "Your name was updated successfully."
        );


        setEditingName(false);


        window.location.reload();


      } catch (error) {

        console.error(
          "Name update error:",
          error
        );


        setErrorMessage(

          error.response
            ?.data
            ?.detail ||

          "Unable to update your name."
        );

      } finally {

        setLoadingName(false);

      }

    };


  /* =========================================
     CHANGE PASSWORD
  ========================================= */

  const handlePasswordChange =
    async (event) => {

      event.preventDefault();

      clearMessages();


      if (
        newPassword.length < 6
      ) {

        setErrorMessage(
          "New password must contain at least 6 characters."
        );

        return;

      }


      if (
        newPassword !==
        confirmPassword
      ) {

        setErrorMessage(
          "New passwords do not match."
        );

        return;

      }


      setLoadingPassword(true);


      try {

        await axios.put(

          `${API_URL}/me/password`,

          {

            current_password:
              currentPassword,

            new_password:
              newPassword,

          },

          {

            headers: {

              Authorization:
                `Bearer ${token}`,

            },

          }
        );


        setSuccessMessage(
          "Your password was changed successfully."
        );


        setCurrentPassword("");

        setNewPassword("");

        setConfirmPassword("");


      } catch (error) {

        console.error(
          "Password change error:",
          error
        );


        setErrorMessage(

          error.response
            ?.data
            ?.detail ||

          "Unable to change your password."
        );

      } finally {

        setLoadingPassword(false);

      }

    };


  const accountCreatedDate =
    user?.created_at
      ? new Date(
          user.created_at
        ).toLocaleDateString(
          undefined,
          {
            year: "numeric",
            month: "long",
            day: "numeric",
          }
        )
      : "Not available";


  return (

    <main className="page-container">


      {/* =========================================
          PAGE HEADER
      ========================================= */}

      <section className="page-header">

        <div className="section-icon">
          👤
        </div>

        <h1>
          My Profile
        </h1>

        <p>
          View and manage your AgroWise AI account information.
        </p>

      </section>


      {/* =========================================
          SUCCESS MESSAGE
      ========================================= */}

      {successMessage && (

        <div className="profile-success">

          <span>
            ✓
          </span>

          {successMessage}

        </div>

      )}


      {/* =========================================
          ERROR MESSAGE
      ========================================= */}

      {errorMessage && (

        <div className="profile-error">

          <span>
            ⚠️
          </span>

          {errorMessage}

        </div>

      )}


      <div className="profile-layout">


        {/* =========================================
            PROFILE SUMMARY
        ========================================= */}

        <section className="profile-summary-card">

          <div className="profile-large-avatar">
            👤
          </div>

          <h2>
            {user?.name || "User"}
          </h2>

          <p>
            {user?.email}
          </p>

          <div className="profile-status">

            <span className="status-dot" />

            Active Account

          </div>

        </section>


        {/* =========================================
            PROFILE CONTENT
        ========================================= */}

        <div className="profile-content">


          {/* =========================================
              USER INFORMATION
          ========================================= */}

          <section className="profile-card">

            <div className="profile-card-header">

              <div>

                <h2>
                  User Information
                </h2>

                <p>
                  Your personal account details.
                </p>

              </div>

              <span className="profile-card-icon">
                👤
              </span>

            </div>


            {!editingName ? (

              <div className="profile-information">


                <div className="profile-information-row">

                  <div>

                    <span>
                      Full Name
                    </span>

                    <strong>
                      {user?.name}
                    </strong>

                  </div>

                  <button
                    type="button"
                    className="profile-edit-button"
                    onClick={() => {

                      clearMessages();

                      setName(
                        user?.name || ""
                      );

                      setEditingName(true);

                    }}
                  >
                    ✏️ Edit Name
                  </button>

                </div>


                <div className="profile-information-row">

                  <div>

                    <span>
                      Email Address
                    </span>

                    <strong>
                      {user?.email}
                    </strong>

                  </div>

                </div>


              </div>

            ) : (

              <form
                className="profile-form"
                onSubmit={
                  handleNameUpdate
                }
              >

                <div className="form-group">

                  <label htmlFor="name">

                    👤 Full Name

                  </label>

                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(event) =>
                      setName(
                        event.target.value
                      )
                    }
                    required
                  />

                </div>


                <div className="profile-form-actions">

                  <button
                    type="button"
                    className="profile-cancel-button"
                    onClick={() => {

                      setEditingName(false);

                      setName(
                        user?.name || ""
                      );

                    }}
                  >
                    Cancel
                  </button>


                  <button
                    type="submit"
                    className="profile-save-button"
                    disabled={
                      loadingName
                    }
                  >

                    {loadingName
                      ? "Saving..."
                      : "Save Changes"}

                  </button>

                </div>

              </form>

            )}

          </section>


          {/* =========================================
              ACCOUNT INFORMATION
          ========================================= */}

          <section className="profile-card">

            <div className="profile-card-header">

              <div>

                <h2>
                  Account Information
                </h2>

                <p>
                  Information about your AgroWise AI account.
                </p>

              </div>

              <span className="profile-card-icon">
                📋
              </span>

            </div>


            <div className="account-information">


              <div className="account-info-item">

                <span className="account-info-icon">
                  📅
                </span>

                <div>

                  <span>
                    Account Created
                  </span>

                  <strong>
                    {accountCreatedDate}
                  </strong>

                </div>

              </div>


              <div className="account-info-item">

                <span className="account-info-icon">
                  🟢
                </span>

                <div>

                  <span>
                    Account Status
                  </span>

                  <strong className="account-active">
                    Active
                  </strong>

                </div>

              </div>


            </div>

          </section>


          {/* =========================================
              CHANGE PASSWORD
          ========================================= */}

          <section className="profile-card">

            <div className="profile-card-header">

              <div>

                <h2>
                  Security
                </h2>

                <p>
                  Change your account password.
                </p>

              </div>

              <span className="profile-card-icon">
                🔐
              </span>

            </div>


            <form
              className="profile-form"
              onSubmit={
                handlePasswordChange
              }
            >


              <div className="form-group">

                <label htmlFor="currentPassword">

                  🔒 Current Password

                </label>

                <input
                  type="password"
                  id="currentPassword"
                  value={currentPassword}
                  onChange={(event) =>
                    setCurrentPassword(
                      event.target.value
                    )
                  }
                  placeholder="Enter your current password"
                  required
                />

              </div>


              <div className="form-group">

                <label htmlFor="newPassword">

                  🔐 New Password

                </label>

                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(event) =>
                    setNewPassword(
                      event.target.value
                    )
                  }
                  placeholder="Enter your new password"
                  required
                />

              </div>


              <div className="form-group">

                <label htmlFor="confirmPassword">

                  ✓ Confirm New Password

                </label>

                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(
                      event.target.value
                    )
                  }
                  placeholder="Confirm your new password"
                  required
                />

              </div>


              <button
                type="submit"
                className="profile-save-button"
                disabled={
                  loadingPassword
                }
              >

                {loadingPassword
                  ? "Updating Password..."
                  : "Change Password"}

              </button>


            </form>

          </section>


        </div>

      </div>

    </main>
  );
}


export default Profile;