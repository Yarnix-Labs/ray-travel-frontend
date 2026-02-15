
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Map, FileText, Users, TrendingUp, TrendingDown, Star, Image, MessageSquare, CalendarCheck, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { VisitorChart } from "@/admin/components/dashboard/VisitorChart";
import { InquiryChart } from "@/admin/components/dashboard/InquiryChart";
import { CountryChart } from "@/admin/components/dashboard/CountryChart";
import { TrafficChart } from "@/admin/components/dashboard/TrafficChart";
import { DeviceChart } from "@/admin/components/dashboard/DeviceChart";
import { PopularPackagesTable } from "@/admin/components/dashboard/PopularPackagesTable";
import { useEffect, useState } from "react";
import { dashboardService } from "@/admin/services/dashboardService";
import { toast } from "sonner";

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
                    <span className="text-muted-foreground ml-1">{description}</span>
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
        title: 'New Inquiry from Sarah W.', 
        time: '10 mins ago', 
        icon: Users, 
        iconColor: "text-blue-600",
        iconBg: "bg-blue-100 dark:bg-blue-500/20"
    },
    { 
        title: 'New Message from Robert S.', 
        time: '45 mins ago', 
        icon: MessageSquare, 
        iconColor: "text-purple-600",
        iconBg: "bg-purple-100 dark:bg-purple-500/20"
    },
    { 
        title: 'Booking Confirmed: MSG-003', 
        time: '2 hours ago', 
        icon: CalendarCheck, 
        iconColor: "text-emerald-600",
        iconBg: "bg-emerald-100 dark:bg-emerald-500/20"
    },
    { 
        title: 'New Tour "Kandy Cultural" added', 
        time: '5 hours ago', 
        icon: Briefcase, 
        iconColor: "text-amber-600",
        iconBg: "bg-amber-100 dark:bg-amber-500/20"
    },
    { 
        title: 'Blog "Top 10 Beaches" updated', 
        time: '1 day ago', 
        icon: FileText, 
        iconColor: "text-cyan-600",
        iconBg: "bg-cyan-100 dark:bg-cyan-500/20"
    },
];

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalBookingsCurrentMonth: 0,
        confirmedBookingsCurrentMonth: 0,
        conversionRateCurrentMonth: 0,
        unreadMessages: 0,
    });
    const [weeklyBookings, setWeeklyBookings] = useState<{ day: string; count: number }[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setIsLoading(true);
            // Fetch both stats and analytics in parallel
            const [statsResponse, analyticsResponse] = await Promise.all([
                dashboardService.getStats(),
                dashboardService.getAnalytics(),
            ]);
            
            if (statsResponse.success && statsResponse.data) {
                setStats(statsResponse.data);
            }
            
            if (analyticsResponse.success && analyticsResponse.data) {
                setWeeklyBookings(analyticsResponse.data.weeklyBookings);
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            toast.error("Failed to load dashboard data");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* 1. Header is handled by layout, so we start with stats */}
            
            {/* KPI Cards Row */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                <StatCard
                    title="Total Visitors"
                    value="42.5k"
                    description="last 30 days"
                    trend="up"
                    trendValue="+12%"
                    icon={Users}
                    iconColor="text-blue-600"
                    iconBgColor="bg-blue-100 dark:bg-blue-500/10"
                />
                <StatCard
                    title="Booking Inquiries"
                    value={isLoading ? "-" : stats.totalBookingsCurrentMonth.toString()}
                    description="this month"
                    trend="up"
                    trendValue="+8%"
                    icon={FileText}
                    iconColor="text-purple-600"
                    iconBgColor="bg-purple-100 dark:bg-purple-500/10"
                />
                <StatCard
                    title="Confirmed Bookings"
                    value={isLoading ? "-" : stats.confirmedBookingsCurrentMonth.toString()}
                    description="this month"
                    trend="up"
                    trendValue="+15%"
                    icon={CalendarCheck}
                    iconColor="text-emerald-600"
                    iconBgColor="bg-emerald-100 dark:bg-emerald-500/10"
                />
                <StatCard
                    title="Conversion Rate"
                    value={isLoading ? "-" : `${stats.conversionRateCurrentMonth}%`}
                    description="avg. rate"
                    trend="down"
                    trendValue="-0.5%"
                    icon={TrendingUp}
                    iconColor="text-amber-600"
                    iconBgColor="bg-amber-100 dark:bg-amber-500/10"
                />
                <StatCard
                    title="Unread Messages"
                    value={isLoading ? "-" : stats.unreadMessages.toString()}
                    description="needs attention"
                    trend="neutral"
                    trendValue=""
                    icon={MessageSquare}
                    iconColor="text-rose-600"
                    iconBgColor="bg-rose-100 dark:bg-rose-500/10"
                />
            </div>

            {/* Row 1: Main Chart */}
            <div className="grid gap-5 lg:grid-cols-3">
                <Card className="lg:col-span-2 border-0 shadow-sm bg-card">
                    <CardHeader>
                        <CardTitle className="text-lg">Website Visitors</CardTitle>
                        <CardDescription>
                            Traffic overview for the last 30 days
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <VisitorChart />
                    </CardContent>
                </Card>

                {/* Recent Activity Panel */}
                <Card className="border-0 shadow-sm bg-card flex flex-col">
                    <CardHeader>
                        <CardTitle className="text-lg">Recent Activity</CardTitle>
                        <CardDescription>Latest actions across the platform</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto pr-2">
                        <div className="relative pl-4 border-l border-border space-y-6">
                            {recentActivity.map((item, i) => (
                                <div key={i} className="relative group">
                                    <div className={cn(
                                        "absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-background transition-colors", 
                                        i === 0 ? "bg-primary animate-pulse" : "bg-muted-foreground/30 group-hover:bg-primary/60"
                                    )} />
                                    <div className="flex flex-col gap-1">
                                        <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                                            {item.title}
                                        </p>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <item.icon className="w-3 h-3" />
                                            <span>{item.time}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Row 2: Secondary Charts */}
            <div className="grid gap-5 md:grid-cols-3">
                <Card className="border-0 shadow-sm bg-card">
                    <CardHeader>
                        <CardTitle className="text-base">Booking Inquiries</CardTitle>
                        <CardDescription>Weekly trend</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <InquiryChart data={weeklyBookings} />
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-card">
                    <CardHeader>
                        <CardTitle className="text-base">Top Countries</CardTitle>
                        <CardDescription>By visitor count</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CountryChart />
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-card">
                    <CardHeader>
                        <CardTitle className="text-base">Traffic Sources</CardTitle>
                        <CardDescription>Where users come from</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <TrafficChart />
                    </CardContent>
                </Card>
            </div>

            {/* Row 3: Popular Packages & Devices */}
            <div className="grid gap-5 lg:grid-cols-3">
                <Card className="lg:col-span-2 border-0 shadow-sm bg-card">
                    <CardHeader>
                        <CardTitle className="text-lg">Popular Tour Packages</CardTitle>
                        <CardDescription>Most viewed and booked packages this month</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PopularPackagesTable />
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-card">
                    <CardHeader>
                        <CardTitle className="text-base">Device Types</CardTitle>
                        <CardDescription>User device breakdown</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DeviceChart />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
