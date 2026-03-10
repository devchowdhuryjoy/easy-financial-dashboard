'use client';

import { Card } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: '2019', profit: 12000 },
  { year: '2020', profit: 16000 },
  { year: '2021', profit: 14000 },
  { year: '2022', profit: 19000 },
];

export function TotalProfit() {
  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Total profit</h3>
        <p className="text-2xl font-bold text-gray-900 dark:text-black">$63,489.50</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Total Earnings</p>
      </div>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="profit" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}