import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { getCurrentUser } from "../api/userApi";

const AuthContext = createContext();

export function isTokenValid(token) {
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    if (!decoded?.exp) return true;
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    const saved = localStorage.getItem("token");
    if (saved && isTokenValid(saved)) return saved;
    if (saved) localStorage.removeItem("token");
    return null;
  });
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(false);

  const refreshUser = useCallback(async () => {
    const activeToken = localStorage.getItem("token");
    if (!activeToken || !isTokenValid(activeToken)) {
      setUser(null);
      return null;
    }
    try {
      setLoadingUser(true);
      const res = await getCurrentUser();
      const fetched = res.data?.data ?? null;
      setUser(fetched);
      return fetched;
    } catch {
      return null;
    } finally {
      setLoadingUser(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      refreshUser();
    } else {
      setUser(null);
    }
  }, [token, refreshUser]);

  const login = useCallback((newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }, []);

  const currency = user?.currency || "INR";
  const isAuthenticated = Boolean(token && isTokenValid(token));

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setUser,
        currency,
        loadingUser,
        isAuthenticated,
        refreshUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
