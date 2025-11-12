
import React, { useState, useMemo } from 'react';
import { Campaign, Page, CampaignCategory } from '../types';
import CampaignCard from '../components/CampaignCard';

interface AllCampaignsProps {
  navigate: (page: Page, campaignId?: string) => void;
  campaigns: Campaign[];
}

const AllCampaigns: React.FC<AllCampaignsProps> = ({ navigate, campaigns }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CampaignCategory | 'all'>('all');

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter(campaign => {
      const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || campaign.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [campaigns, searchTerm, selectedCategory]);
  
  const categories = ['all', ...Object.values(CampaignCategory)];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-extrabold text-primary mb-2">Explore All Campaigns</h1>
        <p className="text-lg text-text">Find a cause that inspires you. Support a project today.</p>
        
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search campaigns..."
            className="flex-grow p-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="p-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as CampaignCategory | 'all')}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
            ))}
          </select>
        </div>
      </div>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCampaigns.length > 0 ? (
            filteredCampaigns.map(campaign => (
              <CampaignCard 
                key={campaign.id} 
                campaign={campaign} 
                onClick={() => navigate('campaignDetail', campaign.id)} 
              />
            ))
          ) : (
            <div className="col-span-full text-center py-16 bg-white rounded-lg shadow">
              <h3 className="text-2xl font-semibold text-text">No Campaigns Found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AllCampaigns;
