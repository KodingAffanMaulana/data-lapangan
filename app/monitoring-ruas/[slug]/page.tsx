'use client';

import LogoutButton from '@/components/LogoutButton';
import Link from 'next/link';
import { useParams } from 'next/navigation';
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
];

const divisiData = [
  {
    nama: 'DIV 1. UMUM',
    uraian: 'Mobilisasi, Manajemen dan Keselamatan Lalu Lintas',
    bulan: '78%',
    slug: 'divisi-1-umum',
  },
  {
    nama: 'DIV 2. DRAINASE',
    uraian: 'Galian Drainase, Pasangan Batu dengan Mortar',
    bulan: '64%',
    slug: 'divisi-2-drainase',
  },
  {
    nama: 'DIV 3. PEKERJAAN TANAH DAN GEOSINTETIK',
    uraian: 'Galian Biasa, Galian Perkerasan, Penyiapan Badan Jalan',
    bulan: '55%',
    slug: 'divisi-3-pekerjaan-tanah',
  },
  {
    nama: 'DIV 4. PEKERJAAN PREVENTIF',
    uraian: '-',
    bulan: '0%',
    slug: 'divisi-4-preventif',
  },
  {
    nama: 'DIV 5. PERKERASAN BERBUTIR',
    uraian: 'Lapis Pondasi Agregat Kelas A/B',
    bulan: '48%',
    slug: 'divisi-5-perkerasan-berbutir',
  },
  {
    nama: 'DIV 6. PERKERASAN BERASPAL',
    uraian: 'AC-WC, AC-BC, Lapis Perekat, Lapis Resap',
    bulan: '35%',
    slug: 'divisi-6-perkerasan-beraspal',
  },
  {
    nama: 'DIV 7. STRUKTUR',
    uraian: 'Beton Struktur, Pasangan Batu',
    bulan: '70%',
    slug: 'divisi-7-struktur',
  },
  {
    nama: 'DIV 8. REHABILITASI JEMBATAN',
    uraian: '-',
    bulan: '0%',
    slug: 'divisi-8-rehabilitasi-jembatan',
  },
  {
    nama: 'DIV 9. PEKERJAAN HARIAN',
    uraian: 'Pekerjaan Harian',
    bulan: '80%',
    slug: 'divisi-9-pekerjaan-harian',
  },
  {
    nama: 'DIV 10. PEKERJAAN LAIN-LAIN',
    uraian: 'Pemeliharaan Rutin dan Pekerjaan Lainnya',
    bulan: '25%',
    slug: 'divisi-10-lain-lain',
  },
];

export default function MonitoringRuasPage() {
  const params = useParams();
  const slug = params.slug;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-7 space-y-6">
        <div className="flex items-center justify-between rounded-2xl bg-blue-200 p-3">
          <Link
            href="/dashboard"
            className="rounded-xl bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-400">
            ← Kembali ke Dashboard
          </Link>

          <LogoutButton />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Monitoring Ruas: {String(slug).replace(/-/g, ' ').toUpperCase()}
          </h1>
          <p className="text-slate-600">Monitoring progres seluruh paket pekerjaan dalam ruas</p>
        </div>

        {/* PIE CHART */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Progress Keseluruhan Ruas</h2>

          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={130} label>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* KURVA PAKET */}
        {paketProgress.map((paket, i) => (
          <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold">Kurva Progress Bulanan — {paket.nama}</h2>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={paket.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bulan" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line dataKey="rencana" stroke="#f59e0b" strokeWidth={3} />
                  <Line dataKey="realisasi" stroke="#10b981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}

        {/* TABLE DIVISI */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Divisi Pekerjaan</h2>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-sky-700 text-white">
                  <Th>Divisi</Th>
                  <Th>Uraian Pekerjaan</Th>
                  <Th>Progress Bulan Ini</Th>
                  <Th>Aksi</Th>
                </tr>
              </thead>

              <tbody>
                {divisiData.map((divisi, i) => (
                  <tr key={i} className="border-b hover:bg-slate-50">
                    <Td>{divisi.nama}</Td>
                    <Td>{divisi.uraian}</Td>
                    <Td>{divisi.bulan}</Td>
                    <Td>
                      <Link
                        href={`/monitoring-divisi/${divisi.slug}`}
                        className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600">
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
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-3 text-left font-semibold">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-3">{children}</td>;
}
