import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, User } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock User Data
const MOCK_ADMIN: User = {
  id: 'admin-123',
  name: 'Administrator',
  email: 'admin@gmail.com',
  role: 'admin',
  status: 'active'
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Giả lập check token từ localStorage
    const checkAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token === 'mock_token_secret') {
        setUser(MOCK_ADMIN);
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Giả lập delay mạng
    await new Promise(resolve => setTimeout(resolve, 500));

    if (email === 'admin@gmail.com' && pass === '123456') {
      localStorage.setItem('access_token', 'mock_token_secret');
      setUser(MOCK_ADMIN);
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('access_token');
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};