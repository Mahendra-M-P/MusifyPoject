import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("musify_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("musify_token") || null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem("musify_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("musify_user");
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("musify_token", token);
    } else {
      localStorage.removeItem("musify_token");
    }
  }, [token]);

  const login = async (formData) => {
    setLoading(true);
    try {
      const result = await loginUser(formData);

      const userData = result.data || result.user || result;
      const userToken = result.data?.token || result.token;

      setUser(userData);
      setToken(userToken);

      return {
        success: true,
        user: userData,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.data?.Message ||
          "Login failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const result = await registerUser(formData);

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.data?.Message ||
          "Registration failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("musify_user");
    localStorage.removeItem("musify_token");
    localStorage.removeItem("musify_premium");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;