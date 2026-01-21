
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Map, FileText, Palmtree, TrendingUp, TrendingDown, Users, Activity } from "lucide-react";
import { OverviewChart } from "@/admin/components/dashboard/OverviewChart";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string;
    description: string;
    icon: React.ElementType;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
    className?: string;
}

function StatCard({ title, value, description, icon: Icon, trend, trendValue, className }: StatCardProps) {
    return (
        <Card className={cn("overflow-hidden", className)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <div className="p-2 bg-primary/10 rounded-full">
                    <Icon className="h-4 w-4 text-primary" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                    {trend === "up" && <TrendingUp className="mr-1 h-3 w-3 text-green-500" />}
                    {trend === "down" && <TrendingDown className="mr-1 h-3 w-3 text-red-500" />}
                    <span className={cn(
                        trend === "up" && "text-green-500",
                        trend === "down" && "text-red-500"
                    )}>
                        {trendValue}
                    </span>
                    <span className="ml-1">{description}</span>
                </div>
            </CardContent>
        </Card>
    );
}

export default function Dashboard() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Tour Packages"
                    value="12"
                    description="from last month"
                    trend="up"
                    trendValue="+15%"
                    icon={Briefcase}
                />
                <StatCard
                    title="Active Blog Posts"
                    value="24"
                    description="from last week"
                    trend="up"
                    trendValue="+4.5%"
                    icon={FileText}
                />
                <StatCard
                    title="Destinations"
                    value="45"
                    description="new regions added"
                    trend="up"
                    trendValue="+2"
                    icon={Map}
                />
                <StatCard
                    title="Site Visitors"
                    value="12.5k"
                    description="from yesterday"
                    trend="down"
                    trendValue="-1.2%"
                    icon={Users}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Visitor Overview</CardTitle>
                        <CardDescription>
                            Monthly visitor traffic trends for the current year.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <OverviewChart />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            Latest actions performed across the system.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {[
                                { title: 'New Tour "Kandy Cultural"', time: '2 hours ago', icon: Briefcase, color: "text-blue-500" },
                                { title: 'Blog "Top 10 Beaches" Updated', time: '5 hours ago', icon: FileText, color: "text-green-500" },
                                { title: 'New Review Received', time: '1 day ago', icon: Users, color: "text-orange-500" },
                                { title: 'Destination "Sigiriya" Edited', time: '2 days ago', icon: Map, color: "text-purple-500" },
                                { title: 'System Backup Completed', time: '3 days ago', icon: Activity, color: "text-gray-500" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">{item.title}</p>
                                        <p className="text-sm text-muted-foreground">{item.time}</p>
                                    </div>
                                    <div className="ml-auto font-medium">
                                        <item.icon className={cn("h-4 w-4", item.color)} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
