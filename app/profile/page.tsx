'use client';

import { useEffect, useState } from 'react';
import type { StoredAuth } from '@/app/types/types';
import { getStoredAuth } from '@/lib/storage/auth-storage';

export default function ProfilePage() {
  const [auth, setAuth] = useState<StoredAuth | null>(null);

  useEffect(() => {
    const stored = getStoredAuth();
    if (stored) setAuth(stored);
  }, []);

  if (!auth) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Loading...</p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Overview</h1>
        <p className="mt-1 text-sm text-slate-500">Your account details and API credentials.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <article className="space-y-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Name</h2>
          <p className="text-sm text-slate-600">{auth.user.name}</p>
        </article>
        <article className="space-y-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Email</h2>
          <p className="text-sm text-slate-600">{auth.user.email}</p>
        </article>
        <article className="space-y-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Account type</h2>
          <p className="text-sm text-slate-600">
            {auth.user.venueManager ? 'Venue Manager' : 'Customer'}
          </p>
        </article>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">API credentials</h2>
        <div className="grid gap-4">
          <article className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">Access token</h3>
            <p className="break-all font-mono text-xs text-slate-500">
              {auth.accessToken
                ? `${auth.accessToken.slice(0, 48)}...`
                : 'Missing'}
            </p>
          </article>
          <article className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">API key</h3>
            <p className="break-all font-mono text-xs text-slate-500">
              {auth.apiKey
                ? `${auth.apiKey.slice(0, 24)}...`
                : 'Not created or unavailable'}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
