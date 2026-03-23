'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { StoredAuth } from '@/app/types/types';
import Avatar from '@/components/profile/Avatar';
import Button from '@/components/ui/Button';
import { clearStoredAuth, getStoredAuth } from '@/lib/storage/auth-storage';

export default function ProfileCard() {
  const router = useRouter();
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

  function handleLogout() {
    clearStoredAuth();
    router.push('/login');
  }

  if (!isReady || !auth) {
    return (
      <section className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm text-slate-600">Loading profile...</p>
      </section>
    );
  }

  return (
    <section className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar name={auth.user.name} avatar={auth.user.avatar} />

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {auth.user.name}
            </h1>
            <p className="text-sm text-slate-600 sm:text-base">{auth.user.email}</p>
            <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {auth.user.venueManager ? 'Venue Manager' : 'Customer account'}
            </p>
          </div>
        </div>

        <Button onClick={handleLogout}>Logout</Button>
      </div>

      <div className="mt-8 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">
        <article className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Access token</h2>
          <p className="break-all text-sm text-slate-600">
            {auth.accessToken ? `${auth.accessToken.slice(0, 28)}...` : 'Missing'}
          </p>
        </article>

        <article className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">API key</h2>
          <p className="break-all text-sm text-slate-600">
            {auth.apiKey ? `${auth.apiKey.slice(0, 18)}...` : 'Not created or unavailable'}
          </p>
        </article>
      </div>

      <div className="mt-6">
        <Link href="/login" className="text-sm font-medium text-slate-900 underline underline-offset-4">
          Back to login
        </Link>
      </div>
    </section>
  );
}
