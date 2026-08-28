import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import {
  useEffect,
} from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Recommendation from "./pages/Recommendation";
import History from "./pages/History";
import Dashboard from "./pages/Dashboard";
import CropInformation from "./pages/CropInformation";
import FarmAdvisory from "./pages/FarmAdvisory";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";

import "./App.css";



/* =========================================
   SCROLL TO TOP ON PAGE CHANGE
========================================= */

function ScrollToTop() {

  const {
    pathname,
  } = useLocation();


  useEffect(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });

  }, [
    pathname,
  ]);


  return null;
}



/* =========================================
   APP
========================================= */

function App() {

  return (

    <div className="app">

      <ScrollToTop />

      <Navbar />


      <Routes>


        {/* =========================================
            PUBLIC ROUTES
        ========================================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/recommendation"
          element={<Recommendation />}
        />

        <Route
          path="/crops"
          element={<CropInformation />}
        />

        <Route
          path="/advisory"
          element={<FarmAdvisory />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />


        {/* =========================================
            PROTECTED ROUTES
        ========================================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />


      </Routes>


      <Footer />

    </div>
  );
}


export default App;