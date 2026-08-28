import {

  Link,

  useLocation,

  useNavigate,

} from "react-router-dom";


import {
  useState,
} from "react";


import {
  useAuth,
} from "../context/AuthContext";


function Navbar() {


  const navigate =
    useNavigate();


  const location =
    useLocation();


  const {

    user,

    isAuthenticated,

    logout,

  } = useAuth();


  const [

    mobileMenuOpen,

    setMobileMenuOpen,

  ] = useState(false);


  const [

    resourcesOpen,

    setResourcesOpen,

  ] = useState(false);


  const [

    profileOpen,

    setProfileOpen,

  ] = useState(false);



  /* =========================================
     LOGOUT
  ========================================= */

  const handleLogout = () => {


    logout();


    setMobileMenuOpen(false);

    setResourcesOpen(false);

    setProfileOpen(false);


    navigate("/");

  };



  /* =========================================
     CLOSE MENUS
  ========================================= */

  const closeMenus = () => {


    setMobileMenuOpen(false);

    setResourcesOpen(false);

    setProfileOpen(false);

  };



  /* =========================================
     ACTIVE ROUTE
  ========================================= */

  const isActive = (path) => {


    return location.pathname === path

      ? "active"

      : "";

  };



  return (


    <nav className="navbar">


      <div className="nav-container">


        {/* ==========================================
            LOGO
        ========================================== */}

        <Link

          to="/"

          className="logo"

          onClick={closeMenus}

        >


          <span className="logo-icon">

            🤖

          </span>


          <span className="logo-text">

            AgroWise

            <span>AI</span>

          </span>


        </Link>



        {/* ==========================================
            MOBILE MENU BUTTON
        ========================================== */}

        <button

          className="mobile-menu-button"

          onClick={() =>

            setMobileMenuOpen(

              !mobileMenuOpen

            )

          }

          aria-label="Toggle navigation menu"

          aria-expanded={mobileMenuOpen}

        >


          {mobileMenuOpen

            ? "✕"

            : "☰"}


        </button>



        {/* ==========================================
            NAVIGATION
        ========================================== */}

        <div

          className={`nav-links ${

            mobileMenuOpen

              ? "nav-links-open"

              : ""

          }`}

        >


          {/* HOME */}

          <Link

            to="/"

            className={isActive("/")}

            onClick={closeMenus}

          >

            <span className="nav-icon">

              🏠

            </span>

            Home

          </Link>



          {/* RECOMMENDATION */}

          <Link

            to="/recommendation"

            className={isActive(
              "/recommendation"
            )}

            onClick={closeMenus}

          >

            <span className="nav-icon">

              🌾

            </span>

            Recommend

          </Link>



          {/* ==========================================
              RESOURCES DROPDOWN
          ========================================== */}

          <div

            className={`nav-dropdown ${

              resourcesOpen

                ? "dropdown-open"

                : ""

            }`}

          >


            <button

              className="nav-dropdown-button"

              onClick={() =>

                setResourcesOpen(

                  !resourcesOpen

                )

              }

            >


              <span className="nav-icon">

                📚

              </span>


              Resources


              <span className="dropdown-arrow">

                ▾

              </span>


            </button>



            <div className="dropdown-menu">


              <Link

                to="/crops"

                onClick={closeMenus}

                className={isActive(
                  "/crops"
                )}

              >


                <span className="dropdown-icon">

                  🌱

                </span>


                <div>

                  <strong>

                    Crop Information

                  </strong>


                  <small>

                    Explore crop profiles

                  </small>

                </div>


              </Link>



              <Link

                to="/advisory"

                onClick={closeMenus}

                className={isActive(
                  "/advisory"
                )}

              >


                <span className="dropdown-icon">

                  🧑‍🌾

                </span>


                <div>

                  <strong>

                    Farm Advisory

                  </strong>


                  <small>

                    Smart farming guidance

                  </small>

                </div>


              </Link>


            </div>


          </div>



          {/* ==========================================
              LOGGED-IN NAVIGATION
          ========================================== */}

          {isAuthenticated && (


            <>


              <Link

                to="/dashboard"

                className={isActive(
                  "/dashboard"
                )}

                onClick={closeMenus}

              >


                <span className="nav-icon">

                  📊

                </span>


                Dashboard


              </Link>



              <Link

                to="/history"

                className={isActive(
                  "/history"
                )}

                onClick={closeMenus}

              >


                <span className="nav-icon">

                  🕘

                </span>


                History


              </Link>


            </>


          )}



          {/* ==========================================
              AUTHENTICATION AREA
          ========================================== */}

          <div className="nav-auth">


            {!isAuthenticated ? (


              <>


                <Link

                  to="/login"

                  className="login-link"

                  onClick={closeMenus}

                >


                  <span>

                    🔐

                  </span>


                  Login


                </Link>



                <Link

                  to="/register"

                  className="register-link"

                  onClick={closeMenus}

                >


                  <span>

                    ✨

                  </span>


                  Create Account


                </Link>


              </>


            ) : (


              <div

                className={`profile-dropdown ${

                  profileOpen

                    ? "profile-dropdown-open"

                    : ""

                }`}

              >


                {/* USER PROFILE BUTTON */}

                <button

                  className="user-profile"

                  onClick={() =>

                    setProfileOpen(

                      !profileOpen

                    )

                  }

                >


                  <div className="user-avatar">

                    👤

                  </div>


                  <div className="user-info">


                    <span className="user-label">

                      Welcome

                    </span>


                    <span className="user-name">

                      {user?.name || "Farmer"}

                    </span>


                  </div>


                  <span className="profile-dropdown-arrow">

                    ▾

                  </span>


                </button>



                {/* PROFILE DROPDOWN */}

                <div className="profile-dropdown-menu">


                  <div className="profile-dropdown-header">


                    <div className="profile-dropdown-avatar">

                      👤

                    </div>


                    <div>


                      <strong>

                        {user?.name || "Farmer"}

                      </strong>


                      <small>

                        {user?.email}

                      </small>


                    </div>


                  </div>



                  <Link

                    to="/profile"

                    className="profile-dropdown-link"

                    onClick={closeMenus}

                  >


                    <span>

                      👤

                    </span>


                    My Profile


                  </Link>



                  <button

                    className="profile-logout-button"

                    onClick={handleLogout}

                  >


                    <span>

                      🚪

                    </span>


                    Logout


                  </button>


                </div>


              </div>


            )}


          </div>


        </div>


      </div>


    </nav>


  );

}


export default Navbar;