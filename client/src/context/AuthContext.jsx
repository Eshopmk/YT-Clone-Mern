import { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("yt_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("yt_token") || null);

  useEffect(() => {
    if (user) localStorage.setItem("yt_user", JSON.stringify(user));
    else localStorage.removeItem("yt_user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("yt_token", token);
    else localStorage.removeItem("yt_token");
  }, [token]);

  return <AuthCtx.Provider value={{ user, setUser, token, setToken }}>{children}</AuthCtx.Provider>;
}
