

'use client';

import { Card, Progress } from 'antd';
import { ArrowUpOutlined } from '@ant-design/icons';

export function StatsCards() {
  return (
    <Card className="h-full">
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600 dark:text-black">Product Goal</span>
            <span className="text-gray-900 dark:text-white font-semibold">3267</span>
          </div>
          <Progress percent={65} strokeColor="#3b82f6" showInfo={false} />
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-gray-600 dark:text-black">Earnings</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-900 dark:text-white font-semibold">$678,298</span>
              <span className="text-green-500 text-sm flex items-center">
                <ArrowUpOutlined /> +9%
              </span>
            </div>
          </div>
          <Progress percent={78} strokeColor="#10b981" showInfo={false} />
        </div>
      </div>
    </Card>
  );
}