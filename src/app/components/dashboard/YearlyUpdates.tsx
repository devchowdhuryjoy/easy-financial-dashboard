'use client';

import { Card } from 'antd';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: '2022', value: 500458 },
  { name: '2021', value: 400000 },
  { name: '2020', value: 350000 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

export function YearlyUpdates() {
  return (
    <Card
      title={
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Yearly updates</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Overview of Profit</p>
        </div>
      }
    >
      <div className="text-center mb-4">
        <p className="text-3xl font-bold text-gray-900 dark:text-white">$500,458</p>
      </div>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}