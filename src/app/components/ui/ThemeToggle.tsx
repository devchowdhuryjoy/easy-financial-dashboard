
'use client';

import { Button } from 'antd';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';

export function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');

    if (storedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);

    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <Button
      type="text"
      icon={
        isDarkMode ? (
          <SunOutlined className="text-white text-lg" />
        ) : (
          <MoonOutlined className="text-gray-700 text-lg" />
        )
      }
      onClick={toggleTheme}
      className="!w-10 !h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
    />
  );
}