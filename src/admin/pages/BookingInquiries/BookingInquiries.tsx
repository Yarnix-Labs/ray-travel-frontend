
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
    Send,
    Archive,
    CalendarRange,
    Users,
    Mail,
    Phone,
    Globe,
    MessageSquare,
    StickyNote,
    History,
    Check,
    TrendingUp
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Types
type InquiryStatus = 'new' | 'contacted' | 'confirmed' | 'closed';

interface Inquiry {
    id: string;
    status: InquiryStatus;
    arrivalDate: string;
    totalPax: number;
    title: string;
    fullName: string;
    contactNo: string;
    email: string;
    nationality: string;
    message: string;
    submittedAt: string;
    history?: {
        type: 'reply' | 'note' | 'status_change';
        content: string;
        date: string;
        author: string;
    }[];
}

// Mock Data
const initialInquiries: Inquiry[] = [
    {
        id: "INQ-2024-001",
        status: "new",
        arrivalDate: "2024-03-15",
        totalPax: 4,
        title: "Mr",
        fullName: "John Anderson",
        contactNo: "+1 555 0123",
        email: "john.anderson@email.com",
        nationality: "USA",
        message: "We are a family of 4 looking for a 10-day tour covering cultural triangle and beaches. Interested in 4-star hotels.",
        submittedAt: "2024-01-26T08:30:00",
        history: []
    },
    {
        id: "INQ-2024-002",
        status: "contacted",
        arrivalDate: "2024-02-20",
        totalPax: 2,
        title: "Ms",
        fullName: "Emma Wilson",
        contactNo: "+44 7700 900555",
        email: "emma.w@email.co.uk",
        nationality: "UK",
        message: "Honeymoon package inquiry. We love nature and hiking.",
        submittedAt: "2024-01-25T14:20:00",
        history: [
            {
                type: 'reply',
                content: "Sent initial honeymoon package proposal PDF.",
                date: "2024-01-25T16:00:00",
                author: "Admin"
            }
        ]
    },
    {
        id: "INQ-2024-003",
        status: "confirmed",
        arrivalDate: "2024-04-10",
        totalPax: 6,
        title: "Mr",
        fullName: "Takashi Yamamoto",
        contactNo: "+81 90 1234 5678",
        email: "takashi.y@email.jp",
        nationality: "Japan",
        message: "Group tour for photography enthusiasts. Need guide fluent in Japanese.",
        submittedAt: "2024-01-24T09:15:00",
        history: [
            {
                type: 'status_change',
                content: "Changed status from Contacted to Confirmed",
                date: "2024-01-26T10:00:00",
                author: "Admin"
            }
        ]
    }
];

