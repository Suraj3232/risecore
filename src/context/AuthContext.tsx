import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminUser {
  email: string;
  role: 'admin';
  token: string;
}

interface AuthContextType {
  user: AdminUser | null;
  isAdmin: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_STORAGE_KEY = 'risecore_admin_token';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem(ADMIN_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Connect to backend verification
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });

      if (res.ok) {
        const data = await res.json();
        const adminUser: AdminUser = { email: data.email, role: 'admin', token: data.token };
        setUser(adminUser);
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminUser));
        return { success: true };
      } else {
        const err = await res.json().catch(() => ({ message: 'Invalid credentials' }));
        return { success: false, error: err.message || 'Authentication failed' };
      }
    } catch {
      // Fallback dev check if offline
      if (email === 'admin@risecore.in' && pass === 'RiseCore@2026') {
        const adminUser: AdminUser = { email, role: 'admin', token: 'mock_jwt_token_admin_2026' };
        setUser(adminUser);
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminUser));
        return { success: true };
      }
      return { success: false, error: 'Invalid admin credentials or server offline.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin: !!user && user.role === 'admin',
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

