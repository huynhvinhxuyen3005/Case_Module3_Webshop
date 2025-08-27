
import { createContext, useContext, useEffect, useState } from 'react';
import * as auth from '../services/authService';
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('auth_user');
    return raw ? JSON.parse(raw) : null;
  });
  useEffect(() => {
    if (user) localStorage.setItem('auth_user', JSON.stringify(user));
    else localStorage.removeItem('auth_user');
  }, [user]);
  const login = async (username, password) => {
    const u = await auth.login(username, password);
    setUser(u);
    return u;
  };
  const register = async (payload) => auth.register(payload);
  const logout = () => setUser(null);
  const updateProfile = async (payload) => {
    const updated = await auth.updateProfile(user.id, payload);
    setUser(updated);
  };
  return (
    <Ctx.Provider value={{ user, login, logout, register, updateProfile }}>
      {children}
    </Ctx.Provider>
  );
}
