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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
    Search,
    RefreshCcw,
    Eye,
    Plus,
    Filter,
    MessageSquare,
    Paperclip,
    Send,
    AlertCircle,
    CheckCircle2,
    Clock,
    HelpCircle,
    FileText,
    MoreHorizontal
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// --- Types ---

type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";
type TicketPriority = "Low" | "Normal" | "Urgent";
type TicketCategory = "Bug" | "Feature Request" | "Technical" | "UI Problem";

interface Ticket {
    id: string;
    subject: string;
    category: TicketCategory;
    priority: TicketPriority;
    status: TicketStatus;
    lastUpdated: string;
    createdDate: string;
    description: string;
    messages: {
        id: string;
        sender: "user" | "admin" | "system";
        name: string;
        message: string;
        timestamp: string;
        attachments?: string[];
    }[];
}

// --- Mock Data ---

const mockTickets: Ticket[] = [
    {
        id: "SUP-1023",
        subject: "Login page not loading on mobile",
        category: "Bug",
        priority: "Urgent",
        status: "Open",
        lastUpdated: "2 hours ago",
        createdDate: "2024-01-26 09:30 AM",
        description: "When I try to login from my iPhone using Chrome, the login button doesn't respond.",
        messages: [
            {
                id: "m1",
                sender: "user",
                name: "John Doe",
                message: "When I try to login from my iPhone using Chrome, the login button doesn't respond. I've tried clearing cache but it persists.",
                timestamp: "2 hours ago",
                attachments: ["screenshot_error.png"]
            }
        ]
    },
    {
        id: "SUP-1024",
        subject: "Add export to PDF feature",
        category: "Feature Request",
        priority: "Normal",
        status: "In Progress",
        lastUpdated: "5 hours ago",
        createdDate: "2024-01-25 02:15 PM",
        description: "We need a way to export the monthly booking report as a PDF file directly from the dashboard.",
        messages: [
            {
                id: "m1",
                sender: "user",
                name: "Sarah Smith",
                message: "We need a way to export the monthly booking report as a PDF file directly from the dashboard.",
                timestamp: "1 day ago"
            },
            {
                id: "m2",
                sender: "admin",
                name: "Support Team",
                message: "Thanks for the suggestion, Sarah. I've added this to our roadmap. We plan to implement it in the next sprint.",
                timestamp: "5 hours ago"
            },
            {
                id: "m3",
                sender: "system",
                name: "System",
                message: "Status changed to In Progress",
                timestamp: "5 hours ago"
            }
        ]
    },
    {
        id: "SUP-1020",
        subject: "Incorrect font size in sidebar",
        category: "UI Problem",
        priority: "Low",
        status: "Resolved",
        lastUpdated: "1 day ago",
        createdDate: "2024-01-24 11:00 AM",
        description: "The sidebar font looks smaller after the recent update.",
        messages: [
            {
                id: "m1",
                sender: "user",
                name: "Mike Brown",
                message: "The sidebar font looks smaller after the recent update.",
                timestamp: "2 days ago"
            },
            {
                id: "m2",
                sender: "admin",
                name: "Support Team",
                message: "This has been fixed in the latest deployment. Please hard refresh your browser.",
                timestamp: "1 day ago"
            },
            {
                id: "m3",
                sender: "system",
                name: "System",
                message: "Status changed to Resolved",
                timestamp: "1 day ago"
            }
        ]
    },
    {
        id: "SUP-1018",
        subject: "API connection timeout error",
        category: "Technical",
        priority: "Urgent",
        status: "Closed",
        lastUpdated: "3 days ago",
        createdDate: "2024-01-22 04:45 PM",
        description: "Getting 504 Gateway Timeout when fetching large datasets.",
        messages: [
            {
                id: "m1",
                sender: "user",
                name: "Dev Team",
                message: "Getting 504 Gateway Timeout when fetching large datasets via the public API.",
                timestamp: "3 days ago"
            }
        ]
    }
];

// --- Components ---

