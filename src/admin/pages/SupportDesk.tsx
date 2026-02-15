import { useState } from "react";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
    Send, 
    Mail, 
    Loader2, 
    Phone, 
    MapPin, 
    Clock, 
    Globe, 
    MessageSquare,
    HelpCircle,
    FileText
} from "lucide-react";
import { toast } from "sonner";
import { contactSupportService } from "@/admin/services/contactSupportService";

export default function SupportDesk() {
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!subject.trim() || !message.trim()) {
            toast.error("Please fill in all fields");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await contactSupportService.create({
                subject: subject.trim(),
                message: message.trim(),
            });
            
            if (response.success) {
                toast.success(response.message || "Support email sent successfully");
                setSubject("");
                setMessage("");
            } else {
                toast.error("Failed to send support request");
            }
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to send support request";
            toast.error(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <AdminPageHeader
                heading="Support Center"
                description="Get help with technical issues, report bugs, or request new features."
            />

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content - Contact Form */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-xl">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                Contact Development Team
                            </CardTitle>
                            <CardDescription className="text-base text-muted-foreground/80">
                                Fill out the form below to open a direct line with our engineering team. 
                                We typically respond within 24 hours.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-3">
                                    <label htmlFor="subject" className="text-sm font-semibold text-foreground">
                                        Subject
                                    </label>
                                    <Input
                                        id="subject"
                                        placeholder="E.g., Error when uploading heavy images..."
                                        className="h-12 bg-background/50 border-input/60 focus:bg-background transition-all"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        disabled={isSubmitting}
                                    />
                                </div>
                                
                                <div className="space-y-3">
                                    <label htmlFor="message" className="text-sm font-semibold text-foreground">
                                        Message
                                    </label>
                                    <Textarea
                                        id="message"
                                        placeholder="Please describe the issue in detail. Include steps to reproduce if possible."
                                        className="min-h-[200px] resize-y bg-background/50 border-input/60 focus:bg-background transition-all leading-relaxed p-4"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className="flex justify-end pt-2">
                                    <Button 
                                        type="submit" 
                                        size="lg"
                                        className="w-full sm:w-auto min-w-[150px] shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                                        disabled={isSubmitting || !subject.trim() || !message.trim()}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="mr-2 h-5 w-5" />
                                                Submit Request
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>


                </div>

                {/* Sidebar - Contact Info */}
                <div className="space-y-6">
                    <Card className="border-none shadow-md bg-primary text-primary-foreground overflow-hidden relative">
                         <div className="absolute top-0 right-0 p-12 bg-white/5 rounded-full -mr-6 -mt-6 backdrop-blur-3xl" />
                         
                        <CardHeader>
                            <CardTitle className="text-lg">Contact Information</CardTitle>
                            <CardDescription className="text-primary-foreground/80">
                                Urgent issue? Reach out to us directly through these channels.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6 relative z-10">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Email Us</p>
                                    {/* <p className="text-sm opacity-90 hover:underline cursor-pointer">support@raytravel.com</p> */}
                                    <p className="text-sm opacity-90 hover:underline cursor-pointer">yarnixlabs@gmail.com</p>
                                </div>
                            </div>
                            
                            <Separator className="bg-white/20" />

                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Contact Numbers</p>
                                    <p className="text-sm opacity-90">+94 77 166 2008</p>
                                    <p className="text-sm opacity-90">+94 77 876 5269</p>
                                    <p className="text-sm opacity-90">+94 74 024 6010</p>
                                </div>
                            </div>

                            <Separator className="bg-white/20" />

                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <Globe className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Website</p>
                                    <p className="text-sm opacity-90 hover:underline cursor-pointer">www.yarnixlabs.com</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                Business Hours
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Monday - Friday</span>
                                <span className="font-medium">9:00 AM - 6:00 PM</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Saturday</span>
                                <span className="font-medium">10:00 AM - 4:00 PM</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Sunday</span>
                                <span className="text-amber-600 font-medium">Closed</span>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-muted/30 p-4">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <MapPin className="h-3.5 w-3.5" />
                                <span>123 Tech Park, Suite 400, Silicon Valley, CA</span>
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
