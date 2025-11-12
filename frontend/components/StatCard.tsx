

import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
  return (
    <div className="bg-surface rounded-xl shadow-lg p-6 text-center transform hover:-translate-y-1 transition-transform duration-200">
      <h4 className="text-md font-semibold text-gray-500 mb-1">{title}</h4>
      <p className="text-4xl font-bold text-primary">{value}</p>
    </div>
  );
};

export default StatCard;