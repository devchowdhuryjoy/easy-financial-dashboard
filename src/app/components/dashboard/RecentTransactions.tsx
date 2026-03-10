


'use client';

import { Card, List, Button } from 'antd';
import { PayCircleOutlined, WalletOutlined, CreditCardOutlined, BankOutlined, RollbackOutlined, RightOutlined } from '@ant-design/icons';

const transactions = [
  {
    title: 'PayPal Transfer',
    description: 'Money added',
    amount: '+$6,235',
    icon: <PayCircleOutlined />,
    color: 'text-blue-500',
    positive: true,
  },
  {
    title: 'Wallet',
    description: 'Bill payment',
    amount: '+$345',
    icon: <WalletOutlined />,
    color: 'text-green-500',
    positive: true,
  },
  {
    title: 'Credit card',
    description: 'Money reversed',
    amount: '+$2,235',
    icon: <CreditCardOutlined />,
    color: 'text-purple-500',
    positive: true,
  },
  {
    title: 'Bank Transfer',
    description: 'Money added',
    amount: '+$320',
    icon: <BankOutlined />,
    color: 'text-orange-500',
    positive: true,
  },
  {
    title: 'Refund',
    description: 'Bill payment',
    amount: '-$32',
    icon: <RollbackOutlined />,
    color: 'text-red-500',
    positive: false,
  },
];

export function RecentTransactions() {
  return (
    <Card
      title={
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-black">Recent Transactions</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Income vs Expense</p>
        </div>
      }
      extra={
        <Button type="link" className="text-blue-500">
          View all <RightOutlined />
        </Button>
      }
    >
      <List
        dataSource={transactions}
        renderItem={(item) => (
          <List.Item className="!px-0">
            <div className="flex items-center w-full">
              <div className={`w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center ${item.color}`}>
                {item.icon}
              </div>
              <div className="flex-1 ml-3">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
              </div>
              <div className={`text-sm font-semibold ${item.positive ? 'text-green-500' : 'text-red-500'}`}>
                {item.amount}
              </div>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
}