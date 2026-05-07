import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('luxury_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('luxury_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('luxury_user');
    }
  }, [user]);

  const login = (email, password) => {
    // Mock login - accept any non-empty credentials
    if (email && password) {
      const mockUser = {
        name: email.split('@')[0],
        email: email,
        id: 'user-' + Date.now()
      };
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    // Mock signup
    if (name && email && password) {
      const mockUser = {
        name,
        email,
        id: 'user-' + Date.now()
      };
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
