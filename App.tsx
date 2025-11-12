import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CampaignDetail from './pages/CampaignDetail';
import Dashboard from './pages/Dashboard';
import CreateCampaign from './pages/CreateCampaign';
import AllCampaigns from './pages/AllCampaigns';
import { Page, CampaignStatus } from './types';
import { campaigns as mockCampaigns } from './services/mockData';
import { Campaign } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);

  const navigate = useCallback((page: Page, campaignId: string | null = null) => {
    setCurrentPage(page);
    setSelectedCampaignId(campaignId);
    window.scrollTo(0, 0);
  }, []);
  
  const addCampaign = useCallback((newCampaign: Campaign) => {
    setCampaigns(prevCampaigns => [newCampaign, ...prevCampaigns]);
    alert('Campaign submitted for review!');
    navigate('home');
  }, [navigate]);

  const renderPage = () => {
    const approvedCampaigns = campaigns.filter(c => c.status === CampaignStatus.APPROVED);

    switch (currentPage) {
      case 'home':
        return <Home navigate={navigate} campaigns={approvedCampaigns.slice(0, 6)} />;
      case 'campaignDetail':
        const campaign = approvedCampaigns.find(c => c.id === selectedCampaignId);
        return campaign ? <CampaignDetail campaign={campaign} navigate={navigate} /> : <Home navigate={navigate} campaigns={campaigns.slice(0,6)} />;
      case 'dashboard':
        return <Dashboard navigate={navigate} />;
      case 'createCampaign':
        return <CreateCampaign navigate={navigate} addCampaign={addCampaign} />;
      case 'campaigns':
        return <AllCampaigns navigate={navigate} campaigns={approvedCampaigns} />;
      default:
        return <Home navigate={navigate} campaigns={approvedCampaigns.slice(0,6)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar navigate={navigate} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
