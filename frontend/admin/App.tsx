import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import Login from './pages/Login';
import CampaignVerification from './pages/CampaignVerification';
import UserManagement from './pages/UserManagement';
import Analytics from './pages/Analytics';
import { campaigns as mockCampaigns, users as mockUsers } from '../services/mockData';
import { Campaign, User, CampaignStatus, UserStatus } from '../types';

export type AdminPage = 'analytics' | 'campaigns' | 'users';

const App: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentPage, setCurrentPage] = useState<AdminPage>('campaigns');
    const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
    const [users, setUsers] = useState<User[]>(mockUsers);

    const handleLogin = () => setIsLoggedIn(true);
    const handleLogout = () => setIsLoggedIn(false);

    const navigate = (page: AdminPage) => setCurrentPage(page);
    
    const updateCampaignStatus = useCallback((campaignId: string, status: CampaignStatus) => {
        setCampaigns(prev => prev.map(c => c.id === campaignId ? { ...c, status } : c));
    }, []);

    const updateUserStatus = useCallback((userId: string, status: UserStatus) => {
        // FIX: Changed 'c' to 'u' to correctly reference the user object in the map function.
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
    }, []);

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    const renderPage = () => {
        switch (currentPage) {
            case 'campaigns':
                return <CampaignVerification campaigns={campaigns} updateCampaignStatus={updateCampaignStatus} />;
            case 'users':
                return <UserManagement users={users} updateUserStatus={updateUserStatus} />;
            case 'analytics':
                return <Analytics />;
            default:
                return <div>Page not found</div>;
        }
    };

    return (
        <Layout navigate={navigate} currentPage={currentPage} handleLogout={handleLogout}>
            {renderPage()}
        </Layout>
    );
};

export default App;