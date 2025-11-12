

import React, { useState } from 'react';
import { Campaign, User, CampaignStatus, UserStatus } from '../types';
import CampaignVerification from '../components/admin/CampaignVerification';
import UserManagement from '../components/admin/UserManagement';
import Dashboard from './Dashboard';
import { ShieldCheckIcon, ChartBarIcon, UserGroupIcon } from '../components/icons';

type AdminTab = 'verification' | 'users' | 'analytics';

interface AdminProps {
  campaigns: Campaign[];
  users: User[];
  updateCampaignStatus: (campaignId: string, status: CampaignStatus) => void;
  updateUserStatus: (userId: string, status: UserStatus) => void;
}

const Admin: React.FC<AdminProps> = ({ campaigns, users, updateCampaignStatus, updateUserStatus }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('verification');

  const pendingCampaignsCount = campaigns.filter(c => c.status === CampaignStatus.PENDING).length;

  const renderContent = () => {
    switch (activeTab) {
      case 'verification':
        return <CampaignVerification campaigns={campaigns} updateCampaignStatus={updateCampaignStatus} />;
      case 'users':
        return <UserManagement users={users} updateUserStatus={updateUserStatus} />;
      case 'analytics':
        return <Dashboard navigate={() => {}} />; // Dashboard doesn't need navigate in this context
      default:
        return null;
    }
  };

  return (
    <div className="bg-surface rounded-2xl shadow-xl p-4 md:p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-200 pb-4">
        <h1 className="text-4xl font-extrabold text-primary">Admin Panel</h1>
        <p className="text-text mt-2 md:mt-0">Welcome, Administrator.</p>
      </div>

      <div>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <TabButton 
                text="Campaign Verification"
                icon={<ShieldCheckIcon className="w-5 h-5" />}
                isActive={activeTab === 'verification'} 
                onClick={() => setActiveTab('verification')}
                notificationCount={pendingCampaignsCount}
            />
            <TabButton 
                text="User Management"
                icon={<UserGroupIcon className="w-5 h-5" />}
                isActive={activeTab === 'users'} 
                onClick={() => setActiveTab('users')}
            />
            <TabButton 
                text="Analytics"
                icon={<ChartBarIcon className="w-5 h-5" />}
                isActive={activeTab === 'analytics'} 
                onClick={() => setActiveTab('analytics')}
            />
          </nav>
        </div>
        <div className="mt-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

interface TabButtonProps {
    text: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
    notificationCount?: number;
}
const TabButton: React.FC<TabButtonProps> = ({ text, icon, isActive, onClick, notificationCount }) => (
    <button
        onClick={onClick}
        className={`whitespace-nowrap flex py-4 px-1 border-b-2 font-medium text-sm items-center space-x-2 transition-colors duration-200
            ${isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`
        }
    >
        {icon}
        <span>{text}</span>
        {notificationCount > 0 && (
            <span className="ml-2 bg-secondary text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {notificationCount}
            </span>
        )}
    </button>
);

export default Admin;