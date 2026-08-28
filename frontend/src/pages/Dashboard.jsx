import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Link,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";


function Dashboard() {

  const {
    token,
    user,
  } = useAuth();


  const [
    dashboard,
    setDashboard,
  ] = useState(null);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    error,
    setError,
  ] = useState("");


  // ==========================================
  // LOAD DASHBOARD DATA
  // ==========================================

  const loadDashboard = async () => {

    if (!token) {
      return;
    }

    setLoading(true);

    setError("");

    try {

      const response =
        await axios.get(
          "http://127.0.0.1:8000/dashboard/stats",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );


      setDashboard(
        response.data
      );

    } catch (error) {

      console.error(
        "Dashboard loading error:",
        error
      );

      setError(
        error.response?.data?.detail ||
        "Unable to load dashboard statistics."
      );

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // LOAD WHEN PAGE OPENS
  // ==========================================

  useEffect(() => {

    loadDashboard();

  }, [token]);


  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (
    date
  ) => {

    if (!date) {
      return "N/A";
    }

    return new Date(
      date
    ).toLocaleString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };


  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {

    return (

      <main className="page-container">

        <section className="dashboard-loading">

          <span className="spinner green-spinner" />

          <h2>
            Loading your dashboard...
          </h2>

          <p>
            Preparing your agricultural insights.
          </p>

        </section>

      </main>

    );
  }


  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error) {

    return (

      <main className="page-container">

        <section className="dashboard-error">

          <div className="dashboard-error-icon">
            ⚠️
          </div>

          <h2>
            Unable to Load Dashboard
          </h2>

          <p>
            {error}
          </p>

          <button
            className="dashboard-retry-button"
            onClick={loadDashboard}
          >
            🔄 Try Again
          </button>

        </section>

      </main>

    );
  }


  // ==========================================
  // DASHBOARD
  // ==========================================

  return (

    <main className="page-container dashboard-page">

      {/* ======================================
          HEADER
      ====================================== */}

      <section className="dashboard-header">

        <div>

          <div className="dashboard-welcome">
            🌱 AgroWise AI Dashboard
          </div>

          <h1>
            Welcome back,{" "}
            <span>
              {user?.name || "Farmer"}
            </span> 👋
          </h1>

          <p>
            Track your crop recommendations,
            environmental insights and
            agricultural activity in one place.
          </p>

        </div>


        <Link
          to="/recommendation"
          className="dashboard-action-button"
        >
          🌾 New Recommendation
        </Link>

      </section>


      {/* ======================================
          STATISTICS CARDS
      ====================================== */}

      <section className="dashboard-stat-grid">


        {/* TOTAL */}

        <div className="dashboard-stat-card">

          <div className="stat-card-icon">
            📊
          </div>

          <div>

            <p>
              Total Recommendations
            </p>

            <h2>
              {
                dashboard?.total_recommendations
                ?? 0
              }
            </h2>

          </div>

        </div>


        {/* MOST RECOMMENDED */}

        <div className="dashboard-stat-card">

          <div className="stat-card-icon crop-stat-icon">
            🌱
          </div>

          <div>

            <p>
              Most Recommended Crop
            </p>

            <h2 className="stat-crop-name">

              {
                dashboard?.most_recommended_crop
                  ? dashboard.most_recommended_crop
                  : "—"
              }

            </h2>

            {dashboard?.most_recommended_crop && (

              <small>

                {
                  dashboard
                    .most_recommended_crop_count
                } recommendation
                {
                  dashboard
                    .most_recommended_crop_count
                    === 1
                    ? ""
                    : "s"
                }

              </small>

            )}

          </div>

        </div>


        {/* TEMPERATURE */}

        <div className="dashboard-stat-card">

          <div className="stat-card-icon temperature-icon">
            🌡️
          </div>

          <div>

            <p>
              Average Temperature
            </p>

            <h2>

              {
                dashboard?.average_temperature
                  !== null
                  ? `${dashboard.average_temperature}°C`
                  : "—"
              }

            </h2>

          </div>

        </div>


        {/* HUMIDITY */}

        <div className="dashboard-stat-card">

          <div className="stat-card-icon humidity-icon">
            💧
          </div>

          <div>

            <p>
              Average Humidity
            </p>

            <h2>

              {
                dashboard?.average_humidity
                  !== null
                  ? `${dashboard.average_humidity}%`
                  : "—"
              }

            </h2>

          </div>

        </div>


        {/* SOIL PH */}

        <div className="dashboard-stat-card">

          <div className="stat-card-icon ph-icon">
            🧪
          </div>

          <div>

            <p>
              Average Soil pH
            </p>

            <h2>

              {
                dashboard?.average_ph
                  !== null
                  ? dashboard.average_ph
                  : "—"
              }

            </h2>

          </div>

        </div>


      </section>


      {/* ======================================
          MAIN DASHBOARD GRID
      ====================================== */}

      <section className="dashboard-content-grid">


        {/* ====================================
            CROP DISTRIBUTION
        ==================================== */}

        <div className="dashboard-panel">

          <div className="dashboard-panel-header">

            <div>

              <h2>
                🌾 Crop Recommendations
              </h2>

              <p>
                Your recommended crop distribution
              </p>

            </div>

          </div>


          {dashboard?.crop_distribution?.length > 0 ? (

            <div className="crop-distribution">

              {
                dashboard.crop_distribution.map(
                  (item) => (

                    <div
                      className="crop-distribution-item"
                      key={item.crop}
                    >

                      <div className="crop-row-top">

                        <span className="crop-name">
                          🌱{" "}
                          {item.crop}
                        </span>

                        <span className="crop-count">
                          {item.count}
                        </span>

                      </div>


                      <div className="progress-bar">

                        <div
                          className="progress-fill"
                          style={{
                            width:
                              `${item.percentage}%`,
                          }}
                        />

                      </div>


                      <div className="crop-percentage">
                        {item.percentage}%
                      </div>

                    </div>

                  )
                )
              }

            </div>

          ) : (

            <div className="dashboard-empty">

              <div>
                🌱
              </div>

              <p>
                No crop recommendations yet.
              </p>

              <Link
                to="/recommendation"
              >
                Get Your First Recommendation →
              </Link>

            </div>

          )}

        </div>


        {/* ====================================
            LATEST RECOMMENDATION
        ==================================== */}

        <div className="dashboard-panel latest-panel">

          <div className="dashboard-panel-header">

            <div>

              <h2>
                ⭐ Latest Recommendation
              </h2>

              <p>
                Your most recent result
              </p>

            </div>

          </div>


          {dashboard?.latest_recommendation ? (

            <div className="latest-recommendation">

              <div className="latest-crop-icon">
                🌾
              </div>

              <span className="latest-label">
                RECOMMENDED CROP
              </span>

              <h3>
                {
                  dashboard
                    .latest_recommendation
                    .recommended_crop
                }
              </h3>

              <p className="latest-date">

                🕒{" "}
                {
                  formatDate(
                    dashboard
                      .latest_recommendation
                      .created_at
                  )
                }

              </p>


              <div className="latest-details">

                <div>

                  <span>
                    🌡️ Temperature
                  </span>

                  <strong>
                    {
                      dashboard
                        .latest_recommendation
                        .temperature
                    }°C
                  </strong>

                </div>


                <div>

                  <span>
                    💧 Humidity
                  </span>

                  <strong>
                    {
                      dashboard
                        .latest_recommendation
                        .humidity
                    }%
                  </strong>

                </div>


                <div>

                  <span>
                    🧪 Soil pH
                  </span>

                  <strong>
                    {
                      dashboard
                        .latest_recommendation
                        .ph
                    }
                  </strong>

                </div>


                <div>

                  <span>
                    🌧️ Rainfall
                  </span>

                  <strong>
                    {
                      dashboard
                        .latest_recommendation
                        .rainfall
                    } mm
                  </strong>

                </div>

              </div>


              <Link
                to="/history"
                className="latest-history-link"
              >
                View Full History →
              </Link>

            </div>

          ) : (

            <div className="dashboard-empty">

              <div>
                📊
              </div>

              <p>
                You haven't made any recommendations yet.
              </p>

              <Link
                to="/recommendation"
              >
                Start Now →
              </Link>

            </div>

          )}

        </div>


      </section>


      {/* ======================================
          RECENT ACTIVITY
      ====================================== */}

      <section className="dashboard-panel recent-panel">

        <div className="dashboard-panel-header">

          <div>

            <h2>
              🕒 Recent Activity
            </h2>

            <p>
              Your latest crop recommendations
            </p>

          </div>


          <button
            className="refresh-button"
            onClick={loadDashboard}
          >
            🔄 Refresh
          </button>

        </div>


        {dashboard?.recent_recommendations?.length > 0 ? (

          <div className="recent-table-container">

            <table className="recent-table">

              <thead>

                <tr>

                  <th>
                    Crop
                  </th>

                  <th>
                    Temperature
                  </th>

                  <th>
                    Humidity
                  </th>

                  <th>
                    pH
                  </th>

                  <th>
                    Rainfall
                  </th>

                  <th>
                    Date
                  </th>

                </tr>

              </thead>


              <tbody>

                {
                  dashboard.recent_recommendations.map(
                    (item) => (

                      <tr key={item.id}>

                        <td>

                          <span className="dashboard-crop-badge">
                            🌱{" "}
                            {item.recommended_crop}
                          </span>

                        </td>

                        <td>
                          {item.temperature}°C
                        </td>

                        <td>
                          {item.humidity}%
                        </td>

                        <td>
                          {item.ph}
                        </td>

                        <td>
                          {item.rainfall} mm
                        </td>

                        <td>
                          {formatDate(
                            item.created_at
                          )}
                        </td>

                      </tr>

                    )
                  )
                }

              </tbody>

            </table>

          </div>

        ) : (

          <div className="dashboard-empty recent-empty">

            <div>
              📋
            </div>

            <p>
              No recent activity available.
            </p>

            <Link
              to="/recommendation"
            >
              Make a Recommendation →
            </Link>

          </div>

        )}

      </section>


      {/* ======================================
          BOTTOM ACTIONS
      ====================================== */}

      <section className="dashboard-actions">

        <Link
          to="/recommendation"
          className="dashboard-action-card"
        >

          <div className="action-card-icon">
            🌾
          </div>

          <div>

            <h3>
              Get Recommendation
            </h3>

            <p>
              Analyze your soil and environmental
              conditions.
            </p>

          </div>

          <span>
            →
          </span>

        </Link>


        <Link
          to="/history"
          className="dashboard-action-card"
        >

          <div className="action-card-icon history-action-icon">
            📜
          </div>

          <div>

            <h3>
              View History
            </h3>

            <p>
              Review your previous crop recommendations.
            </p>

          </div>

          <span>
            →
          </span>

        </Link>

      </section>

    </main>
  );
}


export default Dashboard;