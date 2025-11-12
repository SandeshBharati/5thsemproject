
import React from 'react';
import { Campaign, Page } from '../types';
import CampaignCard from '../components/CampaignCard';

interface HomeProps {
  navigate: (page: Page, campaignId?: string) => void;
  campaigns: Campaign[];
}

const Home: React.FC<HomeProps> = ({ navigate, campaigns }) => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center bg-white rounded-2xl shadow-lg p-12">
        <h1 className="text-5xl font-extrabold text-primary mb-4 animate-fade-in-down">Turn Ideas into Reality</h1>
        <p className="text-xl text-text max-w-3xl mx-auto mb-8 animate-fade-in-up">
          Crowdfund Connect is the platform where innovators, artists, and communities come together to fund projects that matter.
        </p>
        <div className="space-x-4">
          <button
            onClick={() => navigate('campaigns')}
            className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full text-lg shadow-xl transform transition-transform duration-200 hover:scale-105"
          >
            Explore Campaigns
          </button>
          <button
            onClick={() => navigate('createCampaign')}
            className="bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-8 rounded-full text-lg shadow-xl transform transition-transform duration-200 hover:scale-105"
          >
            Start a Campaign
          </button>
        </div>
      </section>

      {/* Featured Campaigns Section */}
      <section>
        <h2 className="text-3xl font-bold text-center text-text mb-8">Featured Campaigns</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map(campaign => (
            <CampaignCard 
              key={campaign.id} 
              campaign={campaign} 
              onClick={() => navigate('campaignDetail', campaign.id)} 
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