export default function SupportDesk() {
    const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    // Filters
    const filteredTickets = tickets.filter(ticket => {
        const matchesSearch = 
            ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
            ticket.subject.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
        const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter;
        return matchesSearch && matchesStatus && matchesPriority;
    });

    const getStatusBadge = (status: TicketStatus) => {
        switch (status) {
            case "Open": return <Badge className="bg-blue-500 hover:bg-blue-600">Open</Badge>;
            case "In Progress": return <Badge className="bg-amber-500 hover:bg-amber-600">In Progress</Badge>;
            case "Resolved": return <Badge className="bg-green-500 hover:bg-green-600">Resolved</Badge>;
            case "Closed": return <Badge variant="secondary">Closed</Badge>;
            default: return <Badge variant="outline">{status}</Badge>;
        }
    };

    const getPriorityBadge = (priority: TicketPriority) => {
        switch (priority) {
            case "Urgent": return <Badge variant="destructive" className="bg-red-500/15 text-red-600 hover:bg-red-500/25 border-red-200">Urgent</Badge>;
            case "Normal": return <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">Normal</Badge>;
            case "Low": return <Badge variant="secondary" className="text-muted-foreground">Low</Badge>;
        }
    };

    const handleCreateTicket = () => {
        toast.success("Ticket created successfully");
        setIsCreateOpen(false);
    };

    const handleViewTicket = (ticket: Ticket) => {
        setSelectedTicket(ticket);
        setIsDetailOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* 1. Page Header */}
            <AdminPageHeader
                heading="Support / Help Desk"
                description="Contact the development team for technical support"
            >
                <div className="flex items-center gap-2">
                    <Button onClick={() => setIsCreateOpen(true)} className="gap-2 shadow-sm">
                        <Plus className="h-4 w-4" /> Create New Ticket
                    </Button>
                </div>
            </AdminPageHeader>

            {/* 1.5 Stats Overview */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="shadow-sm border-none bg-card">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Tickets</p>
                            <h3 className="text-2xl font-bold mt-1">{tickets.length}</h3>
                        </div>
                        <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <FileText className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-none bg-card">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Open Tickets</p>
                            <h3 className="text-2xl font-bold mt-1">{tickets.filter(t => t.status === "Open").length}</h3>
                        </div>
                        <div className="h-10 w-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600">
                            <AlertCircle className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-none bg-card">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                            <h3 className="text-2xl font-bold mt-1">{tickets.filter(t => t.status === "In Progress").length}</h3>
                        </div>
                        <div className="h-10 w-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-600">
                            <Clock className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-none bg-card">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                            <h3 className="text-2xl font-bold mt-1">{tickets.filter(t => t.status === "Resolved" || t.status === "Closed").length}</h3>
                        </div>
                        <div className="h-10 w-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-600">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* 2. Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-lg border shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search by ticket ID or subject..." 
                        className="pl-9 bg-background"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[150px] bg-background">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Filter className="h-3.5 w-3.5" />
                                <span className="text-foreground">{statusFilter === "all" ? "All Status" : statusFilter}</span>
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="Open">Open</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                            <SelectItem value="Closed">Closed</SelectItem>
                        </SelectContent>
                    </Select>
                    
                    <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                        <SelectTrigger className="w-[150px] bg-background">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <AlertCircle className="h-3.5 w-3.5" />
                                <span className="text-foreground">{priorityFilter === "all" ? "All Priority" : priorityFilter}</span>
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Priority</SelectItem>
                            <SelectItem value="Urgent">Urgent</SelectItem>
                            <SelectItem value="Normal">Normal</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                    </Select>

                    <Button variant="ghost" size="icon" onClick={() => {setSearchQuery(""); setStatusFilter("all"); setPriorityFilter("all");}}>
                        <RefreshCcw className="h-4 w-4 text-muted-foreground" />
                    </Button>
                </div>
            </div>

            {/* 3. Tickets Table */}
            <Card className="border-none shadow-sm overflow-hidden">
                <div className="border rounded-md bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50">
                                <TableHead className="w-[120px]">Ticket ID</TableHead>
                                <TableHead className="min-w-[300px]">Subject</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Updated</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredTickets.map((ticket) => (
                                <TableRow 
                                    key={ticket.id}
                                    className={cn(
                                        "cursor-pointer hover:bg-muted/30 transition-colors",
                                        ticket.status === "Open" ? "bg-blue-50/40 dark:bg-blue-900/10" : ""
                                    )}
                                    onClick={() => handleViewTicket(ticket)}
                                >
                                    <TableCell className="font-mono font-medium text-xs text-muted-foreground">
                                        {ticket.id}
                                    </TableCell>
                                    <TableCell>
                                        <div className="font-medium text-sm">{ticket.subject}</div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            {ticket.category === "Bug" && <AlertCircle className="h-3.5 w-3.5" />}
                                            {ticket.category === "Feature Request" && <Plus className="h-3.5 w-3.5" />}
                                            {ticket.category === "Technical" && <Clock className="h-3.5 w-3.5" />}
                                            {ticket.category === "UI Problem" && <FileText className="h-3.5 w-3.5" />}
                                            {ticket.category}
                                        </div>
                                    </TableCell>
                                    <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                                    <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{ticket.lastUpdated}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                            <Eye className="h-4 w-4 text-muted-foreground hover:text-primary" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                
                {/* Pagination (Visual Only) */}
                <div className="flex items-center justify-between px-4 py-4 border-t">
                    <div className="text-sm text-muted-foreground">
                        Showing {filteredTickets.length} of {tickets.length} tickets
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm" disabled>Next</Button>
                    </div>
                </div>
            </Card>

            {/* 4. Create Ticket Modal */}
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Create New Support Ticket</DialogTitle>
                        <DialogDescription>
                            Describe your issue detailedly. Our team will get back to you shortly.
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Subject</label>
                            <Input placeholder="E.g., Cannot access reporting dashboard" />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Category</label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="bug">Bug Report</SelectItem>
                                        <SelectItem value="feature">Feature Request</SelectItem>
                                        <SelectItem value="tech">Technical Issue</SelectItem>
                                        <SelectItem value="ui">UI Problem</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Priority</label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Priority" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="normal">Normal</SelectItem>
                                        <SelectItem value="urgent">Urgent</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Message</label>
                            <Textarea 
                                placeholder="Describe the issue, steps to reproduce, and expected behavior..." 
                                className="min-h-[150px]"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Attachments</label>
                            <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="p-3 bg-muted rounded-full mb-2">
                                    <Paperclip className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                                <p className="text-xs text-muted-foreground mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
                        <Button onClick={handleCreateTicket}>Submit Ticket</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* 5. Ticket Detail Drawer */}
            <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
                <SheetContent className="sm:max-w-xl w-full p-0 flex flex-col gap-0">
                    {selectedTicket && (
                        <>
                            {/* Header */}
                            <div className="p-6 border-b bg-muted/10">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                                            #{selectedTicket.id}
                                            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                                            {selectedTicket.lastUpdated}
                                        </div>
                                        <SheetTitle className="text-xl">{selectedTicket.subject}</SheetTitle>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => setIsDetailOpen(false)}>
                                        <MoreHorizontal className="h-5 w-5" />
                                    </Button>
                                </div>

                                <div className="flex flex-wrap gap-4 mt-4">
                                    <Select defaultValue={selectedTicket.status}>
                                        <SelectTrigger className="w-[140px] h-8 text-xs">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Open">Open</SelectItem>
                                            <SelectItem value="In Progress">In Progress</SelectItem>
                                            <SelectItem value="Resolved">Resolved</SelectItem>
                                            <SelectItem value="Closed">Closed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-muted-foreground">Priority:</span>
                                        {getPriorityBadge(selectedTicket.priority)}
                                    </div>

                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-muted-foreground">Category:</span>
                                        <Badge variant="outline">{selectedTicket.category}</Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                                {/* Original Description */}
                                <div className="bg-muted/20 p-4 rounded-lg border">
                                    <p className="text-sm font-medium text-muted-foreground mb-2">Original Request</p>
                                    <p className="text-sm leading-relaxed">{selectedTicket.description}</p>
                                </div>

                                <Separator />

                                {/* Conversation */}
                                <div className="space-y-6">
                                    <h4 className="text-sm font-semibold flex items-center gap-2">
                                        <MessageSquare className="h-4 w-4" /> Activity Stream
                                    </h4>

                                    <div className="space-y-6 relative pl-4 border-l-2 border-muted">
                                        {selectedTicket.messages.map((msg) => (
                                            <div key={msg.id} className="relative group">
                                                <div className={cn(
                                                    "absolute -left-[21px] top-0 h-3 w-3 rounded-full border-2 border-background",
                                                    msg.sender === "admin" ? "bg-primary" : 
                                                    msg.sender === "system" ? "bg-muted-foreground" : "bg-blue-500"
                                                )} />
                                                
                                                {msg.sender === "system" ? (
                                                    <div className="flex items-center gap-2 py-1">
                                                        <span className="text-xs font-medium text-muted-foreground">{msg.message}</span>
                                                        <span className="text-[10px] text-muted-foreground/60">• {msg.timestamp}</span>
                                                    </div>
                                                ) : (
                                                    <div className="space-y-2">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-semibold text-sm">{msg.name}</span>
                                                                <Badge variant={msg.sender === "admin" ? "default" : "secondary"} className="text-[10px] py-0 h-5">
                                                                    {msg.sender === "admin" ? "Support" : "User"}
                                                                </Badge>
                                                            </div>
                                                            <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                                                        </div>
                                                        <div className={cn(
                                                            "p-3 rounded-lg text-sm leading-relaxed",
                                                            msg.sender === "admin" ? "bg-primary/5 text-foreground" : "bg-muted/50"
                                                        )}>
                                                            {msg.message}
                                                            {msg.attachments && (
                                                                <div className="mt-3 flex gap-2">
                                                                    {msg.attachments.map((att, i) => (
                                                                        <div key={i} className="flex items-center gap-2 bg-background border px-3 py-1.5 rounded text-xs font-medium hover:bg-accent cursor-pointer transition-colors">
                                                                            <Paperclip className="h-3 w-3" />
                                                                            {att}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Footer Reply */}
                            <div className="p-4 border-t bg-background mt-auto">
                                <div className="space-y-4">
                                    <Textarea 
                                        placeholder="Type your reply here..." 
                                        className="min-h-[100px] bg-muted/20 resize-none"
                                    />
                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="icon" className="h-8 w-8">
                                                <Paperclip className="h-4 w-4" />
                                            </Button>
                                            <Button variant="outline" size="icon" className="h-8 w-8">
                                                <Image className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <Button className="gap-2" onClick={() => toast.success("Reply sent")}>
                                            <Send className="h-3.5 w-3.5" /> Send Reply
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    );
}

function Image(props: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  )
}
