import { useState, useEffect } from "react";
import client from "../api/apiClient";

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      client.get("/auth/me").then((r) => setUser(r.data.user)).catch(() => {
        localStorage.removeItem("accessToken");
        setUser(null);
      });
    }
  }, []);
  return { user, setUser };
}
