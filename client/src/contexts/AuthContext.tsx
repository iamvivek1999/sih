import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { mockAuthAPI, initializeMockAuth } from '../services/mockAuth';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  profile: any;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'industry';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      // Initialize mock auth with demo users
      initializeMockAuth();
      
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          const response = await mockAuthAPI.getProfile();
          setUser(response.data.user);
          setProfile(response.data.profile);
          setToken(storedToken);
        } catch (error) {
          console.error('Auth initialization failed:', error);
          localStorage.removeItem('token');
          setToken(null);
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await mockAuthAPI.login(email, password);
      const { user: userData, profile: profileData, token: authToken } = response.data;
      
      localStorage.setItem('token', authToken);
      localStorage.setItem('current_user_id', userData.id);
      setUser(userData);
      setProfile(profileData);
      setToken(authToken);
    } catch (error) {
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await mockAuthAPI.register(data);
      const { user: userData, token: authToken } = response.data;
      
      localStorage.setItem('token', authToken);
      localStorage.setItem('current_user_id', userData.id);
      setUser(userData);
      setProfile(null);
      setToken(authToken);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('current_user_id');
    localStorage.removeItem('user_role');
    setUser(null);
    setProfile(null);
    setToken(null);
  };

  const value: AuthContextType = {
    user,
    profile,
    token,
    login,
    register,
    logout,
    isLoading,
    isAuthenticated: !!user && !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
