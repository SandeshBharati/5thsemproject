import React from 'react';
import { Page } from '../types';
import { ChartBarIcon, PlusCircleIcon, HomeIcon, CollectionIcon } from './icons';

interface NavbarProps {
  navigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ navigate }) => {
  return (
    <header className="bg-surface shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('home')}>
             <svg className="w-8 h-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M4.6 11a5.94 5.94 0 01-.55-2.923 5.968 5.968 0 016.4-5.04M19.4 11a5.94 5.94 0 00.55-2.923 5.968 5.968 0 00-6.4-5.04" />
             </svg>
            <h1 className="text-2xl font-bold text-primary">Crowdfund Connect</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <NavItem text="Home" icon={<HomeIcon />} onClick={() => navigate('home')} />
            <NavItem text="Campaigns" icon={<CollectionIcon />} onClick={() => navigate('campaigns')} />
            <NavItem text="Dashboard" icon={<ChartBarIcon />} onClick={() => navigate('dashboard')} />
          </nav>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('createCampaign')}
              className="hidden sm:flex items-center space-x-2 bg-secondary hover:bg-secondary-dark text-white font-semibold py-2 px-4 rounded-full shadow-lg transform transition-transform duration-200 hover:scale-105"
            >
              <PlusCircleIcon className="w-5 h-5" />
              <span>Start Campaign</span>
            </button>
            <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary-dark font-bold text-lg cursor-pointer">
              U
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

interface NavItemProps {
  text: string;
  icon: React.ReactNode;
  onClick: () => void;
}
const NavItem: React.FC<NavItemProps> = ({ text, icon, onClick }) => (
    <a href="#" onClick={(e) => { e.preventDefault(); onClick(); }} className="flex items-center space-x-2 text-text hover:text-primary transition-colors duration-200">
        {icon}
        <span className="font-medium">{text}</span>
    </a>
)

export default Navbar;
