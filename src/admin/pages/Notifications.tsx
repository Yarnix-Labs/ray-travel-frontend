
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Bell, Check, Clock, Calendar, MessageSquare, AlertTriangle, Trash2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Notification {
    id: string;
    title: string;
    message: string;
    type: "booking" | "review" | "system" | "alert";
    isRead: boolean;
    createdAt: string;
}

const mockNotifications: Notification[] = [
    {
        id: "1",
        title: "New Booking Received",
        message: "John Doe booked 'Kandy Cultural Tour' for 2 people.",
        type: "booking",
        isRead: false,
        createdAt: "10 minutes ago"
    },
    {
        id: "2",
        title: "New Customer Review",
        message: "Sarah Johnson left a 5-star review for 'Sigiriya Day Trip'.",
        type: "review",
        isRead: false,
        createdAt: "2 hours ago"
    },
    {
        id: "3",
        title: "System Update",
        message: "The system will be undergoing maintenance tonight at 2 AM.",
        type: "system",
        isRead: true,
        createdAt: "1 day ago"
    },
    {
        id: "4",
        title: "High Demand Alert",
        message: "Bookings for December are trending 20% higher than last year.",
        type: "alert",
        isRead: true,
        createdAt: "2 days ago"
    }
];

export default function Notifications() {
    const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, isRead: true })));
        toast.success("All notifications marked as read");
    };

    const markRead = (id: string) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    };

    const deleteNotification = (id: string) => {
        setNotifications(notifications.filter(n => n.id !== id));
        toast.success("Notification removed");
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const getIcon = (type: Notification["type"]) => {
        switch (type) {
            case "booking": return <Calendar className="h-5 w-5 text-blue-500" />;
            case "review": return <MessageSquare className="h-5 w-5 text-green-500" />;
            case "alert": return <AlertTriangle className="h-5 w-5 text-amber-500" />;
            default: return <Bell className="h-5 w-5 text-gray-500" />;
        }
    };

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Notifications"
                description={`You have ${unreadCount} unread alert${unreadCount !== 1 ? 's' : ''}.`}
                action={{
                    label: "Mark all as read",
                    icon: <Check className="mr-2 h-4 w-4" />,
                    onClick: markAllRead
                }}
            />

            <div className="space-y-4 max-w-4xl">
                {notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <Card 
                            key={notification.id} 
                            className={cn(
                                "transition-all hover:shadow-md border-l-4",
                                notification.isRead ? "border-l-transparent bg-card/60" : "border-l-primary bg-card"
                            )}
                        >
                            <CardContent className="p-4 flex gap-4 items-start">
                                <div className={cn(
                                    "p-3 rounded-full flex items-center justify-center shrink-0",
                                    notification.isRead ? "bg-muted" : "bg-primary/10"
                                )}>
                                    {getIcon(notification.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className={cn("font-medium", !notification.isRead && "text-foreground font-semibold")}>
                                            {notification.title}
                                            {!notification.isRead && (
                                                <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary text-[10px] h-5 px-1.5">New</Badge>
                                            )}
                                        </h3>
                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                            <Clock className="h-3 w-3" /> {notification.createdAt}
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {!notification.isRead && (
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:bg-blue-500/10" onClick={() => markRead(notification.id)} title="Mark as read">
                                            <div className="h-2 w-2 rounded-full bg-blue-500" />
                                        </Button>
                                    )}
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => deleteNotification(notification.id)} title="Delete">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-12 text-muted-foreground">
                        <div className="bg-muted p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <Bell className="h-8 w-8 opacity-50" />
                        </div>
                        <p>No notifications to display.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
