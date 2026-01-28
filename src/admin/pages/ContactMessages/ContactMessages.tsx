
import { useState } from "react";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
    Search, 
    RefreshCcw, 
    Eye, 
    Trash2, 
    Reply, 
    Check,
    Mail,
    Phone,
    User,
    Calendar,
    Send,
    Archive,
    MessageSquare
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Mock Data
interface Message {
    id: string;
    status: 'unread' | 'read' | 'replied';
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    date: string;
    replies?: {
        text: string;
        date: string;
        sender: string;
    }[];
}

const initialMessages: Message[] = [
    {
        id: "MSG-001",
        status: "unread",
        name: "Alice Johnson",
        email: "alice@example.com",
        phone: "+1 234 567 8900",
        subject: "Inquiry about Sri Lanka Cultural Tour",
        message: "Hi, I am interested in booking the 7-day cultural tour. Can you tell me if there is availability for next month? Also, do you provide vegetarian meal options?",
        date: "2024-01-25T10:30:00",
    },
    {
        id: "MSG-002",
        status: "read",
        name: "Robert Smith",
        email: "robert.s@gmail.com",
        phone: "+44 7700 900077",
        subject: "Custom Honeymoon Package",
        message: "My fiancee and I are looking to visit Sri Lanka for our honeymoon in March. We'd like a mix of beach and hill country. Can you customize a package for us?",
        date: "2024-01-24T15:45:00",
    },
    {
        id: "MSG-003",
        status: "replied",
        name: "David Chen",
        email: "david.c@tech.com",
        phone: "+65 9123 4567",
        subject: "Airport Transfer Question",
        message: "Does the tour package include airport pick-up and drop-off? Our flight lands at 2 AM.",
        date: "2024-01-23T09:15:00",
        replies: [
            {
                text: "Hi David, Yes, all our packages include 24/7 airport transfers. A driver will be waiting for you.",
                date: "2024-01-23T11:00:00",
                sender: "Admin"
            }
        ]
    },
    {
        id: "MSG-004",
        status: "unread",
        name: "Sarah Williams",
        email: "sarah.w@outlook.com",
        phone: "+61 400 123 456",
        subject: "Group Booking Discount",
        message: "We are a group of 10 people planning to visit. Do you offer any group discounts?",
        date: "2024-01-26T08:20:00",
    }
];

