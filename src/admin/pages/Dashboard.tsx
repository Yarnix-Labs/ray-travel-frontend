
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Map, FileText, Users, TrendingUp, TrendingDown, Activity, Star, Image } from "lucide-react";
import { OverviewChart } from "@/admin/components/dashboard/OverviewChart";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string;
    description: string;
    icon: React.ElementType;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
    iconColor?: string;
    iconBgColor?: string;
}

function StatCard({ 
    title, 
    value, 
    description, 
    icon: Icon, 
    trend, 
    trendValue,
    iconColor = "text-primary",
    iconBgColor = "bg-primary/10"
}: StatCardProps) {
    return (
        <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <div className={cn("p-2.5 rounded-xl transition-transform group-hover:scale-110", iconBgColor)}>
                    <Icon className={cn("h-5 w-5", iconColor)} />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold tracking-tight">{value}</div>
                <div className="flex items-center text-sm mt-2">
                    {trend === "up" && (
                        <div className="flex items-center text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full mr-2">
                            <TrendingUp className="mr-1 h-3.5 w-3.5" />
                            <span className="font-medium">{trendValue}</span>
                        </div>
                    )}
                    {trend === "down" && (
                        <div className="flex items-center text-rose-500 bg-rose-50 dark:bg-rose-500/10 px-2 py-0.5 rounded-full mr-2">
                            <TrendingDown className="mr-1 h-3.5 w-3.5" />
                            <span className="font-medium">{trendValue}</span>
                        </div>
                    )}
                    <span className="text-muted-foreground">{description}</span>
                </div>
            </CardContent>
        </Card>
    );
}

interface ActivityItem {
    title: string;
    time: string;
    icon: React.ElementType;
    iconColor: string;
    iconBg: string;
}

const recentActivity: ActivityItem[] = [
    { 
        title: 'New Tour "Kandy Cultural" added', 
        time: '2 hours ago', 
        icon: Briefcase, 
        iconColor: "text-blue-600",
        iconBg: "bg-blue-100 dark:bg-blue-500/20"
    },
    { 
        title: 'Blog "Top 10 Beaches" updated', 
        time: '5 hours ago', 
        icon: FileText, 
        iconColor: "text-emerald-600",
        iconBg: "bg-emerald-100 dark:bg-emerald-500/20"
    },
    { 
        title: 'New 5-star review received', 
        time: '1 day ago', 
        icon: Star, 
        iconColor: "text-amber-600",
        iconBg: "bg-amber-100 dark:bg-amber-500/20"
    },
    { 
        title: 'Destination "Sigiriya" edited', 
        time: '2 days ago', 
        icon: Map, 
        iconColor: "text-violet-600",
        iconBg: "bg-violet-100 dark:bg-violet-500/20"
    },
    { 
        title: '12 new images uploaded', 
        time: '3 days ago', 
        icon: Image, 
        iconColor: "text-pink-600",
        iconBg: "bg-pink-100 dark:bg-pink-500/20"
    },
];

export default function Dashboard() {
    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Tour Packages"
                    value="12"
                    description="from last month"
                    trend="up"
                    trendValue="+15%"
                    icon={Briefcase}
                    iconColor="text-primary"
                    iconBgColor="bg-primary/10"
                />
                <StatCard
                    title="Active Blog Posts"
                    value="24"
                    description="from last week"
                    trend="up"
                    trendValue="+4.5%"
                    icon={FileText}
                    iconColor="text-emerald-600"
                    iconBgColor="bg-emerald-100 dark:bg-emerald-500/10"
                />
                <StatCard
                    title="Destinations"
                    value="45"
                    description="new this month"
                    trend="up"
                    trendValue="+2"
                    icon={Map}
                    iconColor="text-violet-600"
                    iconBgColor="bg-violet-100 dark:bg-violet-500/10"
                />
                <StatCard
                    title="Site Visitors"
                    value="12.5k"
                    description="from yesterday"
                    trend="down"
                    trendValue="-1.2%"
                    icon={Users}
                    iconColor="text-amber-600"
                    iconBgColor="bg-amber-100 dark:bg-amber-500/10"
                />
            </div>

            {/* Charts and Activity Grid */}
            <div className="grid gap-5 lg:grid-cols-7">
                {/* Visitor Overview Chart */}
                <Card className="lg:col-span-4 border-0 shadow-sm bg-card">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-semibold">Visitor Overview</CardTitle>
                        <CardDescription>
                            Monthly visitor traffic trends for the current year.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <OverviewChart />
                    </CardContent>
                </Card>

                {/* Recent Activity Timeline */}
                <Card className="lg:col-span-3 border-0 shadow-sm bg-card">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
                        <CardDescription>
                            Latest actions across the system.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border" />
                            
                            <div className="space-y-5">
                                {recentActivity.map((item, i) => (
                                    <div 
                                        key={i} 
                                        className="flex items-start gap-4 group cursor-pointer relative"
                                    >
                                        {/* Icon */}
                                        <div className={cn(
                                            "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-110",
                                            item.iconBg
                                        )}>
                                            <item.icon className={cn("h-4 w-4", item.iconColor)} />
                                        </div>
                                        
                                        {/* Content */}
                                        <div className="flex-1 min-w-0 pt-1">
                                            <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                                                {item.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1.5">
                                                {item.time}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
