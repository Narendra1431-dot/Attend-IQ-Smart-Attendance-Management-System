import React, { createContext, useContext, useState, useCallback } from 'react';
import { usersData, demoAccounts } from '@/data/usersData';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student';
  department?: string;
  facultyId?: string;
  rollNumber?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: User['role']) => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const MockAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Find user by email
    const foundUser = usersData.find(u => u.email === email);
    if (!foundUser) return false;

    // Check demo accounts
    const demoAccount = demoAccounts.find(acc => acc.email === email);
    if (!demoAccount || password !== demoAccount.password) return false;

    setUser(foundUser as User);
    localStorage.setItem('user', JSON.stringify(foundUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
  }, []);

  const switchRole = useCallback((role: User['role']) => {
    // For demo purposes, allow role switching by finding a user with that role
    const roleUser = usersData.find(u => u.role === role);
    if (roleUser) {
      setUser(roleUser as User);
      localStorage.setItem('user', JSON.stringify(roleUser));
    }
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, switchRole, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
