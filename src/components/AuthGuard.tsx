'use client';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const PUBLIC_ROUTES = ['/', '/login', '/register'];

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const userId = localStorage.getItem('user_id');
    const isAdmin = localStorage.getItem('is_admin') === 'true';
    const isPublic = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));

    // Si no está logeado y la ruta no es pública → redirige al login
    if (!userId && !isPublic) {
      router.replace('/login');
      return;
    }

    // Si intenta entrar a rutas de admin sin ser admin → redirige al home
    if (pathname.startsWith('/admin') && !isAdmin) {
      router.replace('/');
      return;
    }
  }, [pathname, router]);

  return <>{children}</>;
};

export default AuthGuard;