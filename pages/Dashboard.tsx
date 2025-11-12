import React from 'react';
import { Page } from '../types';
import { dashboardStats, donationsOverTimeData, campaignCategoriesData } from '../services/mockData';
import StatCard from '../components/StatCard';

interface DashboardProps {
  navigate: (page: Page) => void;
}

const COLORS = ['#0D9488', '#2DD4BF', '#F97316', '#FB923C', '#0C4A6E', '#38BDF8'];

const Dashboard: React.FC<DashboardProps> = () => {
  const stats = dashboardStats;
  const Recharts = (window as any).Recharts;

  const renderCharts = () => {
    if (!Recharts) {
      return (
        <div className="col-span-1 lg:col-span-2 bg-surface rounded-xl shadow-lg p-6 flex items-center justify-center min-h-[352px]">
          <p className="text-lg text-gray-500 animate-pulse">Loading charts...</p>
        </div>
      );
    }

    const { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts;

    return (
      <>
        <div className="bg-surface rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-text mb-4">Donations Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={donationsOverTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="amount" stroke="#0D9488" strokeWidth={2} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-text mb-4">Campaigns by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={campaignCategoriesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={110}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {campaignCategoriesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </>
    );
  };

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold text-primary">Admin Dashboard</h1>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Raised" value={`$${stats.totalRaised.toLocaleString()}`} />
        <StatCard title="Total Campaigns" value={stats.totalCampaigns.toString()} />
        <StatCard title="Total Donors" value={stats.totalDonors.toString()} />
        <StatCard title="Active Campaigns" value={stats.activeCampaigns.toString()} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {renderCharts()}
      </div>
    </div>
  );
};

export default Dashboard;
