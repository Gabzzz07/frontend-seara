
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Cookies from "js-cookie";

const ACCESS_COOKIE = "access";
const REFRESH_COOKIE = "refresh";
const USER_NAME_COOKIE = "user_name";

const AuthContext = createContext(null);

function getFirstName(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "";
  }

  return value.trim().split(/\s+/)[0];
}

function getUserName(user, fullName) {
  return getFirstName(
    fullName ||
      user?.full_name ||
      user?.fullName ||
      user?.name ||
      user?.first_name ||
      user?.username ||
      ""
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const accessToken = Cookies.get(ACCESS_COOKIE);
    const refreshToken = Cookies.get(REFRESH_COOKIE);
    const savedName = Cookies.get(USER_NAME_COOKIE);

    setIsAuthenticated(Boolean(accessToken || refreshToken));
    setUserName(savedName || "");
    setAuthReady(true);

    function handleAuthExpired() {
      logout();
    }

    window.addEventListener("app:auth-expired", handleAuthExpired);

    return () => {
      window.removeEventListener("app:auth-expired", handleAuthExpired);
    };
  }, []);

  const login = useCallback(
    ({ accessToken, refreshToken, user: userData, fullName }) => {
      const cookieOptions = {
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
      };

      Cookies.set(ACCESS_COOKIE, accessToken, {
        ...cookieOptions,
        expires: 5 / 1440,
      });

      Cookies.set(REFRESH_COOKIE, refreshToken, {
        ...cookieOptions,
        expires: 7,
      });

      const firstName = getUserName(userData, fullName);

      if (firstName) {
        Cookies.set(USER_NAME_COOKIE, firstName, {
          ...cookieOptions,
          expires: 7,
        });
      } else {
        Cookies.remove(USER_NAME_COOKIE);
      }

      Cookies.remove("seu_token_de_acesso");
      Cookies.remove("seu_token_refresh");

      setUser(userData || null);
      setUserName(firstName);
      setIsAuthenticated(true);
    },
    []
  );

  const logout = useCallback(() => {
    Cookies.remove(ACCESS_COOKIE);
    Cookies.remove(REFRESH_COOKIE);
    Cookies.remove(USER_NAME_COOKIE);

    Cookies.remove("seu_token_de_acesso");
    Cookies.remove("seu_token_refresh");

    setUser(null);
    setUserName("");
    setIsAuthenticated(false);
  }, []);

  const value = useMemo(
    () => ({
      user,
      userName,
      isAuthenticated,
      authReady,
      login,
      logout,
      setUser,
    }),
    [user, userName, isAuthenticated, authReady, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  }

  return context;
}
