import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { User } from "../types";
import * as authApi from "../api/auth";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("notionflow_user");
    const storedToken = localStorage.getItem("notionflow_token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  function persist(nextUser: User, token: string) {
    localStorage.setItem("notionflow_token", token);
    localStorage.setItem("notionflow_user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  async function login(email: string, password: string) {
    const result = await authApi.login(email, password);
    persist(result.user, result.token);
  }

  async function signup(name: string, email: string, password: string) {
    const result = await authApi.signup(name, email, password);
    persist(result.user, result.token);
  }

  function logout() {
    localStorage.removeItem("notionflow_token");
    localStorage.removeItem("notionflow_user");
    setUser(null);
  }

  function updateUser(nextUser: User) {
    localStorage.setItem("notionflow_user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  const value = useMemo(
    () => ({ user, isLoading, login, signup, logout, updateUser }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
