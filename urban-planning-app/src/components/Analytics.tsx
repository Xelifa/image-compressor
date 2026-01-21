import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
    { name: 'Comm', value: 400 },
    { name: 'Res', value: 300 },
    { name: 'Ind', value: 200 },
    { name: 'Green', value: 100 },
];

const barData = [
    { name: 'Zone A', COMM: 4000, RES: 2400 },
    { name: 'Zone B', COMM: 3000, RES: 1398 },
    { name: 'Zone C', COMM: 2000, RES: 9800 },
    { name: 'Zone D', COMM: 2780, RES: 3908 },
];

const COLORS = ['#3b82f6', '#f59e0b', '#a855f7', '#22c55e'];

export default function Analytics() {
    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <h2 className="text-2xl font-bold tracking-tight mb-4">City Analytics</h2>

            <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
                <h3 className="text-sm font-medium mb-4 text-muted-foreground uppercase tracking-wider">Land Usage Distribution</h3>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 text-xs mt-2">
                    {data.map((entry, index) => (
                        <div key={entry.name} className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                            <span>{entry.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
                <h3 className="text-sm font-medium mb-4 text-muted-foreground uppercase tracking-wider">Zoning Density</h3>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                            <XAxis dataKey="name" fontSize={12} stroke="hsl(var(--muted-foreground))" />
                            <YAxis fontSize={12} stroke="hsl(var(--muted-foreground))" />
                            <Tooltip
                                cursor={{ fill: 'hsl(var(--muted)/0.2)' }}
                                contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                            />
                            <Bar dataKey="COMM" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="RES" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-secondary/20 border border-border">
                    <span className="block text-2xl font-bold text-foreground">84%</span>
                    <span className="text-xs text-muted-foreground">Compliance Rate</span>
                </div>
                <div className="p-4 rounded-xl bg-secondary/20 border border-border">
                    <span className="block text-2xl font-bold text-foreground">12</span>
                    <span className="text-xs text-muted-foreground">Pending Approvals</span>
                </div>
            </div>
        </div>
    )
}
