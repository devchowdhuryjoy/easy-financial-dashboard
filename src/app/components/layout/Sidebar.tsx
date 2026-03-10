
'use client';

import Link from 'next/link';
import { Avatar } from 'antd'; 
import { 
  DashboardOutlined, 
  BarChartOutlined, 
  ShopOutlined,
  MessageOutlined,
  UserOutlined,
  FileTextOutlined,
  CalendarOutlined,
  DisconnectOutlined,
  BorderOutlined,
  PictureOutlined,  
  ApartmentOutlined  
} from '@ant-design/icons';

export function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold">E</span>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">EASY</span>
          <span className="text-xs text-gray-500">Easy Fashion Ltd.</span>
        </div>

        <div className="space-y-6">
          {/* DASHBOARDS */}
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-2">DASHBOARDS</p>
            <div className="space-y-1">
              <Link href="/modern" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <DashboardOutlined /> Modern
              </Link>
              <Link href="/analytical" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <BarChartOutlined /> Analytical
              </Link>
              <Link href="/ecommerce" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <ShopOutlined /> eCommerce
              </Link>
            </div>
          </div>

          {/* APPLICATIONS */}
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-2">APPLICATIONS</p>
            <div className="space-y-1">
              <Link href="/chat" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <MessageOutlined /> Chat
              </Link>
              <Link href="/users" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <UserOutlined /> Users
              </Link>
              <Link href="/notes" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <FileTextOutlined /> Notes
              </Link>
              <Link href="/calendar" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <CalendarOutlined /> Calendar
              </Link>
              <Link href="/disable" className="flex items-center gap-3 px-3 py-2 text-gray-400 dark:text-gray-600 rounded">
                <DisconnectOutlined /> Disable
              </Link>
            </div>
          </div>

          {/* OTHERS */}
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-2">OTHERS</p>
            <div className="space-y-1">
              <Link href="/avatar" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <Avatar size="small" icon={<UserOutlined />} /> Avatar
              </Link>
              <Link href="/outline" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <BorderOutlined /> Outline
              </Link>
              <Link href="/basic" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <ApartmentOutlined /> Basic 8+ Basic Components
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}