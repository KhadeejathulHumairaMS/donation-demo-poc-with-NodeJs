"use client"
import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  isLoggedIn: boolean;
  userName: string | null;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  userName: null,
  login: () => {},
  logout: () => {},
});
// Function to extract user name from JWT token payload
// This function decodes the JWT token and retrieves the user name or email

function getUserNameFromToken(token: string | null): string | null {
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.name || payload.email || null;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
    setUserName(getUserNameFromToken(token));
  }, []);
// storing the JWT token in the local storage
// and extracting the user name from the token payload
  const login = (token: string) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
    setUserName(getUserNameFromToken(token));
  };

// Function to log out the user by removing the token from local storage
// and resetting the authentication state
  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUserName(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);