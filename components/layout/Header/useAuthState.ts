'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { StoredAuth } from '@/app/types/types';
import { getStoredAuth } from '@/lib/storage/auth-storage';

export function useAuthState() {
  const pathname = usePathname();
  const [auth, setAuth] = useState<StoredAuth | null>(null);

  useEffect(() => {
    function syncAuth() {
      setAuth(getStoredAuth());
    }

    syncAuth();

    window.addEventListener('storage', syncAuth);
    window.addEventListener('focus', syncAuth);

    return () => {
      window.removeEventListener('storage', syncAuth);
      window.removeEventListener('focus', syncAuth);
    };
  }, [pathname]);

  return {
    auth,
    isLoggedIn: Boolean(auth?.accessToken),
  };
}
