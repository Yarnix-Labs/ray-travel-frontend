
import React, { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner";

export interface Notification {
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

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    markAllRead: () => void;
    markRead: (id: string) => void;
    deleteNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        toast.success("All notifications marked as read");
    };

    const markRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    };

    const deleteNotification = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
        toast.success("Notification removed");
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <NotificationContext.Provider value={{ 
            notifications, 
            unreadCount, 
            markAllRead, 
            markRead, 
            deleteNotification 
        }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error("useNotification must be used within a NotificationProvider");
    }
    return context;
}
