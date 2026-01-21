import Layout from './components/Layout'
import MapView from './components/MapView'
import PlotDetails from './components/PlotDetails'
import Analytics from './components/Analytics'
import { useState } from 'react'

export interface PlotData {
    id: string;
    usage: 'residential' | 'commercial' | 'industrial' | 'green';
    area: number;
    far: number; // Floor Area Ratio
    height: number;
    owner: string;
    coordinates: [number, number]; // Simplified center point for mock
}

function App() {
    const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
    const [activeTab, setActiveTab] = useState<'details' | 'analytics'>('details');

    return (
        <Layout
            activeTab={activeTab}
            onTabChange={setActiveTab}
        >
            <div className="relative w-full h-full flex overflow-hidden">
                {/* Map Area */}
                <div className="flex-1 h-full relative z-0">
                    <MapView onSelectPlot={setSelectedPlot} selectedPlotId={selectedPlot?.id} />
                </div>

                {/* Floating/Side Panel Area */}
                <div className="w-[400px] h-full border-l border-border bg-card/95 backdrop-blur z-10 p-4 overflow-y-auto">
                    {activeTab === 'details' ? (
                        <PlotDetails plot={selectedPlot} />
                    ) : (
                        <Analytics />
                    )}
                </div>
            </div>
        </Layout>
    )
}

export default App
