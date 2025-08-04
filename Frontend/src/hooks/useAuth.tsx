'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useMutation, useQuery, useApolloClient } from '@apollo/client';
import { LOGIN_MUTATION, ME_QUERY } from '@/lib/graphql/queries';
import { toast } from 'react-hot-toast';

interface User {
  userId: number;
  fullName: string;
  email: string;
  contact: string;
  roleId: number;
  status: string;
  gender?: string;
  role?: {
    roleId: number;
    roleName: string;
  };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const client = useApolloClient();

  // GraphQL mutations and queries
  const [loginMutation] = useMutation(LOGIN_MUTATION, {
  onCompleted: (data) => {
    const { token, user } = data.login;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', user.role?.roleName || 'user');
    setUser(user); // ✅ Correct
  },
  onError: (error) => {
    console.error('Login error:', error);
    toast.error('Login failed: ' + error.message);
    setUser(null); // ✅ Correct
  },
});

 const isClient = typeof window !== 'undefined';

const { data: meData, loading: meLoading } = useQuery(ME_QUERY, {
  skip: !isClient || !localStorage.getItem('token'),
  onCompleted: (data) => {
    if (isClient) {
      setUser(data.me);
      localStorage.setItem('user', JSON.stringify(data.me));
    }
  },

    onError: (error) => {
      console.error('Me query error:', error);
      // Clear invalid token
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');
      
      setUser(null);
    },
  });

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
      }
    }
    
    if (!meLoading) {
      setLoading(false);
    }
  }, [meLoading]);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await loginMutation({
        variables: { email, password },
      });
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    setUser(null);
    
    // Clear Apollo Client cache
    client.clearStore();
    
    // Redirect to login
    window.location.href = '/login';
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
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
