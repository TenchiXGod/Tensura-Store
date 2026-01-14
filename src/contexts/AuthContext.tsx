import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

type AuthContextType = {
  user: any | null;
  loading: boolean;
  role: 'user' | 'admin' | null;
  refreshRole: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, role: null, refreshRole: async () => {} });

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [role, setRole] = useState<'user' | 'admin' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
      if (data?.user) await fetchRole(data.user.id);
      setLoading(false);
    };

    init();

    const { subscription } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) await fetchRole(session.user.id);
      else setRole(null);
    });

    return () => subscription?.unsubscribe();
  }, []);

  const fetchRole = async (uid: string) => {
    const { data, error } = await supabase.from('users').select('role').eq('id', uid).single();
    if (!error && data) {
      setRole(data.role === 'admin' ? 'admin' : 'user');
    } else {
      setRole('user');
    }
  };

  const value = useMemo(() => ({ user, loading, role, refreshRole: async () => (user ? fetchRole(user.id) : Promise.resolve()) }), [user, loading, role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
