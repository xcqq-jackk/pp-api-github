import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import apiClient, { setAuthToken } from '../services/apiClient';

const AuthContext = createContext(null);

const loadStoredUser = () => {
  try {
    const raw = localStorage.getItem('portfolio_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadStoredUser);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setAuthToken(user?.token || null);
  }, [user]);

  const persistUser = (data) => {
    setUser(data);
    if (data) {
      localStorage.setItem('portfolio_user', JSON.stringify(data));
    } else {
      localStorage.removeItem('portfolio_user');
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.post('/users/login', credentials);
      persistUser(data);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.post('/users/register', payload);
      persistUser(data);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    persistUser(null);
    setAuthToken(null);
  };

  const value = useMemo(
    () => ({ user, loading, error, login, logout, register }),
    [user, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
