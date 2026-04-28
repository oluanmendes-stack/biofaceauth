import React, { createContext, useState, useEffect } from 'react';
import { getCurrentSession, signOut } from '../services/supabase';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  // Verificar sessão ao montar
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Primeiro, tentar recuperar do localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
          setAuthenticated(true);
        }

        // Depois, validar com o servidor
        const session = await getCurrentSession();
        if (session.authenticated) {
          setUser(session.user);
          setAuthenticated(true);
          localStorage.setItem('user', JSON.stringify(session.user));
        } else {
          localStorage.removeItem('user');
          localStorage.removeItem('session');
          setUser(null);
          setAuthenticated(false);
        }
      } catch (error) {
        console.error('Erro ao inicializar autenticação:', error);
        setUser(null);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const logout = async () => {
    try {
      await signOut();
      localStorage.removeItem('user');
      localStorage.removeItem('session');
      setUser(null);
      setAuthenticated(false);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authenticated,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
