"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { tokenService } from "../services/tokenService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = tokenService.getAccessToken();
    const isExpired = tokenService.isTokenExpired();

    if (token && !isExpired) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      if (token) {
        tokenService.removeTokens();
      }
    }
    setLoading(false);
  };

  const login = (authData) => {
    tokenService.setTokens(authData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    tokenService.removeTokens();
    setIsAuthenticated(false);
    setUser(null);
  };

  const value = {
    isAuthenticated,
    user,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
