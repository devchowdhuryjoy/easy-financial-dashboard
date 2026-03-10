'use client';

import { Card, Timeline } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

const activities = [
  {
    time: '09:46',
    content: 'Payment received from John Doe of $385.90',
    color: 'green',
  },
  {
    time: '09:46',
    content: 'New sale recorded #ML-3467',
    color: 'blue',
  },
  {
    time: '09:46',
    content: 'Payment was made of $64.95 to Michael Anderson',
    color: 'orange',
  },
  {
    time: '09:46',
    content: 'New sale recorded #ML-3467',
    color: 'blue',
  },
  {
    time: '09:47',
    content: 'Project meeting',
    color: 'purple',
  },
  {
    time: '09:48',
    content: 'Payment received from John Doe of $385.90',
    color: 'green',
  },
];

export function DailyActivities() {
  return (
    <Card
      title={
        <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Daily activities</h3>
      }
    >
      <Timeline
        items={activities.map((activity, index) => ({
          dot: <ClockCircleOutlined className="text-xs" />,
          color: activity.color,
          children: (
            <div className="flex items-start space-x-2">
              <span className="text-xs font-medium text-gray-500 dark:text-black min-w-[40px]">
                {activity.time}
              </span>
              <span className="text-sm text-gray-700 dark:text-black">
                {activity.content}
              </span>
            </div>
          ),
        }))}
      />
    </Card>
  );
}