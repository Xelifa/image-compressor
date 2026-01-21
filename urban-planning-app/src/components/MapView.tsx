import { MapContainer, TileLayer, Polygon, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { PlotData } from '../App';
import { useEffect } from 'react';

// Mock Data for Plots
const MOCK_PLOTS: PlotData[] = [
    {
        id: 'P-101',
        usage: 'commercial',
        area: 1200,
        far: 4.5,
        height: 45,
        owner: 'Metro Corp',
        coordinates: [51.505, -0.09]
    },
    {
        id: 'P-102',
        usage: 'residential',
        area: 850,
        far: 2.0,
        height: 18,
        owner: 'Private',
        coordinates: [51.506, -0.092]
    },
    {
        id: 'P-103',
        usage: 'green',
        area: 3000,
        far: 0.1,
        height: 0,
        owner: 'City Council',
        coordinates: [51.504, -0.088]
    },
];

// Simple polygon shapes around the center points
const getPolygon = (center: [number, number], size: number) => {
    const [lat, lng] = center;
    const s = size * 0.0001;
    return [
        [lat - s, lng - s],
        [lat + s, lng - s],
        [lat + s, lng + s],
        [lat - s, lng + s]
    ];
};

const getColor = (usage: string) => {
    switch (usage) {
        case 'commercial': return '#3b82f6'; // blue-500
        case 'residential': return '#f59e0b'; // amber-500
        case 'industrial': return '#a855f7'; // purple-500
        case 'green': return '#22c55e'; // green-500
        default: return '#94a3b8';
    }
}

// Component to handle map resizing
function MapController() {
    const map = useMap();
    useEffect(() => {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    }, [map]);
    return null;
}

interface MapViewProps {
    onSelectPlot: (plot: PlotData) => void;
    selectedPlotId?: string;
}

export default function MapView({ onSelectPlot, selectedPlotId }: MapViewProps) {
    return (
        <div className="w-full h-full bg-slate-900">
            <MapContainer
                center={[51.505, -0.09]}
                zoom={15}
                style={{ height: '100%', width: '100%' }}
                className="z-0"
            >
                <MapController />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {MOCK_PLOTS.map((plot) => (
                    <Polygon
                        key={plot.id}
                        positions={getPolygon(plot.coordinates, Math.sqrt(plot.area))}
                        pathOptions={{
                            color: getColor(plot.usage),
                            fillOpacity: selectedPlotId === plot.id ? 0.8 : 0.4,
                            weight: selectedPlotId === plot.id ? 3 : 1
                        }}
                        eventHandlers={{
                            click: () => onSelectPlot(plot)
                        }}
                    >
                        <Popup className="glass-popup">
                            <div className="p-1">
                                <strong className="block text-sm font-semibold">{plot.id}</strong>
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">{plot.usage}</span>
                            </div>
                        </Popup>
                    </Polygon>
                ))}
            </MapContainer>
        </div>
    );
}
