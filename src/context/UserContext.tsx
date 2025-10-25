'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface User {
  id: string;
  full_name: string;
  is_admin: boolean;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const user_id = localStorage.getItem('user_id');
    const full_name = localStorage.getItem('user_name');
    const is_admin = localStorage.getItem('is_admin') === 'true'; // convertimos a boolean

    if (user_id && full_name) {
      setUser({ id: user_id, full_name, is_admin });
    } else if (
      pathname !== '/' &&
      pathname !== '/login' &&
      pathname !== '/register'
    ) {
      router.push('/login');
    }

    setIsLoading(false);
  }, [pathname, router]);

  const logout = () => {
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_name');
    localStorage.removeItem('is_admin');
    setUser(null);
    router.push('/login');
  };

  if (isLoading) {
    return <p>Cargando...</p>;
  }

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser debe usarse dentro de UserProvider');
  return context;
};