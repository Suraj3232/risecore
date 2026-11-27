import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { apiUrl } from '../services/api';
import { UserProfile, UserRole } from '../types';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  token: string;
  isLegacy?: boolean;
}

interface AuthResult {
  success: boolean;
  role?: UserRole;
  requiresEmailConfirmation?: boolean;
  error?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  authLoading: boolean;
  signIn: (
    email: string,
    password: string,
    options?: { allowLegacyFallback?: boolean }
  ) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<UserProfile | null>;
  // Backward-compatible aliases
  login: (email: string, pass: string) => Promise<AuthResult>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LEGACY_STORAGE_KEY = 'risecore_admin_token';

/**
 * Resolves the authoritative user role from the backend (/api/auth/me) or
 * directly from Supabase public.profiles (never trusts client-supplied role).
 */
async function fetchAuthoritativeProfile(session: Session): Promise<UserProfile | null> {
  try {
    const res = await fetch(apiUrl('/auth/me'), {
      headers: { Authorization: `Bearer ${session.access_token}` },
    });
    if (res.ok) {
      return (await res.json()) as UserProfile;
    }
  } catch {
    // Fallback to direct Supabase RLS read if backend API is temporarily unreachable
  }

  if (supabase) {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, role, created_at, updated_at')
      .eq('id', session.user.id)
      .maybeSingle();

    if (!error && data) {
      return {
        id: data.id,
        email: data.email,
        role: data.role as UserRole,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };
    }
  }

  return null;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  const syncFromSession = useCallback(async (session: Session | null): Promise<UserProfile | null> => {
    if (!session || !session.user) {
      setUser(null);
      setProfile(null);
      return null;
    }

    const resolvedProfile = await fetchAuthoritativeProfile(session);
    const role: UserRole = resolvedProfile?.role === 'admin' ? 'admin' : 'customer';
    const email = resolvedProfile?.email || session.user.email || '';

    setProfile(
      resolvedProfile || {
        id: session.user.id,
        email,
        role,
        createdAt: session.user.created_at || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    );

    setUser({
      id: session.user.id,
      email,
      role,
      token: session.access_token,
    });

    // Clear any leftover legacy session once Supabase session is active
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }

    return resolvedProfile;
  }, []);

  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      try {
        if (isSupabaseConfigured && supabase) {
          const {
            data: { session },
          } = await supabase.auth.getSession();
          if (session && isMounted) {
            await syncFromSession(session);
            if (isMounted) setAuthLoading(false);
            return;
          }
        }

        // Check legacy token only if no Supabase session exists
        try {
          const savedLegacy = localStorage.getItem(LEGACY_STORAGE_KEY);
          if (savedLegacy && isMounted) {
            const parsed = JSON.parse(savedLegacy);
            if (parsed?.email && parsed?.token && parsed?.role === 'admin') {
              setUser({
                id: 'legacy-admin',
                email: parsed.email,
                role: 'admin',
                token: parsed.token,
                isLegacy: true,
              });
            }
          }
        } catch {
          // Ignore malformed storage
        }
      } finally {
        if (isMounted) setAuthLoading(false);
      }
    };

    init();

    let subscription: { unsubscribe: () => void } | null = null;
    if (isSupabaseConfigured && supabase) {
      const { data } = supabase.auth.onAuthStateChange(async (_event, session) => {
        if (!isMounted) return;
        await syncFromSession(session);
        if (isMounted) setAuthLoading(false);
      });
      subscription = data.subscription;
    }

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, [syncFromSession]);

  const tryLegacyBackendLogin = async (email: string, password: string): Promise<AuthResult> => {
    try {
      const res = await fetch(apiUrl('/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        return {
          success: false,
          error: `Authentication service unavailable (HTTP ${res.status}).`,
        };
      }

      const data = await res.json();
      if (res.ok && data.token) {
        const legacyUser: AuthUser = {
          id: 'legacy-admin',
          email: data.email,
          role: 'admin',
          token: data.token,
          isLegacy: true,
        };
        setUser(legacyUser);
        setProfile(null);
        localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(legacyUser));
        return { success: true, role: 'admin' };
      }
      return { success: false, error: data.message || 'Invalid credentials' };
    } catch {
      return { success: false, error: 'Unable to reach authentication service.' };
    }
  };

  const signIn = async (
    email: string,
    password: string,
    options?: { allowLegacyFallback?: boolean }
  ): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (!error && data.session) {
        const resolved = await syncFromSession(data.session);
        return {
          success: true,
          role: resolved?.role || 'customer',
        };
      }

      if (options?.allowLegacyFallback) {
        const legacyAttempt = await tryLegacyBackendLogin(cleanEmail, password);
        if (legacyAttempt.success) return legacyAttempt;
      }

      return {
        success: false,
        error: error?.message || 'Invalid email or password.',
      };
    }

    if (options?.allowLegacyFallback) {
      return await tryLegacyBackendLogin(cleanEmail, password);
    }

    return {
      success: false,
      error: 'Supabase authentication is not configured yet.',
    };
  };

  const signUp = async (email: string, password: string): Promise<AuthResult> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error: 'Supabase authentication is not configured yet.',
      };
    }

    const cleanEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (data.session) {
      const resolved = await syncFromSession(data.session);
      return {
        success: true,
        role: resolved?.role || 'customer',
      };
    }

    return {
      success: true,
      role: 'customer',
      requiresEmailConfirmation: true,
    };
  };

  const signOut = async (): Promise<void> => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut().catch(() => null);
    }
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async (): Promise<UserProfile | null> => {
    if (!isSupabaseConfigured || !supabase) return null;
    const { data } = await supabase.auth.refreshSession();
    const activeSession = data.session || (await supabase.auth.getSession()).data.session;
    return await syncFromSession(activeSession);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        authLoading,
        signIn,
        signUp,
        signOut,
        refreshProfile,
        login: (email, pass) => signIn(email, pass, { allowLegacyFallback: true }),
        logout: () => {
          void signOut();
        },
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
