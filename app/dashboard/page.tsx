'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import LogoutButton from '@/components/LogoutButton';
import Image from 'next/image';

type Role = 'admin' | 'user' | null;

const ruasList = [
  {
    name: 'Lempasing - Padang Cermin',
    slug: 'lempasing-padang-cermin',
    paket: 3,
    status: 'Warning',
  },
  {
    name: 'Kota Agung - Wonosobo',
    slug: 'kota-agung-wonosobo',
    paket: 5,
    status: 'On Track',
  },
  {
    name: 'Metro - Trimurjo',
    slug: 'metro-trimurjo',
    paket: 4,
    status: 'Critical',
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>(null);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push('/login');
        router.refresh();
        return;
      }

      setEmail(data.user.email ?? null);

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      setRole((profile?.role as Role) ?? null);
    })();
  }, [router]);

  if (!email) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-amber-100 to-orange-200">
      {/* Header */}
      <header className="border-b bg-gradient-to-r from-orange-500 to-amber-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo"
              width={120}
              height={120}
              className="object-contain"
              priority
            />

            <div>
              <h1 className="text-lg font-bold text-white">DATA LAPANGAN</h1>
              <p className="text-xs text-orange-100">Monitoring Progres Pekerjaan</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border bg-white/90 px-3 py-1 text-sm text-slate-700 sm:inline-flex">
              {email}
            </span>

            <span className="rounded-full border bg-white px-4 py-1 text-sm text-slate-700">
              Role:
              <span className="ml-1 font-semibold text-slate-900">{role ?? '-'}</span>
            </span>

            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-4 py-7">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Dashboard Monitoring Ruas</h2>
              <p className="text-sm text-slate-600">
                Pilih ruas untuk melihat progres bulanan paket pekerjaan.
              </p>
            </div>

            <div className="flex gap-2">
              <Badge label="Total Ruas" value={`${ruasList.length}`} color="blue" />
              <Badge label="Status" value="Aktif" color="green" />
            </div>
          </div>

          {/* List Ruas */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ruasList.map((ruas) => (
              <Link key={ruas.slug} href={`/monitoring-ruas/${ruas.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:bg-amber-50 hover:shadow-md">
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[40px] bg-gradient-to-br from-emerald-500 to-teal-500 opacity-15" />

                  <p className="text-sm text-slate-500">Ruas Jalan</p>

                  <h3 className="mt-1 text-lg font-bold text-slate-900">{ruas.name}</h3>

                  <p className="mt-3 text-sm text-slate-600">{ruas.paket} Paket Pekerjaan</p>

                  <div className="mt-4 flex items-center justify-between">
                    <StatusBadge status={ruas.status} />
                    <span className="text-sm font-semibold text-slate-900 group-hover:translate-x-1 transition">
                      Buka →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function Badge({ label, value, color }: { label: string; value: string; color: 'green' | 'blue' }) {
  const cls =
    color === 'green'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : 'bg-blue-50 text-blue-800 border-blue-200';

  return (
    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${cls}`}>
      {label}: {value}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === 'On Track'
      ? 'bg-green-100 text-green-700'
      : status === 'Warning'
        ? 'bg-yellow-100 text-yellow-700'
        : 'bg-red-100 text-red-700';

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>{status}</span>;
}
