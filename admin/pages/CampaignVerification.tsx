import React from 'react';
import { Campaign, CampaignStatus } from '../../types';

interface CampaignVerificationProps {
  campaigns: Campaign[];
  updateCampaignStatus: (campaignId: string, status: CampaignStatus) => void;
}

const CampaignVerification: React.FC<CampaignVerificationProps> = ({ campaigns, updateCampaignStatus }) => {
  const pendingCampaigns = campaigns.filter(c => c.status === CampaignStatus.PENDING);

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-extrabold text-primary">Campaign Verification</h1>
        {pendingCampaigns.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-text">All Clear!</h3>
            <p className="text-gray-500 mt-2">There are no campaigns pending verification.</p>
        </div>
        ) : (
        <div className="bg-surface rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Creator</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Goal</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {pendingCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{campaign.title}</div>
                                    <div className="text-sm text-gray-500">{campaign.description.substring(0, 40)}...</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{campaign.creatorName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${campaign.goalAmount.toLocaleString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-light bg-opacity-20 text-primary-dark">
                                        {campaign.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                    <button onClick={() => updateCampaignStatus(campaign.id, CampaignStatus.APPROVED)} className="text-white bg-primary hover:bg-primary-dark font-semibold py-1 px-3 rounded-md transition-colors shadow-sm">
                                        Approve
                                    </button>
                                    <button onClick={() => updateCampaignStatus(campaign.id, CampaignStatus.REJECTED)} className="text-white bg-red-600 hover:bg-red-700 font-semibold py-1 px-3 rounded-md transition-colors shadow-sm">
                                        Reject
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        )}
    </div>
  );
};

export default CampaignVerification;
