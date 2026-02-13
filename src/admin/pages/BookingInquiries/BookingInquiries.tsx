import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Loader, OverlayLoader, ButtonLoader } from "@/admin/components/ui/Loader";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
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
import { 
    Search, 
    RefreshCcw, 
    Eye, 
    Trash2, 
    Archive,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    CalendarRange,
    Users,
    Mail,
    Phone,
    Globe,
    MessageSquare,
    StickyNote,
    Check,
    TrendingUp
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
    bookingService,
    type BookingItem,
    type BookingStatus,
    type BookingMeta,
} from "@/admin/services/bookingService";

// Types matching the API response
type InquiryStatus = BookingStatus;
type Inquiry = BookingItem;

export default function BookingInquiries() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [noteText, setNoteText] = useState("");
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [meta, setMeta] = useState<BookingMeta | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
    const [isSavingNote, setIsSavingNote] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [inquiryToDelete, setInquiryToDelete] = useState<number | null>(null);

    const loadInquiries = async (page: number) => {
        try {
            setIsLoading(true);
            const response = await bookingService.getAll(page);
            setInquiries(response.data.items);
            setMeta(response.data.meta);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load booking inquiries");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadInquiries(currentPage);
    }, [currentPage]);

    // Filter Logic
    const filteredInquiries = inquiries.filter(inq => {
        const matchesFilter = filter === "all" || inq.status === filter;
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = 
            inq.name.toLowerCase().includes(searchLower) ||
            inq.email.toLowerCase().includes(searchLower) ||
            inq.phoneNumber.includes(searchQuery) ||
            inq.country.toLowerCase().includes(searchLower);
        return matchesFilter && matchesSearch;
    });

    const handleViewInquiry = (inq: Inquiry) => {
        setSelectedInquiry(inq);
        setIsSheetOpen(true);
        setNoteText(inq.adminNote || "");
    };

    const handleDeleteClick = (id: number) => {
        setInquiryToDelete(id);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!inquiryToDelete) return;

        try {
            setIsDeleting(true);
            await bookingService.delete(inquiryToDelete);
            toast.success("Inquiry deleted successfully");
            if (selectedInquiry?.id === inquiryToDelete) setIsSheetOpen(false);
            await loadInquiries(currentPage);
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete inquiry");
        } finally {
            setIsDeleting(false);
            setDeleteDialogOpen(false);
            setInquiryToDelete(null);
        }
    };

    const handleStatusChange = async (newStatus: InquiryStatus) => {
        if (!selectedInquiry) return;

        try {
            setIsUpdatingStatus(true);
            await bookingService.updateStatus(selectedInquiry.id, { 
                status: newStatus,
            });

            updateInquiry(selectedInquiry.id, { 
                status: newStatus,
                updatedAt: new Date().toISOString()
            });
            
            toast.success(`Status updated to ${newStatus}`);
            await loadInquiries(currentPage);
        } catch (error) {
            console.error(error);
            toast.error("Failed to update status");
        } finally {
            setIsUpdatingStatus(false);
        }
    };

    const handleSaveNote = async () => {
        if (!selectedInquiry) return;

        try {
            setIsSavingNote(true);
            await bookingService.updateAdminNote(selectedInquiry.id, {
                adminNote: noteText,
            });

            updateInquiry(selectedInquiry.id, {
                adminNote: noteText,
                updatedAt: new Date().toISOString()
            });

            toast.success("Admin note saved");
            await loadInquiries(currentPage);
        } catch (error) {
            console.error(error);
            toast.error("Failed to save admin note");
        } finally {
            setIsSavingNote(false);
        }
    };

    const handleWhatsAppContact = () => {
        if (!selectedInquiry) return;
        const message = encodeURIComponent(`Hello ${selectedInquiry.name}, regarding your booking inquiry...`);
        const whatsappUrl = `https://wa.me/${selectedInquiry.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    };

    const updateInquiry = (id: number, updates: Partial<Inquiry>) => {
        setInquiries(prev => prev.map(inq => 
            inq.id === id ? { ...inq, ...updates } : inq
        ));
        if (selectedInquiry?.id === id) {
            setSelectedInquiry(prev => prev ? { ...prev, ...updates } : null);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'NEW': return <Badge className="bg-blue-500 hover:bg-blue-600">New</Badge>;
            case 'CONTACTED': return <Badge className="bg-orange-500 hover:bg-orange-600">Contacted</Badge>;
            case 'CONFIRMED': return <Badge className="bg-green-500 hover:bg-green-600">Confirmed</Badge>;
            case 'CLOSED': return <Badge variant="secondary">Closed</Badge>;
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
                            <SelectItem value="NEW">New</SelectItem>
                            <SelectItem value="CONTACTED">Contacted</SelectItem>
                            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                            <SelectItem value="CLOSED">Closed</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button 
                        variant="outline" 
                        size="icon"
                        onClick={async () => {
                            await loadInquiries(currentPage);
                            toast.success("Refreshed");
                        }}
                        disabled={isLoading}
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
                                {inquiries.filter(i => i.status === 'NEW').length}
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
                                {inquiries.filter(i => i.status === 'CONFIRMED').length}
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
                                {Math.round((inquiries.filter(i => i.status === 'CONFIRMED').length / inquiries.length) * 100) || 0}%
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
                                <TableHead className="hidden md:table-cell">Passengers</TableHead>
                                <TableHead className="hidden lg:table-cell">Country</TableHead>
                                <TableHead className="hidden xl:table-cell">Submitted</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading && inquiries.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="h-48">
                                        <div className="flex justify-center">
                                            <Loader size="lg" />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : filteredInquiries.length === 0 ? (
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
                                            inq.status === 'NEW' ? "bg-blue-50/30 dark:bg-blue-900/10" : ""
                                        )}
                                        onClick={() => handleViewInquiry(inq)}
                                    >
                                        <TableCell>{getStatusBadge(inq.status)}</TableCell>
                                        <TableCell className="font-medium whitespace-nowrap">
                                            {new Date(inq.arrivalDate).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{inq.name}</span>
                                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Mail className="w-3 h-3" /> {inq.email}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell">
                                            <Badge variant="outline" className="font-mono">{inq.passengers}</Badge>
                                        </TableCell>
                                        <TableCell className="hidden lg:table-cell">
                                            <div className="flex items-center gap-2 text-sm">
                                                <Globe className="w-3 h-3 text-muted-foreground" />
                                                {inq.country}
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden xl:table-cell text-muted-foreground text-sm">
                                            {new Date(inq.createdAt).toLocaleDateString()}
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
                {meta && inquiries.length > 0 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t bg-muted/10">
                        <div className="text-sm text-muted-foreground">
                            Showing {Math.min((currentPage - 1) * meta.limit + 1, meta.total)} to{" "}
                            {Math.min(currentPage * meta.limit, meta.total)} of {meta.total} records
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-sm font-medium">
                                Page {currentPage} of {meta.totalPages || 1}
                            </div>
                            <div className="flex items-center gap-1">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage(1)}
                                    disabled={!meta.hasPreviousPage || isLoading}
                                >
                                    <ChevronsLeft className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                    disabled={!meta.hasPreviousPage || isLoading}
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage((p) => p + 1)}
                                    disabled={!meta.hasNextPage || isLoading}
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage(meta.totalPages)}
                                    disabled={!meta.hasNextPage || isLoading}
                                >
                                    <ChevronsRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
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
                                                {selectedInquiry.name}
                                                {getStatusBadge(selectedInquiry.status)}
                                            </SheetTitle>
                                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {selectedInquiry.passengers} Passengers</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1"><CalendarRange className="w-4 h-4" /> Arrival: {new Date(selectedInquiry.arrivalDate).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <Select 
                                            value={selectedInquiry.status} 
                                            onValueChange={(val: InquiryStatus) => handleStatusChange(val)}
                                            disabled={isUpdatingStatus}
                                        >
                                            <SelectTrigger className="w-[140px]">
                                                {isUpdatingStatus ? (
                                                    <Loader size="sm" />
                                                ) : (
                                                    <SelectValue />
                                                )}
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="NEW">New</SelectItem>
                                                <SelectItem value="CONTACTED">Contacted</SelectItem>
                                                <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                                                <SelectItem value="CLOSED">Closed</SelectItem>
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
                                                <a href={`tel:${selectedInquiry.phoneNumber}`} className="text-foreground hover:underline">{selectedInquiry.phoneNumber}</a>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Globe className="w-4 h-4" />
                                                <span className="text-foreground">{selectedInquiry.country}</span>
                                            </div>
                                            <div className="text-xs text-muted-foreground mt-1">
                                                ID: {selectedInquiry.id}
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold mb-2">Client Message</h4>
                                        <div className="bg-muted/30 p-4 rounded-lg text-sm leading-relaxed border border-border/50">
                                            {selectedInquiry.clientMessage}
                                        </div>
                                    </div>

                                    {/* Contact via WhatsApp Button */}
                                    <Button 
                                        onClick={handleWhatsAppContact}
                                        className="w-full gap-2 bg-green-600 hover:bg-green-700"
                                    >
                                        <MessageSquare className="w-4 h-4" />
                                        Contact via WhatsApp
                                    </Button>
                                </SheetHeader>
                            </div>

                            {/* Internal Notes Section */}
                            <div className="flex-1 overflow-y-auto">
                                <div className="p-6 space-y-4">
                                    {/* Note Input Area */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold flex items-center gap-2">
                                            <StickyNote className="w-4 h-4" />
                                            Admin Note
                                        </label>
                                        <Textarea 
                                            placeholder="Add an internal note about this inquiry..." 
                                            className="min-h-[200px] bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-900/30"
                                            value={noteText}
                                            onChange={(e) => setNoteText(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex justify-end">
                                        <Button onClick={handleSaveNote} variant="secondary" className="gap-2" disabled={isSavingNote}>
                                            <ButtonLoader loading={isSavingNote}>
                                                <StickyNote className="w-4 h-4" /> Save Note
                                            </ButtonLoader>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Footer Actions */}
                            <div className="p-4 border-t bg-muted/10 flex justify-between items-center">
                                <Button 
                                    variant="ghost" 
                                    className="text-destructive hover:bg-destructive/10 hover:text-destructive gap-2"
                                    onClick={() => handleDeleteClick(selectedInquiry.id)}
                                    disabled={isDeleting}
                                >
                                    <ButtonLoader loading={isDeleting}>
                                        <Trash2 className="w-4 h-4" /> Delete Inquiry
                                    </ButtonLoader>
                                </Button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>

            <DeleteDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                onConfirm={handleDeleteConfirm}
                title="Delete Booking Inquiry"
                description="Are you sure you want to delete this inquiry? This action cannot be undone."
            />
        </div>
    );
}