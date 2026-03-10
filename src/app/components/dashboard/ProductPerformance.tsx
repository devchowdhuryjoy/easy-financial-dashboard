
'use client';

import { Card, Table, Tag, Progress, Tabs } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface ProductData {
  key: string;
  product: string;
  assigned: string;
  progress: number;
  priority: string;
  budget: string;
  chart: string;
}

const columns: ColumnsType<ProductData> = [
  {
    title: 'Product',
    dataIndex: 'product',
    key: 'product',
    render: (text) => <span className="font-medium">{text}</span>,
  },
  {
    title: 'Assigned',
    dataIndex: 'assigned',
    key: 'assigned',
  },
  {
    title: 'Progress',
    dataIndex: 'progress',
    key: 'progress',
    render: (progress) => (
      <div className="flex items-center gap-2">
        <Progress percent={progress} size="small" className="w-16" />
        <span>{progress}%</span>
      </div>
    ),
  },
  {
    title: 'Priority',
    dataIndex: 'priority',
    key: 'priority',
    render: (priority) => {
      let color = 'green';
      if (priority === 'Low') color = 'green';
      if (priority === 'Medium') color = 'orange';
      if (priority === 'Very high') color = 'red';
      return <Tag color={color}>{priority}</Tag>;
    },
  },
  {
    title: 'Budget',
    dataIndex: 'budget',
    key: 'budget',
  },
  {
    title: 'Chart',
    dataIndex: 'chart',
    key: 'chart',
    render: () => <div className="w-16 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>,
  },
];

const data: ProductData[] = [
  {
    key: '1',
    product: 'Minecraft App',
    assigned: 'Jason Roy',
    progress: 73.2,
    priority: 'Low',
    budget: '$3.5k',
    chart: '',
  },
  {
    key: '2',
    product: 'Web App Project',
    assigned: 'Mathew Flintoff',
    progress: 56.8,
    priority: 'Medium',
    budget: '$3.5k',
    chart: '',
  },
  {
    key: '3',
    product: 'Modernize Dashboard',
    assigned: 'Anil Kumar',
    progress: 25,
    priority: 'Very high',
    budget: '$3.5k',
    chart: '',
  },
];

export function ProductPerformances() {
  return (
    <Card
      title={
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Product Performances</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">How it performs</p>
        </div>
      }
    >
      <Tabs
        defaultActiveKey="app"
        items={[
          { key: 'app', label: 'App' },
          { key: 'mobile', label: 'Mobile' },
          { key: 'saas', label: 'SaaS' },
          { key: 'products', label: 'Products' },
          { key: 'others', label: 'Others' },
        ]}
      />
      
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        className="mt-4"
      />
    </Card>
  );
}