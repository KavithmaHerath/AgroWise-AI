import {
  Link,
} from "react-router-dom";


function Footer() {

  return (

    <footer className="footer">

      {/* ==========================================
          MAIN FOOTER CONTENT
      ========================================== */}

      <div className="footer-content">


        {/* ==========================================
            BRAND
        ========================================== */}

        <div className="footer-brand">

          <Link
            to="/"
            className="footer-logo"
          >

            <span className="footer-logo-icon">
              🤖
            </span>

            <span>
              AgroWise AI
            </span>

          </Link>


          <p>
            Smart agriculture powered by artificial
            intelligence and data-driven crop
            recommendations.
          </p>


          <div className="footer-tags">

            <span>
              🤖 AI Powered
            </span>

            <span>
              📊 Data Driven
            </span>

            <span>
              🌱 Smart Farming
            </span>

          </div>

        </div>


        {/* ==========================================
            PLATFORM LINKS
        ========================================== */}

        <div className="footer-column">

          <h4>
            Platform
          </h4>


          <Link
            to="/recommendation"
          >
            🌾 Crop Recommendation
          </Link>


          <Link
            to="/dashboard"
          >
            📊 Dashboard
          </Link>


          <Link
            to="/history"
          >
            📋 Recommendation History
          </Link>

        </div>


        {/* ==========================================
            EXPLORE LINKS
        ========================================== */}

        <div className="footer-column">

          <h4>
            Explore
          </h4>


          <Link
            to="/crops"
          >
            🌱 Crop Information
          </Link>


          <Link
            to="/advisory"
          >
            💡 Farm Advisory
          </Link>


          <Link
            to="/"
          >
            🏠 About AgroWise AI
          </Link>

        </div>


        {/* ==========================================
            AGROWISE INFO
        ========================================== */}

        <div className="footer-column footer-info">

          <h4>
            AgroWise AI
          </h4>


          <p>
            Helping farmers and agricultural
            enthusiasts make more informed
            crop decisions using machine learning.
          </p>


          <Link
            to="/recommendation"
            className="footer-action"
          >
            Try Crop Recommendation →
          </Link>

        </div>

      </div>


      {/* ==========================================
          FOOTER DIVIDER
      ========================================== */}

      <div className="footer-divider" />


      {/* ==========================================
          BOTTOM FOOTER
      ========================================== */}

      <div className="footer-bottom">

        <p>
          © 2026 AgroWise AI. All rights reserved.
        </p>


        <div className="footer-bottom-right">

          <span>
            🌱 Smart Agriculture
          </span>

          <span className="footer-dot">
            •
          </span>

          <span>
            🤖 Artificial Intelligence
          </span>

        </div>

      </div>

    </footer>
  );
}


export default Footer;