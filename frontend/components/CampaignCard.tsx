

import React from 'react';
import { Campaign } from '../types';
import { VerifiedIcon } from './icons';

interface CampaignCardProps {
  campaign: Campaign;
  onClick: () => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onClick }) => {
  const progress = Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100);
  const daysLeft = Math.max(0, Math.ceil((new Date(campaign.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <div 
      onClick={onClick} 
      className="bg-surface rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer flex flex-col group"
    >
      <div className="relative">
        <img className="w-full h-56 object-cover" src={campaign.imageUrl} alt={campaign.title} />
        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 m-2 rounded-full">{campaign.category}</div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">{campaign.title}</h3>
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <span>by {campaign.creatorName}</span>
          {campaign.verified && <VerifiedIcon className="w-5 h-5 text-blue-500 ml-2" />}
        </div>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{campaign.description}</p>
        
        <div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="flex justify-between text-sm font-semibold">
            <span className="text-primary">${campaign.currentAmount.toLocaleString()} raised</span>
            <span className="text-text">{progress.toFixed(0)}%</span>
          </div>
        </div>
        
        <div className="flex justify-between text-sm text-gray-500 mt-4 pt-4 border-t border-gray-100">
            <span>Goal: ${campaign.goalAmount.toLocaleString()}</span>
            <span>{daysLeft} days left</span>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;