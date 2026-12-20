
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("resq_token")
  );
  const [authLoading, setAuthLoading] = useState(true);

  // Verify existing login when application loads
  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const response = await api.get("/users/profile");

        if (response.data.success) {
          setUser(response.data.user);
        } else {
          logout();
        }
      } catch (error) {
        localStorage.removeItem("resq_token");
        setToken(null);
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    verifyUser();
  }, []);

  // Login
  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token: newToken, user: loggedInUser } = response.data;

    localStorage.setItem("resq_token", newToken);

    setToken(newToken);
    setUser(loggedInUser);

    return loggedInUser;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("resq_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        isAuthenticated: !!user && !!token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
