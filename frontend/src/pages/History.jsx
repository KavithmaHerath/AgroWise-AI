import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import {
  useAuth,
} from "../context/AuthContext";


function History() {

  const navigate =
    useNavigate();


  const {
    token,
    isAuthenticated,
  } = useAuth();


  // ==========================================
  // RECOMMENDATION HISTORY
  // ==========================================

  const [
    history,
    setHistory,
  ] = useState([]);


  // ==========================================
  // LOADING
  // ==========================================

  const [
    historyLoading,
    setHistoryLoading,
  ] = useState(false);


  // ==========================================
  // ERROR
  // ==========================================

  const [
    error,
    setError,
  ] = useState("");


  // ==========================================
  // PAGINATION
  // ==========================================

  const [
    currentPage,
    setCurrentPage,
  ] = useState(1);


  const recordsPerPage = 8;


  // ==========================================
  // LOAD HISTORY
  // ==========================================

  const loadHistory =
    async () => {

      if (!token) {
        return;
      }


      setHistoryLoading(true);

      setError("");


      try {

        const response =
          await axios.get(

            "http://127.0.0.1:8000/recommendations",

            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );


        setHistory(
          response.data
        );


        // Return to first page
        // after refreshing history

        setCurrentPage(1);


      } catch (error) {

        console.error(
          "History loading error:",
          error
        );


        if (
          error.response?.status ===
          401
        ) {

          setError(
            "Your session has expired. Please log in again."
          );

        } else {

          setError(
            error.response
              ?.data
              ?.detail ||

            "Unable to load your recommendation history."
          );
        }


      } finally {

        setHistoryLoading(
          false
        );
      }
    };


  // ==========================================
  // CHECK AUTHENTICATION
  // ==========================================

  useEffect(() => {

    if (
      !isAuthenticated
    ) {

      navigate(
        "/login"
      );

      return;
    }


    loadHistory();

  }, [
    isAuthenticated,
    token
  ]);


  // ==========================================
  // PAGINATION CALCULATIONS
  // ==========================================

  const totalRecords =
    history.length;


  const totalPages =
    Math.ceil(
      totalRecords /
      recordsPerPage
    );


  const startIndex =
    (currentPage - 1) *
    recordsPerPage;


  const endIndex =
    startIndex +
    recordsPerPage;


  const currentRecords =
    history.slice(
      startIndex,
      endIndex
    );


  // ==========================================
  // PREVIOUS PAGE
  // ==========================================

  const handlePreviousPage =
    () => {

      if (
        currentPage > 1
      ) {

        setCurrentPage(
          currentPage - 1
        );
      }
    };


  // ==========================================
  // NEXT PAGE
  // ==========================================

  const handleNextPage =
    () => {

      if (
        currentPage <
        totalPages
      ) {

        setCurrentPage(
          currentPage + 1
        );
      }
    };


  // ==========================================
  // PAGE DISPLAY RANGE
  // ==========================================

  const displayStart =
    totalRecords === 0
      ? 0
      : startIndex + 1;


  const displayEnd =
    Math.min(
      endIndex,
      totalRecords
    );


  // ==========================================
  // RENDER
  // ==========================================

  return (

    <main className="page-container">

      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <section className="page-header">

        <div className="section-icon">
          📋
        </div>

        <h1>
          My Recommendation History
        </h1>

        <p>
          View your personal crop recommendations
          stored in AgroWise AI.
        </p>

      </section>


      {/* ==========================================
          ERROR MESSAGE
      ========================================== */}

      {error && (

        <div className="error">

          <div className="error-icon">
            ⚠️
          </div>

          <div>

            <h3>
              Unable to Load History
            </h3>

            <p>
              {error}
            </p>

          </div>

        </div>
      )}


      {/* ==========================================
          HISTORY SUMMARY
      ========================================== */}

      <div className="history-summary">

        <div className="history-count">

          <span>
            {history.length}
          </span>

          <p>
            My Recommendations
          </p>

        </div>


        <button
          className="refresh-button"
          onClick={
            loadHistory
          }
          disabled={
            historyLoading
          }
        >

          {historyLoading ? (
            <>
              <span className="spinner green-spinner" />
              Refreshing...
            </>
          ) : (
            <>
              🔄 Refresh History
            </>
          )}

        </button>

      </div>


      {/* ==========================================
          LOADING
      ========================================== */}

      {historyLoading ? (

        <div className="history-message loading-message">

          <span
            className="spinner green-spinner"
          />

          Loading your recommendation history...

        </div>


      ) : history.length === 0 ? (

        /* ==========================================
           EMPTY HISTORY
        ========================================== */

        <div className="history-message">

          <div className="empty-icon">
            📭
          </div>

          <h3>
            No Recommendations Yet
          </h3>

          <p>
            Your personal crop recommendations
            will appear here.
          </p>

        </div>


      ) : (

        /* ==========================================
           HISTORY TABLE
        ========================================== */

        <>

          <div className="history-table-container">

            <table className="history-table">

              <thead>

                <tr>

                  <th>
                    ID
                  </th>

                  <th>
                    N
                  </th>

                  <th>
                    P
                  </th>

                  <th>
                    K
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
                    Recommended Crop
                  </th>

                  <th>
                    Date
                  </th>

                </tr>

              </thead>


              <tbody>

                {currentRecords.map(
                  (item) => (

                    <tr
                      key={item.id}
                    >

                      <td>
                        #{item.id}
                      </td>

                      <td>
                        {item.nitrogen}
                      </td>

                      <td>
                        {item.phosphorus}
                      </td>

                      <td>
                        {item.potassium}
                      </td>

                      <td>
                        {item.temperature} °C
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

                        <span
                          className="crop-badge"
                        >
                          🌾{" "}
                          {item.recommended_crop}
                        </span>

                      </td>

                      <td>

                        {new Date(
                          item.created_at
                        ).toLocaleString()}

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>


          {/* ==========================================
              PAGINATION
          ========================================== */}

          {totalPages > 1 && (

            <div className="history-pagination">

              {/* ======================================
                  PAGINATION INFORMATION
              ====================================== */}

              <div className="pagination-info">

                Showing{" "}

                <strong>
                  {displayStart}
                </strong>

                {" – "}

                <strong>
                  {displayEnd}
                </strong>

                {" of "}

                <strong>
                  {totalRecords}
                </strong>

                {" recommendations"}

              </div>


              {/* ======================================
                  PAGINATION CONTROLS
              ====================================== */}

              <div className="pagination-controls">

                <button
                  className="pagination-button"
                  onClick={
                    handlePreviousPage
                  }
                  disabled={
                    currentPage === 1
                  }
                >
                  ← Previous
                </button>


                <div className="pagination-page">

                  Page{" "}

                  <strong>
                    {currentPage}
                  </strong>

                  {" of "}

                  <strong>
                    {totalPages}
                  </strong>

                </div>


                <button
                  className="pagination-button"
                  onClick={
                    handleNextPage
                  }
                  disabled={
                    currentPage === totalPages
                  }
                >
                  Next →
                </button>

              </div>

            </div>
          )}

        </>
      )}

    </main>
  );
}


export default History;