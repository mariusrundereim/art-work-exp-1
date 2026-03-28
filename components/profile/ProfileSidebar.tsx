'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { StoredAuth } from '@/app/types/types';
import Avatar from '@/components/profile/Avatar';
import { getStoredAuth } from '@/lib/storage/auth-storage';
import { cn } from '@/lib/utils/cn';

const NAV_LINKS = [
  { href: '/profile', label: 'Overview' },
  { href: '/profile/artworks', label: 'Manage Artworks' },
];

export default function ProfileSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [auth, setAuth] = useState<StoredAuth | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedAuth = getStoredAuth();
    if (!storedAuth?.accessToken) {
      router.replace('/login');
      return;
    }
    setAuth(storedAuth);
    setIsReady(true);
  }, [router]);

  if (!isReady || !auth) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-3 text-center">
          <Avatar name={auth.user.name} avatar={auth.user.avatar} />
          <div>
            <h2 className="font-semibold text-slate-900">{auth.user.name}</h2>
            <p className="mt-0.5 text-sm text-slate-500">{auth.user.email}</p>
            <span className="mt-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {auth.user.venueManager ? 'Venue Manager' : 'Customer'}
            </span>
          </div>
        </div>
      </div>

      <nav className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
        <ul className="flex flex-row gap-1 lg:flex-col">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="flex-1 lg:flex-none">
                <Link
                  href={link.href}
                  className={cn(
                    'flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition lg:justify-start',
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
