import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const validUsers = [
    {
      username: 'admin',
      password: 'admin123',
      userData: {
        name: 'System Administrator',
        email: 'admin@pharmacy.com',
        role: 'admin',
        designation: 'System Administrator',
      },
    },
    {
      username: 'nur',
      password: 'nur1234',
      userData: {
        name: 'Nur',
        email: 'nur@pharmacy.com',
        role: 'employee',
        designation: 'Executive',
      },
    },
  ];

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');

    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const matched = validUsers.find(u => u.email === email && u.password === password);

    if (matched) {
      const token = btoa(`${email}:${Date.now()}`);
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(matched.userData));
      setIsAuthenticated(true);
      setUser(matched.userData);
      return { success: true };
    } else {
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setUser(null);
  };

  const value = {
    isAuthenticated,
    user,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
