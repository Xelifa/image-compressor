import { PlotData } from "../App";
import { Building, Ruler, Trees, Factory, User } from 'lucide-react';

interface PlotDetailsProps {
    plot: PlotData | null;
}

export default function PlotDetails({ plot }: PlotDetailsProps) {
    if (!plot) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-6 text-center">
                <Building size={48} className="mb-4 opacity-20" />
                <h3 className="text-lg font-medium text-foreground">No Plot Selected</h3>
                <p className="text-sm">Click on a plot on the map to view detailed analysis.</p>
            </div>
        )
    }

    const getIcon = (usage: string) => {
        switch (usage) {
            case 'commercial': return Building;
            case 'residential': return User; // Or Home icon
            case 'industrial': return Factory;
            case 'green': return Trees;
            default: return Building;
        }
    }

    const UsageIcon = getIcon(plot.usage);

    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                <div className={`p-3 rounded-xl bg-${plot.usage === 'green' ? 'green' : 'blue'}-500/10 text-${plot.usage === 'green' ? 'green' : 'blue'}-500`}>
                    <UsageIcon size={24} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">{plot.id}</h2>
                    <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider bg-secondary px-2 py-0.5 rounded">
                        {plot.usage} Zone
                    </span>
                </div>
            </div>

            <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <Ruler size={14} />
                            <span className="text-xs uppercase">Area</span>
                        </div>
                        <div className="text-xl font-mono">{plot.area} <span className="text-sm text-muted-foreground">m²</span></div>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <Building size={14} />
                            <span className="text-xs uppercase">FAR</span>
                        </div>
                        <div className="text-xl font-mono">{plot.far}</div>
                    </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                    <h3 className="text-sm font-medium mb-3 text-muted-foreground uppercase tracking-wider">Ownership</h3>
                    <div className="flex items-center justify-between">
                        <span>Owner</span>
                        <span className="font-semibold">{plot.owner}</span>
                    </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                    <h3 className="text-sm font-medium mb-3 text-muted-foreground uppercase tracking-wider">Regulations</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span>Max Height</span>
                            <span className="font-mono text-muted-foreground">50m</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Setback</span>
                            <span className="font-mono text-muted-foreground">5m</span>
                        </div>
                    </div>
                </div>
            </div>

            <button className="w-full mt-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity">
                Download Report
            </button>
        </div>
    );
}
