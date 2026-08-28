import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

const API_URL = "http://127.0.0.1:8000";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem("agrowise_token")
  );

  const [user, setUser] =
    useState(null);

  const [authLoading, setAuthLoading] =
    useState(true);

  const logout = () => {
    localStorage.removeItem(
      "agrowise_token"
    );

    setToken(null);

    setUser(null);

    setAuthLoading(false);
  };

  const loadUser = async (
    currentToken
  ) => {
    try {
      const response = await axios.get(
        `${API_URL}/me`,
        {
          headers: {
            Authorization:
              `Bearer ${currentToken}`,
          },
        }
      );

      setUser(response.data);

    } catch (error) {
      console.error(
        "Unable to load user:",
        error
      );

      localStorage.removeItem(
        "agrowise_token"
      );

      setToken(null);

      setUser(null);

    } finally {
      setAuthLoading(false);
    }
  };

  const login = (
    newToken
  ) => {
    try {
      const decodedToken =
        jwtDecode(newToken);

      const currentTime =
        Date.now() / 1000;

      if (
        decodedToken.exp &&
        decodedToken.exp < currentTime
      ) {
        throw new Error(
          "Authentication token has expired."
        );
      }

      localStorage.setItem(
        "agrowise_token",
        newToken
      );

      setToken(newToken);

      setAuthLoading(true);

      loadUser(newToken);

    } catch (error) {
      console.error(
        "Unable to process authentication token:",
        error
      );

      logout();
    }
  };

  useEffect(() => {
    if (!token) {
      setUser(null);

      setAuthLoading(false);

      return;
    }

    try {
      const decodedToken =
        jwtDecode(token);

      const currentTime =
        Date.now() / 1000;

      if (
        decodedToken.exp &&
        decodedToken.exp < currentTime
      ) {
        logout();

        return;
      }

      loadUser(token);

    } catch (error) {
      console.error(
        "Invalid authentication token:",
        error
      );

      logout();
    }

  }, []);

  const value = {
    token,
    user,
    login,
    logout,
    authLoading,
    isAuthenticated:
      Boolean(token && user),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}