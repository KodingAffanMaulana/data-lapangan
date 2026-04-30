'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import LogoutButton from '@/components/LogoutButton';
import Image from 'next/image';

type Role = 'admin' | 'user' | null;

const ruasList = [
  { name: 'Lempasing - Padang Cermin', slug: 'lempasing-padang-cermin', paket: 3 },
  { name: 'Kota Agung - Wonosobo', slug: 'kota-agung-wonosobo', paket: 5 },
  { name: 'Metro - Trimurjo', slug: 'metro-trimurjo', paket: 4 },
  { name: 'Gedong Tataan - Kedondong', slug: 'gedong-tataan-kedondong', paket: 2 },
  { name: 'Pringsewu - Pardasuka', slug: 'pringsewu-pardasuka', paket: 3 },
  { name: 'Sukadana - Labuhan Maringgai', slug: 'sukadana-labuhan-maringgai', paket: 4 },
  { name: 'Kotabumi - Bukit Kemuning', slug: 'kotabumi-bukit-kemuning', paket: 2 },
  { name: 'Liwa - Krui', slug: 'liwa-krui', paket: 3 },
  { name: 'Menggala - Rawajitu', slug: 'menggala-rawajitu', paket: 5 },
  { name: 'Bandar Jaya - Gunung Sugih', slug: 'bandar-jaya-gunung-sugih', paket: 4 },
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
                Daftar ruas jalan dan jumlah paket pekerjaan.
              </p>
            </div>

            <div className="flex gap-2">
              <Badge label="Total Ruas" value={`${ruasList.length}`} color="blue" />
              <Badge label="Status" value="Aktif" color="green" />
            </div>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-hidden rounded-2xl border shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-orange-700 text-white">
                    <Th>No</Th>
                    <Th>Nama Ruas Jalan</Th>
                    <Th>Jumlah Paket Pekerjaan</Th>
                    <Th>Aksi</Th>
                  </tr>
                </thead>

                <tbody>
                  {ruasList.map((ruas, index) => (
                    <tr
                      key={ruas.slug}
                      className="border-b bg-white hover:bg-slate-50 last:border-0">
                      <Td>{index + 1}</Td>
                      <Td>{ruas.name}</Td>
                      <Td>{ruas.paket} Paket</Td>
                      <Td>
                        <Link
                          href={`/monitoring-ruas/${ruas.slug}`}
                          className="rounded-lg bg-blue-500 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600">
                          Detail
                        </Link>
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-3 text-left font-semibold">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-3 text-slate-700">{children}</td>;
}
