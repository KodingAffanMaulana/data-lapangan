'use client';

import LogoutButton from '@/components/LogoutButton';
import Link from 'next/link';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';

const pieData = [
  { name: 'Selesai', value: 35 },
  { name: 'Dalam Progress', value: 50 },
  { name: 'Belum Dikerjakan', value: 15 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

const paketProgress = [
  {
    nama: 'Peningkatan Jalan STA 0+000 - 1+500',
    data: [
      { bulan: 'Jan', rencana: 10, realisasi: 8 },
      { bulan: 'Feb', rencana: 20, realisasi: 18 },
      { bulan: 'Mar', rencana: 35, realisasi: 30 },
      { bulan: 'Apr', rencana: 50, realisasi: 47 },
      { bulan: 'Mei', rencana: 70, realisasi: 65 },
      { bulan: 'Jun', rencana: 100, realisasi: 95 },
    ],
  },
  {
    nama: 'Drainase Segmen 2',
    data: [
      { bulan: 'Jan', rencana: 5, realisasi: 5 },
      { bulan: 'Feb', rencana: 15, realisasi: 12 },
      { bulan: 'Mar', rencana: 30, realisasi: 25 },
      { bulan: 'Apr', rencana: 45, realisasi: 40 },
      { bulan: 'Mei', rencana: 70, realisasi: 60 },
      { bulan: 'Jun', rencana: 100, realisasi: 88 },
    ],
  },
  {
    nama: 'Rigid Beton Ruas Lempasing',
    data: [
      { bulan: 'Jan', rencana: 8, realisasi: 6 },
      { bulan: 'Feb', rencana: 18, realisasi: 14 },
      { bulan: 'Mar', rencana: 32, realisasi: 28 },
      { bulan: 'Apr', rencana: 50, realisasi: 43 },
      { bulan: 'Mei', rencana: 75, realisasi: 65 },
      { bulan: 'Jun', rencana: 100, realisasi: 90 },
    ],
  },
];

export default function MonitoringRuasPage() {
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
          <h1 className="text-2xl font-bold text-slate-900">
            Monitoring Ruas Lempasing - Padang Cermin
          </h1>
          <p className="text-slate-600">Monitoring progres seluruh paket pekerjaan dalam ruas</p>
        </div>

        {/* PIE CHART BESAR */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Progress Keseluruhan Ruas</h2>

          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={130} dataKey="value" label>
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* KURVA PER PAKET */}
        {paketProgress.map((paket, index) => (
          <div key={index} className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold">Kurva Progress Bulanan — {paket.nama}</h2>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={paket.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bulan" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line dataKey="rencana" stroke="#f59e0b" strokeWidth={3} name="Rencana" />
                  <Line dataKey="realisasi" stroke="#10b981" strokeWidth={3} name="Realisasi" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
