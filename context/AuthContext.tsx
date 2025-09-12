import React, { createContext, useState, ReactNode } from 'react';
import { User, Role } from '../types';
import { mockUsers } from '../services/mockApi';

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
  updateUserProfile: (updatedData: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: Role) => {
    const userToLogin = mockUsers.find(u => u.role === role);
    if (userToLogin) {
      setUser(userToLogin);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const updateUserProfile = (updatedData: Partial<User>) => {
    setUser(currentUser => {
        if (!currentUser) return null;
        
        const updatedUser = { ...currentUser, ...updatedData };
        
        // Also update the master list so the change persists during the session for this user role
        const userIndex = mockUsers.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            mockUsers[userIndex] = updatedUser as User;
        }
        
        return updatedUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
