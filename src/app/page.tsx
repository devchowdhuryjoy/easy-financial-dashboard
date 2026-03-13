
'use client';

import { DashboardLayout } from './components/layout/DashboardLayout';
import { WelcomeCard } from './components/dashboard/WelcomeCard';
import { StatsCards } from './components/dashboard/StatsCard';
import { RevenueChart } from './components/dashboard/RevenueChart';
import { YearlyUpdates } from './components/dashboard/YearlyUpdates';
import { RecentTransactions } from './components/dashboard/RecentTransactions';
import { ProductPerformances } from './components/dashboard/ProductPerformance';
import { TotalProfit } from './components/dashboard/TotalProfit';
import { MedicalProBranding } from './components/dashboard/MedicalProBranding';
import { DailyActivities } from './components/dashboard/DailyActivities';
import { Row, Col } from 'antd';

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <WelcomeCard />
          </Col>
          <Col xs={24} lg={8}>
            <StatsCards />
          </Col>
        </Row>

        {/* Revenue and Yearly Updates */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <RevenueChart />
          </Col>
          <Col xs={24} lg={8}>
            <YearlyUpdates />
          </Col>
        </Row>

        {/* Recent Transactions and Product Performances */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <RecentTransactions />
          </Col>
          <Col xs={24} lg={16}>
            <ProductPerformances />
          </Col>
        </Row>

        {/* Three Cards Together - Total Profit, Medical Pro Branding, Daily Activities */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <TotalProfit />
          </Col>
          <Col xs={24} lg={8}>
            <MedicalProBranding />
          </Col>
          <Col xs={24} lg={8}>
            <DailyActivities />
          </Col>
        </Row>
      </div>
    </DashboardLayout>
  );
}



