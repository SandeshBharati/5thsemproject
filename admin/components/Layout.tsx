import React from 'react';
import Sidebar from './Sidebar';
import { AdminPage } from '../App';

interface LayoutProps {
    children: React.ReactNode;
    navigate: (page: AdminPage) => void;
    currentPage: AdminPage;
    handleLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, navigate, currentPage, handleLogout }) => {
    return (
        <div className="min-h-screen flex">
            <Sidebar navigate={navigate} currentPage={currentPage} handleLogout={handleLogout} />
            <div className="flex-1 flex flex-col">
                <header className="bg-surface shadow-sm p-4 border-b border-gray-200 lg:hidden">
                    <h1 className="text-xl font-bold text-primary">Admin Panel</h1>
                </header>
                <main className="flex-1 p-6 md:p-10 bg-background">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
