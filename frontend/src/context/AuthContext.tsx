import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/user";
import { getCurrentUser, login as loginRequest } from "../api/auth-service";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa kontrol edilene kadar "yükleniyor"
  const [loading, setLoading] = useState(
    () => localStorage.getItem("token") !== null,
  );

  // Sayfa yenilenince: token varsa /auth/me'ye sor
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    getCurrentUser()
      .then((data) => setUser(data))
      .catch((err) => {
        // 401: token geçersiz veya süresi dolmuş → sil
        if (err?.response?.status === 401) localStorage.removeItem("token");
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const data = await loginRequest(email, password);
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("AuthProvider yok");
  return value;
}