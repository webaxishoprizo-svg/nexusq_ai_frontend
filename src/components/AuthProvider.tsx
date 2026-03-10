import { createContext, useContext, useEffect, useState } from "react";
import { authApi, usersApi } from "@/api";

interface User {
  id: string;
  email: string;
  full_name?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => { },
  signOut: () => { },
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      // Development Bypass Logic
      const isDev = import.meta.env.DEV;
      const bypass = import.meta.env.VITE_DEV_BYPASS === 'true';

      if (isDev && bypass) {
        const devUser = { id: 'dev-id', email: 'dev@example.com', full_name: 'Lead Engine Developer' };
        setUser(devUser);
        setLoading(false);
        return;
      }

      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Verify token and get user profile
          const userData = await usersApi.getMe();
          setUser(userData);
        } catch (error) {
          console.error("Auth initialization failed:", error);
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (token: string) => {
    localStorage.setItem('token', token);
    try {
      const userData = await usersApi.getMe();
      setUser(userData);
    } catch (error) {
      console.error("Failed to fetch user after login:", error);
      signOut();
    }
  };

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
