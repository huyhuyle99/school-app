
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  user: any; // Replace 'any' with your user type
  login: (credentials: any) => void; // Replace 'any' with your credentials type
  logout: () => void;
  register: (userInfo: any) => void; // Replace 'any' with your user info type
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<any>(null); // Replace 'any' with your user type

  const login = (credentials: any) => {
    // Fake auth logic
    if (credentials.email && credentials.password) {
      setUser({ email: credentials.email });
    }
  };

  const logout = () => {
    setUser(null);
  };

  const register = (userInfo: any) => {
    // Fake registration logic
    console.log('Registered user:', userInfo);
  };

  const value = {
    user,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
