'use client';

import { Card, List, Avatar } from 'antd';
import { UserOutlined, RocketOutlined, CommentOutlined } from '@ant-design/icons';

export function WeeklyStats() {
  return (
    <Card
      title={
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Weekly stats</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Average sales</p>
        </div>
      }
    >
      <List>
        <List.Item className="!px-0">
          <div className="flex items-center w-full">
            <Avatar icon={<UserOutlined />} className="bg-blue-500" />
            <div className="flex-1 ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">Top sales</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Jonathan Doe</p>
            </div>
          </div>
        </List.Item>
        <List.Item className="!px-0">
          <div className="flex items-center w-full">
            <Avatar icon={<RocketOutlined />} className="bg-green-500" />
            <div className="flex-1 ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">Best seller</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">MaterialProAdmin</p>
            </div>
          </div>
        </List.Item>
        <List.Item className="!px-0">
          <div className="flex items-center w-full">
            <Avatar icon={<CommentOutlined />} className="bg-purple-500" />
            <div className="flex-1 ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">Most commented</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Ample Admin</p>
            </div>
          </div>
        </List.Item>
      </List>
    </Card>
  );
}