import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, TooltipProps, XAxis } from "recharts";

const data = [
    { name: "Mon", inquiries: 4 },
    { name: "Tue", inquiries: 7 },
    { name: "Wed", inquiries: 5 },
    { name: "Thu", inquiries: 9 },
    { name: "Fri", inquiries: 12 },
    { name: "Sat", inquiries: 8 },
    { name: "Sun", inquiries: 10 },
];

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-lg border bg-card p-3 shadow-lg">
                <p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">
                        {payload[0].value}
                    </span>
                    <span className="text-xs text-muted-foreground">inquiries</span>
                </div>
            </div>
        );
    }
    return null;
};

export function InquiryChart() {
    return (
        <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid 
                        strokeDasharray="3 3" 
                        vertical={false} 
                        stroke="hsl(var(--border))" 
                        strokeOpacity={0.5} 
                    />
                    <XAxis 
                        dataKey="name" 
                        stroke="hsl(var(--muted-foreground))" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false}
                    />
                    <Tooltip 
                        content={<CustomTooltip />} 
                        cursor={{ fill: 'hsl(var(--muted) / 0.2)' }}
                    />
                    <Bar 
                        dataKey="inquiries" 
                        fill="hsl(var(--primary))" 
                        radius={[4, 4, 0, 0]}
                        animationDuration={1500}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
