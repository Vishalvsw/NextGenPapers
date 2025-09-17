
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in local storage
    try {
      const storedUser = localStorage.getItem('scholarly-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('scholarly-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, role: UserRole) => {
    // First, try to find an existing user by email. This is the standard login path
    // and correctly handles users who have just registered.
    let foundUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    // If no user is found by email, fall back to the demo behavior: find the first
    // user with the selected role. This supports the demo login on the Login page.
    if (!foundUser) {
        foundUser = mockUsers.find(u => u.role === role);
    }

    if (foundUser) {
        // Ensure the email in the context is the one provided, which is important
        // for the demo login case where a random email is used.
        const loggedInUser = { ...foundUser, email: email };
        setUser(loggedInUser);
        localStorage.setItem('scholarly-user', JSON.stringify(loggedInUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('scholarly-user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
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