export default function ContactMessages() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [replyText, setReplyText] = useState("");
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    // Filter messages
    const filteredMessages = messages.filter(msg => {
        const matchesFilter = filter === "all" || msg.status === filter;
        const matchesSearch = 
            msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            msg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            msg.subject.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handleViewMessage = (msg: Message) => {
        // Mark as read if unread
        if (msg.status === "unread") {
            const updatedMessages = messages.map(m => 
                m.id === msg.id ? { ...m, status: "read" as const } : m
            );
            setMessages(updatedMessages);
            setSelectedMessage({ ...msg, status: "read" });
        } else {
            setSelectedMessage(msg);
        }
        setIsSheetOpen(true);
        setReplyText("");
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this message? This action cannot be undone.")) {
            setMessages(messages.filter(m => m.id !== id));
            toast.success("Message deleted successfully");
            if (selectedMessage?.id === id) {
                setIsSheetOpen(false);
            }
        }
    };

    const handleSendReply = () => {
        if (!replyText.trim() || !selectedMessage) return;

        const newReply = {
            text: replyText,
            date: new Date().toISOString(),
            sender: "Admin"
        };

        const updatedMessages = messages.map(m => 
            m.id === selectedMessage.id 
                ? { 
                    ...m, 
                    status: "replied" as const, 
                    replies: [...(m.replies || []), newReply] 
                  } 
                : m
        );

        setMessages(updatedMessages);
        setSelectedMessage({
            ...selectedMessage,
            status: "replied",
            replies: [...(selectedMessage.replies || []), newReply]
        });

        setReplyText("");
        toast.success("Reply sent successfully");
    };

    const handleMarkAsRead = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const updatedMessages = messages.map(m => 
            m.id === id ? { ...m, status: "read" as const } : m
        );
        setMessages(updatedMessages);
        toast.success("Marked as read");
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "unread":
                return <Badge className="bg-blue-500 hover:bg-blue-600">Unread</Badge>;
            case "replied":
                return <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">Replied</Badge>;
            default:
                return <Badge variant="secondary">Read</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Contact Messages"
                description="Manage and reply to customer enquiries"
            >
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search messages..."
                            className="pl-9 w-[200px] lg:w-[300px]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Select value={filter} onValueChange={setFilter}>
                        <SelectTrigger className="w-[140px]">
                            <div className="flex items-center gap-2">
                                <div className="p-0.5 rounded-full bg-primary/10">
                                    <Archive className="w-3 h-3 text-primary" />
                                </div>
                                <SelectValue placeholder="Filter" />
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Messages</SelectItem>
                            <SelectItem value="unread">Unread</SelectItem>
                            <SelectItem value="read">Read</SelectItem>
                            <SelectItem value="replied">Replied</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button 
                        variant="outline" 
                        size="icon"
                        onClick={() => {
                            setMessages(initialMessages);
                            toast.success("Refreshed");
                        }}
                    >
                        <RefreshCcw className="h-4 w-4" />
                    </Button>
                </div>
            </AdminPageHeader>

            {/* Overview Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Total Messages</p>
                            <p className="text-2xl font-bold">{messages.length}</p>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-full text-primary">
                            <MessageSquare className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Unread Messages</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {messages.filter(m => m.status === 'unread').length}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                            <Mail className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Replied</p>
                            <p className="text-2xl font-bold text-green-600">
                                {messages.filter(m => m.status === 'replied').length}
                            </p>
                        </div>
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
                            <Reply className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="border-none shadow-sm bg-card">
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50">
                                <TableHead className="w-[100px]">Status</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead className="hidden md:table-cell">Subject</TableHead>
                                <TableHead className="hidden lg:table-cell">Preview</TableHead>
                                <TableHead className="w-[180px]">Date</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredMessages.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        No messages found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredMessages.map((msg) => (
                                    <TableRow 
                                        key={msg.id}
                                        className={cn(
                                            "cursor-pointer transition-colors group",
                                            msg.status === "unread" ? "bg-blue-50/30 font-medium" : ""
                                        )}
                                        onClick={() => handleViewMessage(msg)}
                                    >
                                        <TableCell>{getStatusBadge(msg.status)}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{msg.name}</span>
                                                <span className="text-xs text-muted-foreground">{msg.email}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell font-medium max-w-[200px] truncate">
                                            {msg.subject}
                                        </TableCell>
                                        <TableCell className="hidden lg:table-cell max-w-[300px] truncate text-muted-foreground">
                                            {msg.message}
                                        </TableCell>
                                        <TableCell className="text-muted-foreground text-sm">
                                            {new Date(msg.date).toLocaleDateString()}
                                            <span className="block text-xs opacity-70">
                                                {new Date(msg.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {msg.status === "unread" && (
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500" onClick={(e) => handleMarkAsRead(e, msg.id)} title="Mark as Read">
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => handleViewMessage(msg)}>
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
                {/* Pagination Placeholder */}
                <div className="flex items-center justify-end space-x-2 py-4 px-4">
                    <div className="flex-1 text-sm text-muted-foreground">
                        Showing {filteredMessages.length} of {messages.length} messages
                    </div>
                    <div className="space-x-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm" disabled>Next</Button>
                    </div>
                </div>
            </Card>

            {/* Message Detail Drawer */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetContent className="sm:max-w-xl overflow-y-auto w-full">
                    {selectedMessage && (
                        <div className="space-y-6 pb-8">
                            <SheetHeader className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-2">
                                        {getStatusBadge(selectedMessage.status)}
                                        <span className="text-xs text-muted-foreground flex items-center bg-muted px-2 rounded-md font-mono">
                                            {selectedMessage.id}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                            onClick={() => handleDelete(selectedMessage.id)}
                                            title="Delete Message"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                
                                <Separator />
                                
                                <div className="grid gap-4 bg-muted/30 p-4 rounded-lg border border-border/50">
                                    <div className="flex items-start gap-4">
                                        <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-lg">{selectedMessage.name}</p>
                                            <p className="text-sm text-muted-foreground">Customer</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ml-9">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Mail className="h-4 w-4 text-primary" />
                                            <a href={`mailto:${selectedMessage.email}`} className="hover:underline">{selectedMessage.email}</a>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm">
                                            <Phone className="h-4 w-4 text-primary" />
                                            <a href={`tel:${selectedMessage.phone}`} className="hover:underline">{selectedMessage.phone}</a>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm sm:col-span-2">
                                            <Calendar className="h-4 w-4 text-primary" />
                                            <span>
                                                {new Date(selectedMessage.date).toLocaleDateString(undefined, {
                                                    weekday: 'long', 
                                                    year: 'numeric', 
                                                    month: 'long', 
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <SheetTitle className="text-xl font-bold">{selectedMessage.subject}</SheetTitle>
                                    <div className="mt-4 p-4 bg-background border rounded-lg shadow-sm whitespace-pre-wrap leading-relaxed text-sm">
                                        {selectedMessage.message}
                                    </div>
                                </div>
                            </SheetHeader>

                            <Separator />

                            {/* Reply History */}
                            {selectedMessage.replies && selectedMessage.replies.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-sm font-semibold flex items-center gap-2">
                                        <Reply className="h-4 w-4" /> History
                                    </h3>
                                    <div className="space-y-4 pl-4 border-l-2 border-muted">
                                        {selectedMessage.replies.map((reply, i) => (
                                            <div key={i} className="space-y-1">
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <span className="font-semibold text-primary">{reply.sender}</span>
                                                    <span>•</span>
                                                    <span>{new Date(reply.date).toLocaleString()}</span>
                                                </div>
                                                <p className="text-sm bg-muted/50 p-3 rounded-lg">
                                                    {reply.text}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                    <Separator />
                                </div>
                            )}

                            {/* Reply Form */}
                            <div className="space-y-4 bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/20">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-sm">Reply to Customer</h3>
                                    <Badge variant="outline" className="bg-background">Draft</Badge>
                                </div>
                                <div className="space-y-3">
                                    <div className="grid gap-1.5 s-2">
                                        <label className="text-xs font-medium text-muted-foreground">Subject</label>
                                        <Input value={`Re: ${selectedMessage.subject}`} disabled className="bg-background/80" />
                                    </div>
                                    <div className="gap-1.5">
                                        <label className="text-xs font-medium text-muted-foreground">Message</label>
                                        <Textarea 
                                            placeholder="Type your reply here..." 
                                            className="min-h-[150px] bg-background"
                                            value={replyText}
                                            onChange={(e) => setReplyText(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex items-center justify-end gap-3 pt-2">
                                        <Button variant="ghost" size="sm" onClick={() => toast.success("Draft saved")}>Save Draft</Button>
                                        <Button size="sm" onClick={handleSendReply} className="gap-2">
                                            <Send className="h-3.5 w-3.5" /> Send Reply
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    );
}
