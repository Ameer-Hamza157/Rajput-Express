import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(() => {
    try { return JSON.parse(localStorage.getItem('re_user')); } catch { return null; }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('re_token');
    if (token) {
      authAPI.getMe()
        .then(res => setUser(res.data.user))
        .catch(() => { localStorage.removeItem('re_token'); localStorage.removeItem('re_user'); setUser(null); })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    localStorage.setItem('re_token', res.data.token);
    localStorage.setItem('re_user',  JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const register = async data => {
    const res = await authAPI.register(data);
    localStorage.setItem('re_token', res.data.token);
    localStorage.setItem('re_user',  JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('re_token');
    localStorage.removeItem('re_user');
    setUser(null);
  };

  const updateUser = updated => {
    setUser(updated);
    localStorage.setItem('re_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
