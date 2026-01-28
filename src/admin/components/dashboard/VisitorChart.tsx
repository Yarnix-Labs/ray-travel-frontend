import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, TooltipProps, XAxis, YAxis } from "recharts";
import { useEffect, useState } from "react";

const data = [
    { date: "Jan 01", visitors: 450 },
    { date: "Jan 02", visitors: 520 },
    { date: "Jan 03", visitors: 480 },
    { date: "Jan 04", visitors: 600 },
    { date: "Jan 05", visitors: 750 },
    { date: "Jan 06", visitors: 820 },
    { date: "Jan 07", visitors: 900 },
    { date: "Jan 08", visitors: 850 },
    { date: "Jan 09", visitors: 950 },
    { date: "Jan 10", visitors: 1100 },
    { date: "Jan 11", visitors: 1050 },
    { date: "Jan 12", visitors: 1200 },
    { date: "Jan 13", visitors: 1150 },
    { date: "Jan 14", visitors: 1300 },
    { date: "Jan 15", visitors: 1250 },
    { date: "Jan 16", visitors: 1400 },
    { date: "Jan 17", visitors: 1350 },
    { date: "Jan 18", visitors: 1500 },
    { date: "Jan 19", visitors: 1450 },
    { date: "Jan 20", visitors: 1600 },
    { date: "Jan 21", visitors: 1550 },
    { date: "Jan 22", visitors: 1700 },
    { date: "Jan 23", visitors: 1650 },
    { date: "Jan 24", visitors: 1800 },
    { date: "Jan 25", visitors: 1750 },
    { date: "Jan 26", visitors: 1900 },
];

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-lg border bg-card p-3 shadow-lg">
                <p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">
                        {payload[0].value?.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">visitors</span>
                </div>
            </div>
        );
    }
    return null;
};

export function VisitorChart() {
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsAnimated(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`transition-opacity duration-1000 ${isAnimated ? 'opacity-100' : 'opacity-0'} h-[300px] w-full`}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid 
                        strokeDasharray="3 3" 
                        vertical={false} 
                        stroke="hsl(var(--border))" 
                        strokeOpacity={0.5} 
                    />
                    <XAxis 
                        dataKey="date" 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false}
                        minTickGap={30}
                    />
                    <YAxis 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1 }} />
                    <Area 
                        type="monotone" 
                        dataKey="visitors" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorVisitors)" 
                        animationDuration={1500}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
