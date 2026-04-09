import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('wanderlust_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('wanderlust_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, message: 'Invalid credentials' };
    const userData = { email: found.email, name: found.name, role: found.role, subscribed: found.subscribed };
    setUser(userData);
    localStorage.setItem('wanderlust_user', JSON.stringify(userData));
    return { success: true };
  };

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('wanderlust_users') || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = { name, email, password, role: 'user', subscribed: false };
    users.push(newUser);
    localStorage.setItem('wanderlust_users', JSON.stringify(users));
    const userData = { email, name, role: 'user', subscribed: false };
    setUser(userData);
    localStorage.setItem('wanderlust_user', JSON.stringify(userData));
    return { success: true };
  };

  const subscribe = () => {
    if (!user) return;
    const updated = { ...user, subscribed: true };
    setUser(updated);
    localStorage.setItem('wanderlust_user', JSON.stringify(updated));
    const users = JSON.parse(localStorage.getItem('wanderlust_users') || '[]');
    const idx = users.findIndex(u => u.email === user.email);
    if (idx !== -1) {
      users[idx].subscribed = true;
      localStorage.setItem('wanderlust_users', JSON.stringify(users));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wanderlust_user');
  };

  const isAdmin = user?.role === 'admin';
  const isSubscribed = user?.subscribed === true;

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, subscribe, isAdmin, isSubscribed }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// Initialize admin account
export function initializeAdmin() {
  const users = JSON.parse(localStorage.getItem('wanderlust_users') || '[]');
  if (!users.find(u => u.role === 'admin')) {
    users.push({
      name: 'Admin',
      email: 'admin@wanderlust.com',
      password: 'admin123',
      role: 'admin',
      subscribed: true,
    });
    localStorage.setItem('wanderlust_users', JSON.stringify(users));
  }
}
