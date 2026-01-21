import { Layers, PieChart, Settings, Map as MapIcon, Building2 } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
    activeTab: 'details' | 'analytics';
    onChange: (tab: 'details' | 'analytics') => void;
}

export default function Sidebar({ activeTab, onChange }: SidebarProps) {
    const navItems = [
        { id: 'details', icon: Building2, label: 'Plot Details' },
        { id: 'analytics', icon: PieChart, label: 'Analytics' },
    ];

    return (
        <div className="w-16 h-full border-r border-border bg-card flex flex-col items-center py-4 z-50">
            <div className="mb-8 p-2 bg-primary/10 rounded-xl text-primary">
                <MapIcon size={24} />
            </div>

            <nav className="flex-1 flex flex-col gap-4 w-full px-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onChange(item.id as any)}
                        className={clsx(
                            "p-3 rounded-lg transition-all duration-200 group relative flex justify-center",
                            activeTab === item.id
                                ? "bg-primary text-primary-foreground shadow-glow"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                        title={item.label}
                    >
                        <item.icon size={20} />
                        <span className="absolute left-14 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 border border-border">
                            {item.label}
                        </span>
                    </button>
                ))}

                <div className="h-px bg-border my-2 mx-2" />

                <button
                    className="p-3 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors flex justify-center group relative"
                    title="Layers"
                >
                    <Layers size={20} />
                    <span className="absolute left-14 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 border border-border">
                        Layers
                    </span>
                </button>
            </nav>

            <div className="mt-auto">
                <button
                    className="p-3 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    title="Settings"
                >
                    <Settings size={20} />
                </button>
            </div>
        </div>
    );
}
