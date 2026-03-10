'use client';

import { Card, Button } from 'antd';
import { RightOutlined } from '@ant-design/icons';
import Image from 'next/image';

export function WelcomeCard() {
  return (
    <Card className="bg-gradient-to-r from-blue-600 to-blue-700 border-0">
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Welcome back Imran!</h2>
            <p className="text-blue-100">Check dashboard</p>
          </div>
          
          <p className="text-blue-100 max-w-md">
            You have earned 54% more than last month which is great thing.
          </p>
          
          <div className="flex items-end gap-8">
            <div>
              <p className="text-3xl font-bold text-white">$63,489.50</p>
              <p className="text-blue-100">Year 2022</p>
            </div>
            <Button 
              type="primary" 
              className="bg-white text-blue-600 hover:bg-blue-50 border-0"
              icon={<RightOutlined />}
            >
              Check
            </Button>
          </div>
        </div>
        
        {/* Decorative Image */}
        <div className="hidden lg:block">
          <div className="w-32 h-32 bg-blue-500 rounded-full opacity-20"></div>
        </div>
      </div>
    </Card>
  );
}