'use client';

import LogoutButton from '@/components/LogoutButton';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

const divisiDetailData: Record<
  string,
  {
    nama: string;
    items: {
      nama: string;
      progress: {
        bulan: string;
        rencana: number;
        realisasi: number;
      }[];
    }[];
  }
> = {
  'divisi-1-umum': {
    nama: 'DIV 1. UMUM',
    items: [
      {
        nama: 'Mobilisasi',
        progress: [
          { bulan: 'Jan', rencana: 10, realisasi: 8 },
          { bulan: 'Feb', rencana: 25, realisasi: 22 },
          { bulan: 'Mar', rencana: 40, realisasi: 38 },
          { bulan: 'Apr', rencana: 60, realisasi: 55 },
          { bulan: 'Mei', rencana: 80, realisasi: 75 },
          { bulan: 'Jun', rencana: 100, realisasi: 95 },
        ],
      },
      {
        nama: 'Manajemen dan Keselamatan Lalu Lintas',
        progress: [
          { bulan: 'Jan', rencana: 5, realisasi: 5 },
          { bulan: 'Feb', rencana: 15, realisasi: 12 },
          { bulan: 'Mar', rencana: 35, realisasi: 30 },
          { bulan: 'Apr', rencana: 55, realisasi: 48 },
          { bulan: 'Mei', rencana: 75, realisasi: 70 },
          { bulan: 'Jun', rencana: 100, realisasi: 90 },
        ],
      },
    ],
  },

  'divisi-2-drainase': {
    nama: 'DIV 2. DRAINASE',
    items: [
      {
        nama: 'Galian Drainase',
        progress: [
          { bulan: 'Jan', rencana: 8, realisasi: 6 },
          { bulan: 'Feb', rencana: 20, realisasi: 17 },
          { bulan: 'Mar', rencana: 35, realisasi: 30 },
          { bulan: 'Apr', rencana: 55, realisasi: 48 },
          { bulan: 'Mei', rencana: 75, realisasi: 68 },
          { bulan: 'Jun', rencana: 100, realisasi: 92 },
        ],
      },
      {
        nama: 'Pasangan Batu dengan Mortar',
        progress: [
          { bulan: 'Jan', rencana: 5, realisasi: 4 },
          { bulan: 'Feb', rencana: 15, realisasi: 12 },
          { bulan: 'Mar', rencana: 30, realisasi: 26 },
          { bulan: 'Apr', rencana: 50, realisasi: 44 },
          { bulan: 'Mei', rencana: 75, realisasi: 69 },
          { bulan: 'Jun', rencana: 100, realisasi: 91 },
        ],
      },
    ],
  },
};

export default function MonitoringDivisiPage() {
  const params = useParams();
  const slug = String(params.slug);

  const divisi = divisiDetailData[slug];

  if (!divisi) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-600">
        Data divisi tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-7 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between rounded-2xl bg-blue-200 p-3">
          <Link
            href="/dashboard"
            className="rounded-xl bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-400">
            ← Kembali ke Dashboard
          </Link>

          <LogoutButton />
        </div>

        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Detail Monitoring {divisi.nama}</h1>
          <p className="text-slate-600">Progress bulanan per item pekerjaan dalam divisi</p>
        </div>

        {/* GRAFIK PER ITEM */}
        {divisi.items.map((item, index) => (
          <div key={index} className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-900">{item.nama}</h2>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={item.progress}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bulan" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="rencana"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    name="Rencana"
                  />
                  <Line
                    type="monotone"
                    dataKey="realisasi"
                    stroke="#10b981"
                    strokeWidth={3}
                    name="Realisasi"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
