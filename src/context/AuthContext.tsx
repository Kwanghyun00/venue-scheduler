'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User, users } from '@/lib/users';
import { Role } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  login: (userId: string) => void;
  logout: () => void;
  // 현재 UI가 어떤 역할의 관점으로 보여지는지를 나타냅니다.
  currentViewRole: Role; 
  // UI 관점 역할을 변경하는 함수입니다.
  switchViewRole: () => void; 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  // 기본 보기 모드는 'organizer' (기획자)로 설정합니다.
  const [currentViewRole, setCurrentViewRole] = useState<Role>('organizer');

  const login = (userId: string) => {
    const foundUser = users.find((u) => u.id === userId);
    if (foundUser) {
      setUser(foundUser);
      // 사용자의 실제 역할에 따라 초기 보기 모드를 설정할 수도 있습니다.
      // 예: if (foundUser.role === 'OWNER') setCurrentViewRole('manager');
    }
  };

  const logout = () => {
    setUser(null);
  };

  const switchViewRole = () => {
    setCurrentViewRole((prevRole) => (prevRole === 'organizer' ? 'manager' : 'organizer'));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, currentViewRole, switchViewRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
