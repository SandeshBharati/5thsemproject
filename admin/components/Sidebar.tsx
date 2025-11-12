import React from 'react';
import { ChartBarIcon, ShieldCheckIcon, UserGroupIcon } from '../../components/icons';
import { AdminPage } from '../App';

interface SidebarProps {
    navigate: (page: AdminPage) => void;
    currentPage: AdminPage;
    handleLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ navigate, currentPage, handleLogout }) => {
    return (
        <div className="w-64 bg-slate-800 text-slate-100 flex flex-col h-screen sticky top-0">
            <div className="flex items-center justify-center p-6 border-b border-slate-700">
                <svg className="w-8 h-8 text-primary-light" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M4.6 11a5.94 5.94 0 01-.55-2.923 5.968 5.968 0 016.4-5.04M19.4 11a5.94 5.94 0 00.55-2.923 5.968 5.968 0 00-6.4-5.04" />
                </svg>
                <h1 className="text-xl font-bold ml-2">Crowdfund Admin</h1>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                <NavItem 
                    text="Analytics" 
                    icon={<ChartBarIcon />} 
                    isActive={currentPage === 'analytics'} 
                    onClick={() => navigate('analytics')} 
                />
                <NavItem 
                    text="Campaigns" 
                    icon={<ShieldCheckIcon />} 
                    isActive={currentPage === 'campaigns'} 
                    onClick={() => navigate('campaigns')} 
                />
                <NavItem 
                    text="Users" 
                    icon={<UserGroupIcon />} 
                    isActive={currentPage === 'users'} 
                    onClick={() => navigate('users')} 
                />
            </nav>
            <div className="p-4 border-t border-slate-700">
                 <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary-dark font-bold text-lg">
                        A
                    </div>
                    <div className="ml-3">
                        <p className="font-semibold text-sm">Admin User</p>
                        <p className="text-xs text-slate-400">admin@crowdfund.com</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 bg-slate-700 hover:bg-secondary text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                    </svg>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

interface NavItemProps {
    text: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}
const NavItem: React.FC<NavItemProps> = ({ text, icon, isActive, onClick }) => (
    <a 
        href="#" 
        onClick={(e) => { e.preventDefault(); onClick(); }}
        className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 text-sm font-medium
            ${isActive ? 'bg-primary text-white shadow-lg' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`
        }
    >
        {icon}
        <span>{text}</span>
    </a>
);


export default Sidebar;
