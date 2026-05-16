"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { User, UserState } from "@/lib/types";
import { demoUsers } from "@/lib/dummy-data";

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (state: UserState) => void;
  logout: () => void;
  switchState: (state: UserState) => void;
  updateUser: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (state: UserState) => {
    setUser({ ...demoUsers[state] });
  };

  const logout = () => {
    setUser(null);
  };

  const switchState = (state: UserState) => {
    setUser({ ...demoUsers[state] });
  };

  const updateUser = (updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        switchState,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
