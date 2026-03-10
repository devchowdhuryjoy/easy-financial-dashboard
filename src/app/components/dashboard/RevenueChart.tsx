


'use client';

import { Card } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { date: '16/04', modernize: 2500, spike: 1500 },
  { date: '17/04', modernize: 3000, spike: 2000 },
  { date: '18/04', modernize: 2800, spike: 2200 },
  { date: '19/04', modernize: 3500, spike: 2500 },
  { date: '20/04', modernize: 3200, spike: 2800 },
  { date: '21/04', modernize: 3800, spike: 3000 },
  { date: '22/04', modernize: 4000, spike: 3200 },
];

export function RevenueChart() {
  return (
    <Card
      title={
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Revenue updates</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Overview of Profit</p>
        </div>
      }
    >
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="modernize" stroke="#3b82f6" strokeWidth={2} name="Modernize" />
            <Line type="monotone" dataKey="spike" stroke="#10b981" strokeWidth={2} name="Spike Admin" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}