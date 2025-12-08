import { createContext, useState, useEffect } from "react";
import API from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user"); // store full user object
    if (token && storedUser) {
      setUser({ ...JSON.parse(storedUser), token });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await API.post("/user/auth/login", { email, password });
      const { token, user: userData } = res.data;

      // Store token and full user object in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      setUser({ ...userData, token });
    } catch (err) {
      console.error("Login failed:", err);
      throw err;
    }
  };

  const register = async (username, email, password) => {
    try {
      const res = await API.post("/user/auth/register", { username, email, password });
      const userData = res.data.user;
     
      const token = res.data.token;

      // Store token and user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      setUser({ ...userData, token });
    } catch (err) {
      console.error("Registration failed:", err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
