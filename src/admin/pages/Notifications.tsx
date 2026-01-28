
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Check, Clock, Calendar, MessageSquare, AlertTriangle, Trash2, CheckCircle2, Search, Filter, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNotification, Notification } from "@/admin/context/NotificationContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Notifications() {
    const { notifications, markAllRead, markRead, deleteNotification, unreadCount } = useNotification();
    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    
    // Pagination States
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [activeTab, setActiveTab] = useState("all");

    // Reset pagination when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, typeFilter, activeTab]);

    const getIcon = (type: Notification["type"]) => {
        switch (type) {
            case "booking": return <Calendar className="h-5 w-5 text-blue-500" />;
            case "review": return <MessageSquare className="h-5 w-5 text-green-500" />;
            case "alert": return <AlertTriangle className="h-5 w-5 text-amber-500" />;
            default: return <Bell className="h-5 w-5 text-gray-500" />;
        }
    };

    const getBgColor = (type: Notification["type"]) => {
        switch (type) {
            case "booking": return "bg-blue-500/10";
            case "review": return "bg-green-500/10";
            case "alert": return "bg-amber-500/10";
            default: return "bg-gray-500/10";
        }
    };

    const filteredNotifications = useMemo(() => {
        return notifications.filter(n => {
            const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                n.message.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesType = typeFilter === "all" || n.type === typeFilter;
            const matchesStatus = activeTab === "all" ? true : 
                                activeTab === "unread" ? !n.isRead : n.isRead;
            
            return matchesSearch && matchesType && matchesStatus;
        });
    }, [notifications, searchQuery, typeFilter, activeTab]);

    const paginatedNotifications = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;
        return filteredNotifications.slice(start, end);
    }, [filteredNotifications, currentPage, pageSize]);

    const NotificationList = ({ items }: { items: Notification[] }) => {
        if (filteredNotifications.length === 0) {
            return (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <Bell className="w-8 h-8 text-muted-foreground/50" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-1">No notifications found</h3>
                    <p className="text-muted-foreground text-sm max-w-sm">
                        {searchQuery || typeFilter !== "all" 
                            ? "Try adjusting your filters to find what you're looking for." 
                            : "You're all caught up! No notifications to display."}
                    </p>
                </div>
            );
        }

        return (
            <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                    {items.map((notification) => (
                        <motion.div
                            key={notification.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div 
                                className={cn(
                                    "group relative flex gap-4 p-4 rounded-xl border transition-all duration-200 hover:shadow-md",
                                    notification.isRead 
                                        ? "bg-card/50 border-border opacity-75 hover:opacity-100" 
                                        : "bg-card border-l-4 border-l-primary shadow-sm"
                                )}
                            >
                                <div className={cn(
                                    "h-10 w-10 rounded-full flex items-center justify-center shrink-0 transition-colors mt-0.5",
                                    notification.isRead ? "bg-muted" : getBgColor(notification.type)
                                )}>
                                    {getIcon(notification.type)}
                                </div>
                                <div className="flex-1 min-w-0 space-y-1">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <h3 className={cn("text-sm font-medium truncate", !notification.isRead && "text-foreground font-semibold")}>
                                                {notification.title}
                                            </h3>
                                            {!notification.isRead && (
                                                <Badge variant="secondary" className="h-5 px-1.5 text-[10px] bg-primary/10 text-primary hover:bg-primary/20">New</Badge>
                                            )}
                                        </div>
                                        <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0 whitespace-nowrap">
                                            <Clock className="h-3 w-3" /> {notification.createdAt}
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                        {notification.message}
                                    </p>
                                </div>
                                <div className="flex flex-col gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity justify-center">
                                    {!notification.isRead && (
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            className="h-8 w-8 text-blue-500 hover:bg-blue-500/10 hover:text-blue-600" 
                                            onClick={() => markRead(notification.id)} 
                                            title="Mark as read"
                                        >
                                            <CheckCircle2 className="h-4 w-4" />
                                        </Button>
                                    )}
                                    <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10" 
                                        onClick={() => deleteNotification(notification.id)} 
                                        title="Delete"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="p-6 space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
                        <p className="text-muted-foreground mt-1">
                            Stay updated with booking alerts, system messages, and activities.
                        </p>
                    </div>
                     <div className="flex gap-2">
                        {unreadCount > 0 && (
                            <Button 
                                onClick={markAllRead} 
                                variant="outline"
                                className="gap-2"
                            >
                                <Check className="w-4 h-4" />
                                Mark all as read
                            </Button>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <Card className="border border-border bg-white dark:bg-card shadow-sm">
                    <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
                        <div className="p-4 border-b border-border space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <TabsList className="bg-muted/50 p-1 h-10 w-fit">
                                    <TabsTrigger value="all" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        All Notifications
                                        <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-[10px]">{notifications.length}</Badge>
                                    </TabsTrigger>
                                    <TabsTrigger value="unread" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        Unread
                                        {unreadCount > 0 && (
                                            <Badge variant="default" className="ml-2 h-5 px-1.5 text-[10px] bg-primary text-primary-foreground">{unreadCount}</Badge>
                                        )}
                                    </TabsTrigger>
                                    <TabsTrigger value="read" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        Read
                                    </TabsTrigger>
                                </TabsList>

                                <div className="flex items-center gap-2 flex-1 sm:justify-end">
                                    <div className="relative w-full max-w-xs">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input 
                                            placeholder="Search..." 
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-9 h-9 bg-background"
                                        />
                                    </div>
                                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                                        <SelectTrigger className="w-[130px] h-9 bg-background">
                                            <div className="flex items-center gap-2">
                                                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                                                <SelectValue placeholder="Type" />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="booking">Bookings</SelectItem>
                                            <SelectItem value="review">Reviews</SelectItem>
                                            <SelectItem value="system">System</SelectItem>
                                            <SelectItem value="alert">Alerts</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        <CardContent className="p-0">
                            <ScrollArea className="h-[600px] p-4">
                                <TabsContent value="all" className="mt-0 space-y-4">
                                    <NotificationList items={paginatedNotifications} />
                                </TabsContent>
                                <TabsContent value="unread" className="mt-0 space-y-4">
                                    <NotificationList items={paginatedNotifications} />
                                </TabsContent>
                                <TabsContent value="read" className="mt-0 space-y-4">
                                    <NotificationList items={paginatedNotifications} />
                                </TabsContent>
                            </ScrollArea>
                            
                            {/* Pagination */}
                            <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10">
                                <div className="text-sm text-muted-foreground">
                                    Showing {Math.min((currentPage - 1) * pageSize + 1, filteredNotifications.length)} to {Math.min(currentPage * pageSize, filteredNotifications.length)} of {filteredNotifications.length} notifications
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-muted-foreground">Rows</span>
                                        <Select value={String(pageSize)} onValueChange={(val) => { setPageSize(Number(val)); setCurrentPage(1); }}>
                                            <SelectTrigger className="w-[70px] h-8 bg-background">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="5">5</SelectItem>
                                                <SelectItem value="10">10</SelectItem>
                                                <SelectItem value="20">20</SelectItem>
                                                <SelectItem value="50">50</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    
                                    <div className="flex items-center gap-1">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setCurrentPage(1)}
                                            disabled={currentPage === 1}
                                        >
                                            <ChevronsLeft className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                            disabled={currentPage === 1}
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                        </Button>
                                        <span className="text-sm font-medium w-6 text-center">{currentPage}</span>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredNotifications.length / pageSize), p + 1))}
                                            disabled={currentPage >= Math.ceil(filteredNotifications.length / pageSize)}
                                        >
                                            <ChevronRight className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setCurrentPage(Math.ceil(filteredNotifications.length / pageSize))}
                                            disabled={currentPage >= Math.ceil(filteredNotifications.length / pageSize)}
                                        >
                                            <ChevronsRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Tabs>
                </Card>
            </div>
        </div>
    );
}
