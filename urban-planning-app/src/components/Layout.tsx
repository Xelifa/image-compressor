import { ReactNode } from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
    children: ReactNode;
    activeTab: 'details' | 'analytics';
    onTabChange: (tab: 'details' | 'analytics') => void;
}

export default function Layout({ children, activeTab, onTabChange }: LayoutProps) {
    return (
        <div className="flex h-screen w-screen bg-background text-foreground overflow-hidden">
            <Sidebar activeTab={activeTab} onChange={onTabChange} />
            <main className="flex-1 h-full relative">
                {children}
            </main>
        </div>
    );
}
