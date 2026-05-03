import React, { createContext, useContext, useState, useEffect } from "react";
import { dummyUsers } from "../data/dummyData";

// Create context
const AuthContext = createContext();

// Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
    setIsReady(true);
  }, []);

  // Login function
  const login = (email) => {
    // find user or fallback
    const foundUser =
      dummyUsers.find((u) => u.email === email) || dummyUsers[0];

    setUser(foundUser);
    localStorage.setItem("user", JSON.stringify(foundUser));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  if (!isReady) return null;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};