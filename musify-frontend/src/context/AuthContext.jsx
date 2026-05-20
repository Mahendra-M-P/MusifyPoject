import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext();

const normalizeUser = (raw) => {
  if (!raw) return null;

  return {
    id: raw.userId || raw.user_id || raw.id || 0,
    name: raw.userName || raw.user_name || raw.name || "",
    userName: raw.userName || raw.user_name || raw.name || "",
    email: raw.email || "",
    image: raw.image || null,
    isPremium: raw.isPremium ?? raw.is_premium ?? false,
    role: raw.userType || raw.user_type || raw.role || "User",
    userType: raw.userType || raw.user_type || raw.role || "User",
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("musify_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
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

      const normalizedUser = normalizeUser(result);
      const userToken = result?.token || null;

      if (!normalizedUser || !userToken) {
        return {
          success: false,
          message: "Invalid login response from server.",
        };
      }

      setUser(normalizedUser);
      setToken(userToken);

      return {
        success: true,
        user: normalizedUser,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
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
          error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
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

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
      isAuthenticated: !!token,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;