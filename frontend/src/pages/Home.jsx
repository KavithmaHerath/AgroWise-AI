import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* HERO */}

      <header className="hero">
        <div className="hero-decoration decoration-one">
          🌿
        </div>

        <div className="hero-decoration decoration-two">
          🌾
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            ✨ AI-POWERED AGRICULTURE
          </div>

          <h1>
            Make Smarter
            <span>Farming Decisions</span>
          </h1>

          <p>
            AgroWise AI analyzes soil nutrients and environmental
            conditions using machine learning to help farmers identify
            suitable crops and make smarter agricultural decisions.
          </p>

          <div className="hero-buttons">
            <Link
              to="/recommendation"
              className="hero-primary-button"
            >
              🌱 Get AI Recommendation
            </Link>

            <Link
              to="/dashboard"
              className="hero-secondary-button"
            >
              View Dashboard →
            </Link>
          </div>
        </div>
      </header>

      {/* PLATFORM FEATURES */}

      <section className="home-section">
        <div className="section-heading">
          <div className="section-icon">
            🚀
          </div>

          <h2>
            Everything You Need for Smarter Farming
          </h2>

          <p>
            AgroWise AI brings intelligent crop recommendations,
            agricultural information, and farm guidance together in
            one platform.
          </p>
        </div>

        <div className="feature-grid">
          <Link
            to="/recommendation"
            className="feature-card"
          >
            <div className="feature-icon">
              🌾
            </div>

            <h3>
              AI Crop Recommendation
            </h3>

            <p>
              Analyze soil nutrients and environmental conditions to
              receive an intelligent crop recommendation.
            </p>

            <span className="feature-link">
              Get Recommendation →
            </span>
          </Link>

          <Link
            to="/dashboard"
            className="feature-card"
          >
            <div className="feature-icon">
              📊
            </div>

            <h3>
              Smart Dashboard
            </h3>

            <p>
              View recommendation statistics, crop trends and
              agricultural insights in one place.
            </p>

            <span className="feature-link">
              View Dashboard →
            </span>
          </Link>

          <Link
            to="/history"
            className="feature-card"
          >
            <div className="feature-icon">
              📋
            </div>

            <h3>
              Recommendation History
            </h3>

            <p>
              Access and manage your previous crop recommendations
              whenever you need them.
            </p>

            <span className="feature-link">
              View History →
            </span>
          </Link>

          <Link
            to="/crops"
            className="feature-card"
          >
            <div className="feature-icon">
              🌱
            </div>

            <h3>
              Crop Information
            </h3>

            <p>
              Explore crop details, growing conditions and useful
              agricultural information.
            </p>

            <span className="feature-link">
              Explore Crops →
            </span>
          </Link>

          <Link
            to="/advisory"
            className="feature-card"
          >
            <div className="feature-icon">
              🧑‍🌾
            </div>

            <h3>
              Farm Advisory
            </h3>

            <p>
              Receive useful guidance and recommendations to support
              better farming decisions.
            </p>

            <span className="feature-link">
              Get Advice →
            </span>
          </Link>

          <Link
            to="/register"
            className="feature-card feature-card-highlight"
          >
            <div className="feature-icon">
              ✨
            </div>

            <h3>
              Join AgroWise AI
            </h3>

            <p>
              Create an account to access personalized agricultural
              tools and future platform features.
            </p>

            <span className="feature-link">
              Create Account →
            </span>
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="how-section">
        <div className="section-heading">
          <div className="section-icon">
            🤖
          </div>

          <h2>
            How AgroWise AI Works
          </h2>

          <p>
            A simple process powered by machine learning and
            data-driven agriculture.
          </p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <div className="step-number">
              01
            </div>

            <div className="info-icon">
              📝
            </div>

            <h3>
              Enter Farm Data
            </h3>

            <p>
              Provide information about soil nutrients and environmental
              conditions.
            </p>
          </div>

          <div className="info-card">
            <div className="step-number">
              02
            </div>

            <div className="info-icon">
              🤖
            </div>

            <h3>
              AI Analysis
            </h3>

            <p>
              The machine learning model analyzes the provided
              agricultural data.
            </p>
          </div>

          <div className="info-card">
            <div className="step-number">
              03
            </div>

            <div className="info-icon">
              🌾
            </div>

            <h3>
              Get Recommendation
            </h3>

            <p>
              Receive an intelligent crop recommendation based on
              your conditions.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="cta-section">
        <div className="cta-content">
          <div>
            <h2>
              Ready to Make Smarter Farming Decisions?
            </h2>

            <p>
              Start analyzing your agricultural conditions with
              AgroWise AI.
            </p>
          </div>

          <Link
            to="/recommendation"
            className="cta-button"
          >
            🌱 Start Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;