export default function BookingInquiries() {
    const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
    const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [replyText, setReplyText] = useState("");
    const [noteText, setNoteText] = useState("");
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'reply' | 'note'>('reply');

    // Filter Logic
    const filteredInquiries = inquiries.filter(inq => {
        const matchesFilter = filter === "all" || inq.status === filter;
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = 
            inq.fullName.toLowerCase().includes(searchLower) ||
            inq.email.toLowerCase().includes(searchLower) ||
            inq.contactNo.includes(searchQuery) ||
            inq.nationality.toLowerCase().includes(searchLower);
        return matchesFilter && matchesSearch;
    });

    const handleViewInquiry = (inq: Inquiry) => {
        setSelectedInquiry(inq);
        setIsSheetOpen(true);
        setReplyText("");
        setNoteText("");
        setActiveTab('reply');
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this inquiry? This cannot be undone.")) {
            setInquiries(prev => prev.filter(i => i.id !== id));
            toast.success("Inquiry deleted successfully");
            if (selectedInquiry?.id === id) setIsSheetOpen(false);
        }
    };

    const handleStatusChange = (newStatus: InquiryStatus) => {
        if (!selectedInquiry) return;
        
        const historyItem = {
            type: 'status_change' as const,
            content: `Changed status from ${selectedInquiry.status} to ${newStatus}`,
            date: new Date().toISOString(),
            author: "Admin"
        };

        updateInquiry(selectedInquiry.id, { 
            status: newStatus,
            history: [...(selectedInquiry.history || []), historyItem]
        });
        
        toast.success(`Status updated to ${newStatus}`);
    };

    const handleSendReply = () => {
        if (!selectedInquiry || !replyText.trim()) return;

        const historyItem = {
            type: 'reply' as const,
            content: replyText,
            date: new Date().toISOString(),
            author: "Admin"
        };

        updateInquiry(selectedInquiry.id, {
            status: 'contacted',
            history: [...(selectedInquiry.history || []), historyItem]
        });

        setReplyText("");
        toast.success("Reply sent & status updated to Contacted");
    };

    const handleSaveNote = () => {
        if (!selectedInquiry || !noteText.trim()) return;

        const historyItem = {
            type: 'note' as const,
            content: noteText,
            date: new Date().toISOString(),
            author: "Admin (Internal)"
        };

        updateInquiry(selectedInquiry.id, {
            history: [...(selectedInquiry.history || []), historyItem]
        });

        setNoteText("");
        toast.success("Internal note saved");
    };

    const updateInquiry = (id: string, updates: Partial<Inquiry>) => {
        setInquiries(prev => prev.map(inq => 
            inq.id === id ? { ...inq, ...updates } : inq
        ));
        if (selectedInquiry?.id === id) {
            setSelectedInquiry(prev => prev ? { ...prev, ...updates } : null);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'new': return <Badge className="bg-blue-500 hover:bg-blue-600">New</Badge>;
            case 'contacted': return <Badge className="bg-orange-500 hover:bg-orange-600">Contacted</Badge>;
            case 'confirmed': return <Badge className="bg-green-500 hover:bg-green-600">Confirmed</Badge>;
            case 'closed': return <Badge variant="secondary">Closed</Badge>;
            default: return <Badge variant="outline">{status}</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Booking Inquiries"
                description="Manage tour booking enquiries from customers"
            >
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search inquiries..."
                            className="pl-9 w-[200px] lg:w-[300px]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Select value={filter} onValueChange={setFilter}>
                        <SelectTrigger className="w-[140px]">
                            <div className="flex items-center gap-2">
                                <Archive className="w-3 h-3 text-muted-foreground" />
                                <SelectValue placeholder="Filter" />
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Inquiries</SelectItem>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="contacted">Contacted</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button 
                        variant="outline" 
                        size="icon"
                        onClick={() => {
                            setInquiries(initialInquiries);
                            toast.success("Refreshed");
                        }}
                    >
                        <RefreshCcw className="h-4 w-4" />
                    </Button>
                </div>
            </AdminPageHeader>

            {/* Overview Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Total Inquiries</p>
                            <p className="text-2xl font-bold">{inquiries.length}</p>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-full text-primary">
                            <CalendarRange className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">New / Pending</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {inquiries.filter(i => i.status === 'new').length}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                            <Users className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Confirmed</p>
                            <p className="text-2xl font-bold text-green-600">
                                {inquiries.filter(i => i.status === 'confirmed').length}
                            </p>
                        </div>
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
                            <Check className="h-5 w-5" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Conversion</p>
                            <p className="text-2xl font-bold">
                                {Math.round((inquiries.filter(i => i.status === 'confirmed').length / inquiries.length) * 100) || 0}%
                            </p>
                        </div>
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400">
                            <TrendingUp className="h-5 w-5" />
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
                                <TableHead>Arrival</TableHead>
                                <TableHead>Guest Info</TableHead>
                                <TableHead className="hidden md:table-cell">Pax</TableHead>
                                <TableHead className="hidden lg:table-cell">Nationality</TableHead>
                                <TableHead className="hidden xl:table-cell">Submitted</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredInquiries.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="h-24 text-center">
                                        No inquiries found matching your criteria.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredInquiries.map((inq) => (
                                    <TableRow 
                                        key={inq.id}
                                        className={cn(
                                            "cursor-pointer transition-colors group",
                                            inq.status === 'new' ? "bg-blue-50/30 dark:bg-blue-900/10" : ""
                                        )}
                                        onClick={() => handleViewInquiry(inq)}
                                    >
                                        <TableCell>{getStatusBadge(inq.status)}</TableCell>
                                        <TableCell className="font-medium whitespace-nowrap">
                                            {new Date(inq.arrivalDate).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{inq.title} {inq.fullName}</span>
                                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Mail className="w-3 h-3" /> {inq.email}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell">
                                            <Badge variant="outline" className="font-mono">{inq.totalPax}</Badge>
                                        </TableCell>
                                        <TableCell className="hidden lg:table-cell">
                                            <div className="flex items-center gap-2 text-sm">
                                                <Globe className="w-3 h-3 text-muted-foreground" />
                                                {inq.nationality}
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden xl:table-cell text-muted-foreground text-sm">
                                            {new Date(inq.submittedAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" className="hover:text-primary">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </Card>

            {/* Detail Drawer */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetContent className="sm:max-w-2xl overflow-y-auto w-full p-0 gap-0">
                    {selectedInquiry && (
                        <div className="h-full flex flex-col">
                            {/* Drawer Header */}
                            <div className="p-6 border-b bg-muted/10">
                                <SheetHeader className="space-y-4">
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-1">
                                            <SheetTitle className="text-xl font-bold flex items-center gap-2">
                                                {selectedInquiry.title} {selectedInquiry.fullName}
                                                {getStatusBadge(selectedInquiry.status)}
                                            </SheetTitle>
                                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {selectedInquiry.totalPax} Pax</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1"><CalendarRange className="w-4 h-4" /> Arrival: {selectedInquiry.arrivalDate}</span>
                                            </div>
                                        </div>
                                        <Select 
                                            value={selectedInquiry.status} 
                                            onValueChange={(val: InquiryStatus) => handleStatusChange(val)}
                                        >
                                            <SelectTrigger className="w-[140px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="new">New</SelectItem>
                                                <SelectItem value="contacted">Contacted</SelectItem>
                                                <SelectItem value="confirmed">Confirmed</SelectItem>
                                                <SelectItem value="closed">Closed</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4 text-sm bg-background p-4 rounded-lg border">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Mail className="w-4 h-4" />
                                                <a href={`mailto:${selectedInquiry.email}`} className="text-foreground hover:underline">{selectedInquiry.email}</a>
                                            </div>
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Phone className="w-4 h-4" />
                                                <a href={`tel:${selectedInquiry.contactNo}`} className="text-foreground hover:underline">{selectedInquiry.contactNo}</a>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Globe className="w-4 h-4" />
                                                <span className="text-foreground">{selectedInquiry.nationality}</span>
                                            </div>
                                            <div className="text-xs text-muted-foreground mt-1">
                                                ID: {selectedInquiry.id}
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold mb-2">Inquiry Message</h4>
                                        <div className="bg-muted/30 p-4 rounded-lg text-sm leading-relaxed border border-border/50">
                                            {selectedInquiry.message}
                                        </div>
                                    </div>
                                </SheetHeader>
                            </div>

                            {/* Action Tabs */}
                            <div className="flex-1 overflow-y-auto">
                                <div className="flex border-b sticky top-0 bg-background z-10">
                                    <button 
                                        className={cn("flex-1 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'reply' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:bg-muted/50")}
                                        onClick={() => setActiveTab('reply')}
                                    >
                                        Reply to Customer
                                    </button>
                                    <button 
                                        className={cn("flex-1 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'note' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:bg-muted/50")}
                                        onClick={() => setActiveTab('note')}
                                    >
                                        Internal Notes
                                    </button>
                                </div>

                                <div className="p-6 space-y-6">
                                    {/* CRM Input Area */}
                                    <div className="space-y-4">
                                        {activeTab === 'reply' ? (
                                            <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-medium text-muted-foreground">Subject</label>
                                                    <Input value="Booking Enquiry – Ray Lanka Travels" disabled className="bg-muted/50" />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-medium text-muted-foreground">Message</label>
                                                    <Textarea 
                                                        placeholder="Type your reply..." 
                                                        className="min-h-[150px]"
                                                        value={replyText}
                                                        onChange={(e) => setReplyText(e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex justify-end">
                                                    <Button onClick={handleSendReply} className="gap-2">
                                                        <Send className="w-4 h-4" /> Send Reply
                                                    </Button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-medium text-muted-foreground">Internal Note</label>
                                                    <Textarea 
                                                        placeholder="Add an internal note about this inquiry..." 
                                                        className="min-h-[150px] bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-900/30"
                                                        value={noteText}
                                                        onChange={(e) => setNoteText(e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex justify-end">
                                                    <Button onClick={handleSaveNote} variant="secondary" className="gap-2">
                                                        <StickyNote className="w-4 h-4" /> Save Note
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <Separator />

                                    {/* Timeline/History */}
                                    <div>
                                        <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                                            <History className="w-4 h-4" /> Activity History
                                        </h4>
                                        <div className="space-y-6 pl-2">
                                            {selectedInquiry.history?.length === 0 ? (
                                                <p className="text-sm text-muted-foreground italic">No history yet.</p>
                                            ) : (
                                                selectedInquiry.history?.slice().reverse().map((item, i) => (
                                                    <div key={i} className="relative pl-6 border-l-2 border-border pb-1 last:pb-0">
                                                        <div className={cn(
                                                            "absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-background",
                                                            item.type === 'reply' ? 'bg-blue-500' : 
                                                            item.type === 'note' ? 'bg-yellow-500' : 'bg-gray-400'
                                                        )} />
                                                        <div className="flex flex-col gap-1">
                                                            <div className="flex items-center justify-between text-xs">
                                                                <span className="font-semibold text-foreground">
                                                                    {item.type === 'reply' ? 'Reply Sent' : 
                                                                     item.type === 'note' ? 'Internal Note' : 'System Update'}
                                                                </span>
                                                                <span className="text-muted-foreground">
                                                                    {new Date(item.date).toLocaleString()}
                                                                </span>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-md">
                                                                {item.content}
                                                            </p>
                                                            <span className="text-xs text-muted-foreground">by {item.author}</span>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                            {/* Original Submission */}
                                            <div className="relative pl-6 border-l-2 border-border">
                                                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-background" />
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex items-center justify-between text-xs">
                                                        <span className="font-semibold text-foreground">Inquiry Received</span>
                                                        <span className="text-muted-foreground">
                                                            {new Date(selectedInquiry.submittedAt).toLocaleString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Footer Actions */}
                            <div className="p-4 border-t bg-muted/10 flex justify-between items-center">
                                <Button 
                                    variant="ghost" 
                                    className="text-destructive hover:bg-destructive/10 hover:text-destructive gap-2"
                                    onClick={() => handleDelete(selectedInquiry.id)}
                                >
                                    <Trash2 className="w-4 h-4" /> Delete Inquiry
                                </Button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    );
}
