'use client';

import { Card, Avatar, Tag } from 'antd';

export function MedicalProBranding() {
  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Medical pro branding</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">16 Apr, 2022</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Due Date</p>
          <p className="text-sm font-medium">Oct 23, 2022</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Budget</p>
          <p className="text-sm font-medium">$98,450</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Expense</p>
          <p className="text-sm font-medium">$48,240</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Teams</p>
        <div className="flex gap-2">
          <Tag color="purple">Bootstrap</Tag>
          <Tag color="blue">React</Tag>
          <Tag color="red">Angular</Tag>
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Leaders</p>
        <div className="flex -space-x-2">
          <Avatar src="https://randomuser.me/api/portraits/men/1.jpg" className="border-2 border-white" />
          <Avatar src="https://randomuser.me/api/portraits/women/2.jpg" className="border-2 border-white" />
          <Avatar src="https://randomuser.me/api/portraits/men/3.jpg" className="border-2 border-white" />
        </div>
      </div>
    </Card>
  );
}