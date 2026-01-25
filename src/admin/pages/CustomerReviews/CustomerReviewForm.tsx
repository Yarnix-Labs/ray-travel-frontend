
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Trash2, Save, Eye, Upload, ArrowLeft, Loader2, Star, User, Image as ImageIcon
} from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// Reusable Image Upload Component
const ImageUpload = ({ value, onChange, label = '', className = '' }) => {
  const [preview, setPreview] = useState(value || '');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreview(value || '');
  }, [value]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onChange?.(result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <Label className="text-sm font-semibold text-foreground">{label}</Label>}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !preview && fileInputRef.current?.click()}
        className={`relative group rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${
          preview 
            ? 'border-0' 
            : `border-2 border-dashed p-6 ${isDragging 
                ? 'border-primary bg-primary/5 scale-[1.01]' 
                : 'border-border bg-muted/20 hover:border-primary/50 hover:bg-muted/40'
              }`
        }`}
      >
        {preview ? (
          <div className="relative">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-[1.02]" 
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 rounded-lg flex items-center justify-center">
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                  className="p-2.5 bg-white text-foreground rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
                >
                  <Upload className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setPreview(''); onChange?.(''); }}
                  className="p-2.5 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-colors shadow-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
              <ImageIcon className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {isDragging ? 'Drop image here' : 'Clcik to upload or drag & drop'}
            </p>
            <p className="text-xs text-muted-foreground">JPG, PNG (max. 5MB)</p>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default function CustomerReviewForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id && id !== 'new');
  
  const [activeSection, setActiveSection] = useState('basic');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const form = useForm({
    defaultValues: {
      customerName: '',
      customerEmail: '',
      tourName: '',
      rating: 5,
      comment: '',
      status: 'approved',
      date: new Date().toISOString().split('T')[0],
      avatar: ''
    }
  });

  // Load existing data for edit mode
  useEffect(() => {
    if (isEditMode && id) {
      setLoading(true);
      
      interface Review {
        id: string;
        customerName: string;
        customerEmail: string;
        tourName: string;
        rating: number;
        comment: string;
        status: string;
        createdAt: string;
        avatar?: string;
      }

      // Mock data lookup (synchronized with CustomerReviews.tsx)
      const mockReviews: Review[] = [
        {
            id: "1",
            customerName: "John Smith",
            customerEmail: "john@example.com",
            tourName: "Kandy Cultural Experience",
            rating: 5,
            comment: "Absolutely amazing experience! The guide was knowledgeable and friendly. Highly recommend!",
            status: "approved",
            createdAt: "2024-01-20",
        },
        {
            id: "2",
            customerName: "Sarah Johnson",
            customerEmail: "sarah@example.com",
            tourName: "Sigiriya Day Trip",
            rating: 4,
            comment: "Great tour overall. The views from the top were breathtaking. Would've appreciated more time at the site.",
            status: "approved",
            createdAt: "2024-01-18",
        },
        {
            id: "3",
            customerName: "Michael Brown",
            customerEmail: "michael@example.com",
            tourName: "Beach Paradise Tour",
            rating: 5,
            comment: "Perfect beach getaway. Clean beaches, great food, and excellent service throughout.",
            status: "pending",
            createdAt: "2024-01-22",
        },
        {
            id: "4",
            customerName: "Emily Davis",
            customerEmail: "emily@example.com",
            tourName: "Wildlife Safari",
            rating: 3,
            comment: "Good experience but the timing could be better. Saw some elephants which was nice.",
            status: "pending",
            createdAt: "2024-01-21",
        },
      ];
      
      const foundReview = mockReviews.find(r => r.id === id);
      
      if (foundReview) {
          form.reset({
            customerName: foundReview.customerName,
            customerEmail: foundReview.customerEmail,
            tourName: foundReview.tourName,
            rating: foundReview.rating,
            comment: foundReview.comment,
            status: foundReview.status,
            date: foundReview.createdAt,
            avatar: foundReview.avatar || ''
          });
      }
      setLoading(false);
    }
  }, [id, isEditMode]);

  const sections = [
    { id: 'basic', label: 'Review Details' },
    { id: 'content', label: 'Review Content' }
  ];

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      console.log("Submitting:", data);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Mock delay
      toast.success(isEditMode ? 'Review updated successfully' : 'Review created successfully');
      navigate('/admin/reviews');
    } catch (error) {
      toast.error('Failed to save review');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading review...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/50">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        {/* Main Form */}
        <div className="flex-1 space-y-6 pb-48">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => navigate('/admin/reviews')}
                className="h-10 w-10 rounded-lg border-border bg-card hover:bg-muted"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {isEditMode ? 'Edit Review' : 'Create New Review'}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {isEditMode ? 'Manage customer feedback' : 'Manually add a customer testimonial'}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={form.handleSubmit(onSubmit)} 
                className="gap-2 h-10 px-5 bg-primary hover:bg-primary/90 shadow-md"
                disabled={saving}
              >
                {saving ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="w-4 h-4" /> Save Review</>
                )}
              </Button>
            </div>
          </div>

          {/* Section 1: Basic Information */}
          <Card id="basic" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Review Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label>Customer Name</Label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input {...form.register('customerName')} className="pl-10" placeholder="e.g. John Doe" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Tour / Activity</Label>
                    <Input {...form.register('tourName')} placeholder="e.g. Sigiriya Rock Climbing" />
                </div>
                <div className="space-y-2">
                    <Label>Date</Label>
                    <Input type="date" {...form.register('date')} />
                </div>
                <div className="space-y-2">
                    <Label>Status</Label>
                    <Controller
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="approved">Approved</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="rejected">Rejected</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Review Content */}
          <Card id="content" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Rating & Content
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                     {/* Review Customer Image */}
                     <div className="max-w-xs">
                         <Label className="mb-2 block">Customer Image / Avatar</Label>
                         <Controller
                            control={form.control}
                            name="avatar"
                            render={({ field }) => (
                                <ImageUpload value={field.value} onChange={field.onChange} />
                            )}
                        />
                     </div>

                    {/* Rating Stars */}
                    <div className="space-y-2">
                        <Label>Rating</Label>
                        <Controller 
                            control={form.control}
                            name="rating"
                            render={({ field }) => (
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => field.onChange(star)}
                                            className={`p-1 hover:scale-110 transition-transform focus:outline-none`}
                                        >
                                            <Star 
                                                className={`w-8 h-8 ${star <= field.value ? 'fill-amber-400 text-amber-400' : 'fill-muted text-muted'}`} 
                                            />
                                        </button>
                                    ))}
                                    <span className="ml-3 text-sm font-medium text-muted-foreground">
                                        ({field.value} out of 5 stars)
                                    </span>
                                </div>
                            )}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Review Comment / Message</Label>
                        <Textarea 
                            {...form.register('comment')} 
                            placeholder="Enter the customer's review here..." 
                            className="min-h-[150px] text-base"
                        />
                    </div>
                </div>
            </CardContent>
          </Card>

        </div>

        {/* Sidebar Navigation */}
        <div className="hidden lg:block w-64 sticky top-24 h-fit">
            <Card className="border border-border bg-card shadow-sm">
              <CardHeader className="border-b border-border bg-muted/30 py-3">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Quick Navigation</CardTitle>
              </CardHeader>
              <CardContent className="p-3 space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                      setActiveSection(section.id);
                    }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-300 ease-out ${
                      activeSection === section.id
                        ? 'bg-primary text-primary-foreground font-medium shadow-sm scale-[1.02] translate-x-1'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground hover:translate-x-0.5'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-md text-xs flex items-center justify-center font-bold transition-all duration-300 ${
                      activeSection === section.id 
                        ? 'bg-primary-foreground/20 text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>{index + 1}</span>
                    <span className="flex-1">{section.label}</span>
                    {activeSection === section.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground animate-pulse" />
                    )}
                  </a>
                ))}
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
