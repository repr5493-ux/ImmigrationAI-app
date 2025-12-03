import React, { createContext, useContext, useState, useEffect } from "react";
import { db, User } from "./db";
import { useLocation } from "wouter";

interface AuthContextType {
  user: User | null;
  login: (email: string, type: "staff" | "applicant") => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [_, setLocation] = useLocation();

  useEffect(() => {
    const stored = db.getUser();
    if (stored) {
      setUser(stored);
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, type: "staff" | "applicant") => {
    const u = db.login(email, type);
    setUser(u);
    if (type === "staff") {
      setLocation("/lawyer");
    } else {
      setLocation("/dashboard");
    }
  };

  const logout = () => {
    db.logout();
    setUser(null);
    setLocation("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};