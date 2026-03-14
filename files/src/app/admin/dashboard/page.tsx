'use client';

import AnalyticsCard from '@components/Admin/AnalyticsCard';
import AnalyticsChart from '@components/Admin/AnalyticsChart';

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <AnalyticsCard title="Total Visitors" value="12,543" trend="+12.5%" />
        <AnalyticsCard title="Countries" value="45" trend="+3" />
        <AnalyticsCard title="Listings" value="342" trend="+28" />
        <AnalyticsCard title="Reviews" value="1,203" trend="+89" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart title="Visitors This Month" />
        <AnalyticsChart title="Top Countries" />
      </div>
    </div>
  );
}