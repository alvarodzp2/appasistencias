import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { fetchExamen, UserRecord } from "../services/api";

type AuthCtx = {
  user: UserRecord | null;
  login: (username: string, cedula: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
};

const Ctx = createContext<AuthCtx>({} as any);

const TTL_MS = 3 * 60 * 1000; 

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserRecord | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = (expiresAt: number) => {
    clearTimer();
    const ms = Math.max(0, expiresAt - Date.now());
    timerRef.current = window.setTimeout(() => logout(), ms);
  };

 
  useEffect(() => {
    try {
      const raw = localStorage.getItem("sessionUser");
      const exp = Number(localStorage.getItem("expiresAt") || "0");
      if (raw && exp && Date.now() < exp) {
        const u: UserRecord = JSON.parse(raw);
        setUser(u);
        startTimer(exp);
      } else {
        localStorage.removeItem("sessionUser");
        localStorage.removeItem("expiresAt");
      }
    } catch {
      /* ignore */
    }
    // Limpieza al desmontar
    return () => clearTimer();
  }, []);

  const login = async (username: string, cedula: string) => {
    const data = await fetchExamen();
    const norm = (s: string) => (s || "").trim().toLowerCase();
    const found = data.find(
      (r) =>
        norm(r.user) === norm(username) &&
        (r.id || "").trim() === (cedula || "").trim()
    );
    if (!found) throw new Error("Usuario o cédula inválidos");
    const expiresAt = Date.now() + TTL_MS;
    localStorage.setItem("sessionUser", JSON.stringify(found));
    localStorage.setItem("expiresAt", String(expiresAt));
    setUser(found);
    startTimer(expiresAt);
  };

  const logout = () => {
    clearTimer();
    localStorage.removeItem("sessionUser");
    localStorage.removeItem("expiresAt");
    setUser(null);
  };

  const isAdmin =
    !!user &&
    user.record === "1" &&
    (user.mail || "").toLowerCase() === "usuarioejemplo@puce.com";

  const value = useMemo(() => ({ user, login, logout, isAdmin }), [user, isAdmin]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
