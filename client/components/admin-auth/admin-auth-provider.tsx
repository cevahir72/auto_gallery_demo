"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  authService,
  type AdminUser,
  type LoginPayload,
} from "@/lib/api/auth-service";
import {
  getStoredAdminToken,
  removeStoredAdminToken,
  storeAdminToken,
} from "@/lib/api/token-storage";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AdminAuthContextValue {
  errorMessage: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
  status: AuthStatus;
  token: string | null;
  user: AdminUser | null;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

interface AdminAuthProviderProps {
  children: ReactNode;
}

export function AdminAuthProvider({ children }: AdminAuthProviderProps) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = getStoredAdminToken();

    if (!storedToken) {
      setStatus("unauthenticated");
      return;
    }

    setToken(storedToken);
    setStatus("loading");

    void authService.getAuthenticatedAdmin()
      .then((authenticatedUser) => {
        setUser(authenticatedUser);
        setStatus("authenticated");
      })
      .catch(() => {
        removeStoredAdminToken();
        setToken(null);
        setUser(null);
        setStatus("unauthenticated");
      });
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      errorMessage,
      async login(payload) {
        setErrorMessage(null);
        setStatus("loading");

        try {
          const response = await authService.login(payload);

          storeAdminToken(response.token);
          setToken(response.token);
          setUser(response.user);
          setStatus("authenticated");
        } catch (error) {
          removeStoredAdminToken();
          setToken(null);
          setUser(null);
          setStatus("unauthenticated");
          setErrorMessage(error instanceof Error ? error.message : "Unable to sign in.");
          throw error;
        }
      },
      logout() {
        removeStoredAdminToken();
        setErrorMessage(null);
        setToken(null);
        setUser(null);
        setStatus("unauthenticated");
      },
      status,
      token,
      user,
    }),
    [errorMessage, status, token, user],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider.");
  }

  return context;
}