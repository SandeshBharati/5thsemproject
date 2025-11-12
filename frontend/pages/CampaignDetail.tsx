

import React, { useState } from 'react';
import { Campaign, Page, UserRole } from '../types';
import { VerifiedIcon } from '../components/icons';
import DonationForm from '../components/DonationForm';

interface CampaignDetailProps {
  campaign: Campaign;
  navigate: (page: Page, campaignId?: string) => void;
}

const CampaignDetail: React.FC<CampaignDetailProps> = ({ campaign }) => {
  const [isDonationModalOpen, setDonationModalOpen] = useState(false);

  const progress = Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100);
  const daysLeft = Math.max(0, Math.ceil((new Date(campaign.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="bg-surface rounded-2xl shadow-xl overflow-hidden p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left Column (Image & Stats) */}
        <div className="lg:col-span-3">
          <img src={campaign.imageUrl} alt={campaign.title} className="w-full h-auto object-cover rounded-xl shadow-lg mb-8" />
          <div className="prose max-w-none text-text">
            <h2 className="text-2xl font-bold text-text mb-4">Our Story</h2>
            <p>{campaign.story}</p>
          </div>
        </div>

        {/* Right Column (Details & Donation) */}
        <div className="lg:col-span-2">
          <div className="bg-background rounded-xl p-6 sticky top-24">
            <span className="text-primary font-semibold">{campaign.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold text-text mt-1 mb-3">{campaign.title}</h1>
            <div className="flex items-center text-md text-gray-600 mb-6">
              <span>by {campaign.creatorName} ({campaign.creatorType})</span>
              {campaign.verified && <VerifiedIcon className="w-5 h-5 text-blue-500 ml-2 flex-shrink-0" />}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div className="bg-primary h-3 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-2xl font-bold text-primary mb-1">
              ${campaign.currentAmount.toLocaleString()} <span className="text-base font-normal text-text">raised of ${campaign.goalAmount.toLocaleString()} goal</span>
            </p>
            
            <div className="grid grid-cols-2 gap-4 text-center my-6">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                    <p className="text-2xl font-bold text-text">{daysLeft}</p>
                    <p className="text-sm text-gray-500">Days Left</p>
                </div>
                 <div className="p-3 bg-white rounded-lg shadow-sm">
                    <p className="text-2xl font-bold text-text">{(Math.random()*100+20).toFixed(0)}</p>
                    <p className="text-sm text-gray-500">Donors</p>
                </div>
            </div>

            <button
              onClick={() => setDonationModalOpen(true)}
              className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-4 px-8 rounded-full text-lg shadow-xl transform transition-transform duration-200 hover:scale-105"
            >
              Donate Now
            </button>
          </div>
        </div>
      </div>
      {isDonationModalOpen && <DonationForm campaignTitle={campaign.title} onClose={() => setDonationModalOpen(false)} />}
    </div>
  );
};

export default CampaignDetail;