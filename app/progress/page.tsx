'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';

const data = [
  { paket: 'Paket 1', rencana: 55, realisasi: 50 },
  { paket: 'Paket 2', rencana: 70, realisasi: 72 },
  { paket: 'Paket 3', rencana: 40, realisasi: 35 },
];

export default function MonitoringProgressPage() {
  const avgRencana = data.reduce((a, b) => a + b.rencana, 0) / data.length;

  const avgRealisasi = data.reduce((a, b) => a + b.realisasi, 0) / data.length;

  const deviasi = avgRealisasi - avgRencana;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Monitoring Progress</h1>

      <div className="grid md:grid-cols-4 gap-4">
        <Card title="Total Paket" value="56" />
        <Card title="Rencana" value={`${avgRencana.toFixed(2)}%`} />
        <Card title="Realisasi" value={`${avgRealisasi.toFixed(2)}%`} />
        <Card title="Deviasi" value={`${deviasi.toFixed(2)}%`} />
      </div>

      <div className="bg-white rounded-2xl p-6 border shadow-sm h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="paket" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="rencana" fill="#f59e0b" />
            <Bar dataKey="realisasi" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Card({ title, value }: any) {
  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
