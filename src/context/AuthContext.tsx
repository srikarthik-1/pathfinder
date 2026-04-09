import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export interface User {
  id: string;
  name: string;
  email: string;
  hasCompletedOnboarding: boolean;
  education?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  signup: (name: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  completeOnboarding: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Simulate session check on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('pathfinder_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const users = JSON.parse(localStorage.getItem('pathfinder_users_db') || '[]');
      const existingUser = users.find((u: any) => u.email === email);

      if (!existingUser && password) {
        throw new Error('Invalid email or password');
      }

      let loggedInUser = existingUser;
      if (!existingUser && !password) {
        loggedInUser = {
          id: Math.random().toString(36).substring(2, 9),
          name: email.split('@')[0],
          email,
          hasCompletedOnboarding: false,
          education: 'Not specified'
        };
        users.push(loggedInUser);
        localStorage.setItem('pathfinder_users_db', JSON.stringify(users));
      }

      setUser(loggedInUser);
      localStorage.setItem('pathfinder_user', JSON.stringify(loggedInUser));

      if (loggedInUser.hasCompletedOnboarding) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password?: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const users = JSON.parse(localStorage.getItem('pathfinder_users_db') || '[]');
      if (users.some((u: any) => u.email === email)) {
        throw new Error('Email already in use');
      }

      const newUser: User = {
        id: Math.random().toString(36).substring(2, 9),
        name,
        email,
        hasCompletedOnboarding: false,
        education: 'Not specified'
      };

      users.push(newUser);
      localStorage.setItem('pathfinder_users_db', JSON.stringify(users));
      setUser(newUser);
      localStorage.setItem('pathfinder_user', JSON.stringify(newUser));
      navigate('/onboarding');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pathfinder_user');
    navigate('/login');
  };

  const completeOnboarding = () => {
    if (user) {
      const updatedUser = { ...user, hasCompletedOnboarding: true };
      setUser(updatedUser);
      localStorage.setItem('pathfinder_user', JSON.stringify(updatedUser));
      
      const users = JSON.parse(localStorage.getItem('pathfinder_users_db') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('pathfinder_users_db', JSON.stringify(users));
      }
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    if (user) {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('pathfinder_user', JSON.stringify(updatedUser));
      
      const users = JSON.parse(localStorage.getItem('pathfinder_users_db') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('pathfinder_users_db', JSON.stringify(users));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, completeOnboarding, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
