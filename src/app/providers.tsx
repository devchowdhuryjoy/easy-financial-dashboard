'use client';

import { ConfigProvider, theme as antTheme } from 'antd';
import { ThemeProvider } from 'next-themes';
import { useEffect, useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#2563eb',
            borderRadius: 8,
          },
          components: {
            Button: {
              controlHeight: 40,
            },
            Card: {
              boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeProvider>
  );
}