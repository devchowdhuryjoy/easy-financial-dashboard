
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
  ApartmentOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { useState, useEffect } from 'react';

export function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSidebarToggle = () => {
    if (isMobile) {
      setIsExpanded(!isExpanded);
    }
  };

  const handleMouseEnter = () => {
    if (!isMobile) {
      setIsExpanded(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsExpanded(false);
    }
  };

  // For desktop: always show full sidebar (w-64)
  // For mobile: show icons only (w-16) with tap to expand
  return (
    <div 
      className={`h-screen 
        ${!isMobile ? 'w-64' : (isExpanded ? 'w-64' : 'w-16')} 
        transition-all duration-300
        bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700
        overflow-y-auto overflow-x-hidden
        ${!isMobile ? 'relative' : 'fixed md:relative z-50'}
        ${isMobile && !isExpanded ? 'shadow-lg' : ''}
        custom-scrollbar`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleSidebarToggle}
    >
      {/* Close button for mobile when expanded */}
      {isMobile && isExpanded && (
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(false);
          }}
          className="absolute top-4 right-4 z-50 p-2 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <CloseOutlined className="text-sm" />
        </button>
      )}

      <div className="p-4">
        {/* LOGO */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">E</span>
          </div>

          {/* Show logo text on desktop always, on mobile only when expanded */}
          {(!isMobile || isExpanded) && (
            <div className="flex items-center gap-1">
              <span className="font-semibold text-gray-900 dark:text-white">EASY</span>
              <span className="text-xs text-gray-500">Easy Fashion Ltd.</span>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* DASHBOARDS */}
          <div>
            {/* Show section title on desktop always, on mobile only when expanded */}
            {(!isMobile || isExpanded) && (
              <p className="text-xs font-semibold text-gray-400 mb-2">DASHBOARDS</p>
            )}

            <div className="space-y-1">
              <Link href="/modern" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <DashboardOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Modern</span>}
              </Link>

              <Link href="/analytical" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <BarChartOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Analytical</span>}
              </Link>

              <Link href="/ecommerce" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <ShopOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>eCommerce</span>}
              </Link>
            </div>
          </div>

          {/* APPLICATIONS */}
          <div>
            {(!isMobile || isExpanded) && (
              <p className="text-xs font-semibold text-gray-400 mb-2">APPLICATIONS</p>
            )}

            <div className="space-y-1">
              <Link href="/chat" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <MessageOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Chat</span>}
              </Link>

              <Link href="/users" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <UserOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Users</span>}
              </Link>

              <Link href="/notes" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <FileTextOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Notes</span>}
              </Link>

              <Link href="/calendar" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <CalendarOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Calendar</span>}
              </Link>

              <Link href="/disable" className="flex items-center gap-3 px-3 py-2 text-gray-400 dark:text-gray-600 rounded">
                <DisconnectOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Disable</span>}
              </Link>
            </div>
          </div>

          {/* OTHERS */}
          <div>
            {(!isMobile || isExpanded) && (
              <p className="text-xs font-semibold text-gray-400 mb-2">OTHERS</p>
            )}

            <div className="space-y-1">
              <Link href="/avatar" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <Avatar size="small" icon={<UserOutlined />} className="flex-shrink-0" />
                {(!isMobile || isExpanded) && <span>Avatar</span>}
              </Link>

              <Link href="/outline" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <BorderOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Outline</span>}
              </Link>

              <Link href="/basic" className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <ApartmentOutlined className="text-lg" />
                {(!isMobile || isExpanded) && <span>Basic 8+ Basic Components</span>}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}