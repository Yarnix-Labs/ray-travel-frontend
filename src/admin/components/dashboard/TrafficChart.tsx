import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, TooltipProps } from "recharts";

const data = [
    { name: "Organic Search", value: 45, color: "hsl(var(--primary))" },
    { name: "Direct", value: 25, color: "#10b981" },
    { name: "Social Media", value: 20, color: "#8b5cf6" },
    { name: "Referral", value: 10, color: "#f59e0b" },
];

const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-lg border bg-card p-3 shadow-lg">
                <div className="flex items-center gap-2">
                    <div 
                        className="w-2 h-2 rounded-full" 
                        style={{ backgroundColor: payload[0].payload.color }}
                    />
                    <span className="text-sm font-medium text-muted-foreground">
                        {payload[0].name}
                    </span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-foreground">
                        {payload[0].value}%
                    </span>
                </div>
            </div>
        );
    }
    return null;
};

export function TrafficChart() {
    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-4 flex-wrap">
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
