import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Trash2, Plus, Image, GripVertical,
  Save, Eye, Upload, X, ArrowLeft, Loader2
} from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { TiptapEditor } from '@/admin/components/ui/TiptapEditor';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useTourById, useTourMutations } from '@/hooks/useAdminData';
import { uploadImage } from '@/api/services/storage';
import { toast } from 'sonner';
import type { CreateTourPackagePayload } from '@/admin/services/tourService';

// Image Upload Component
const ImageUpload = ({ value, onChange, label, className = '' }) => {
  const [preview, setPreview] = useState(value || '');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = React.useRef(null);

  // Sync internal preview when external value changes (e.g. when editing an existing tour)
  useEffect(() => {
    setPreview(value || '');
  }, [value]);

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      await processFile(file);
    }
  };

  const processFile = async (file) => {
    setIsUploading(true);
    try {
      const url = await uploadImage(file);
      setPreview(url);
      onChange?.(url);
    } catch {
      toast.error("Image upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <Label className="text-sm font-semibold text-foreground">{label}</Label>}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !preview && !isUploading && fileInputRef.current?.click()}
        className={`relative group rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${preview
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
                  disabled={isUploading}
                >
                  <Upload className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setPreview(''); onChange?.(''); }}
                  className="p-2.5 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-colors shadow-lg"
                  disabled={isUploading}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
              {isUploading ? (
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
              ) : (
                <Image className="w-6 h-6 text-primary" />
              )}
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {isUploading ? 'Uploading image...' : isDragging ? 'Drop your image here' : 'Click to upload or drag & drop'}
            </p>
            <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (max. 10MB)</p>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={isUploading}
          className="hidden"
        />
      </div>
    </div>
  );
};

// Tags Input Component
const TagsInput = ({ value = [], onChange }) => {
  const [inputValue, setInputValue] = useState('');

  const addTag = (tag) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !value.includes(trimmedTag)) {
      onChange([...value, trimmedTag]);
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove) => {
    onChange(value.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeTag(value[value.length - 1]);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2 p-3 border border-border rounded-lg bg-background min-h-[46px]">
        {value.map((tag, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="gap-1 pl-2 pr-1 py-1 bg-primary/10 text-primary hover:bg-primary/20"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="ml-1 hover:bg-primary/30 rounded-sm p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => inputValue && addTag(inputValue)}
          placeholder={value.length === 0 ? "Type and press Enter to add tags..." : ""}
          className="flex-1 min-w-[120px] outline-none bg-transparent text-sm"
        />
      </div>
      <p className="text-xs text-muted-foreground">Press Enter or comma to add tags</p>
    </div>
  );
};

// Multi-Select Component for IDs
const MultiSelectInput = ({ value = [], onChange, label, placeholder }) => {
  const [inputValue, setInputValue] = useState('');

  const addId = (id) => {
    const parsedId = parseInt(id, 10);
    if (!isNaN(parsedId) && !value.includes(parsedId)) {
      onChange([...value, parsedId]);
      setInputValue('');
    }
  };

  const removeId = (idToRemove) => {
    onChange(value.filter(id => id !== idToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addId(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      removeId(value[value.length - 1]);
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold text-foreground">{label}</Label>
      <div className="flex flex-wrap gap-2 p-3 border border-border rounded-lg bg-background min-h-[46px]">
        {value.map((id, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="gap-1 pl-2 pr-1 py-1 bg-primary/10 text-primary hover:bg-primary/20"
          >
            {id}
            <button
              type="button"
              onClick={() => removeId(id)}
              className="ml-1 hover:bg-primary/30 rounded-sm p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => inputValue && addId(inputValue)}
          placeholder={value.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[120px] outline-none bg-transparent text-sm"
        />
      </div>
      <p className="text-xs text-muted-foreground">Press Enter or comma to add IDs</p>
    </div>
  );
};

export default function TourForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEditMode = Boolean(id && id !== 'new');

  const [activeSection, setActiveSection] = useState('basic');

  // Determine if tour is published or draft from URL params or default to published
  const statusParam = searchParams.get('status');
  const isPublished = statusParam === 'draft' ? false : true;
  
  // Use the correct endpoint based on status
  const { data: tour, isLoading: loading, error: tourError } = useTourById(id, isPublished);
  const { createMutation, updateMutation } = useTourMutations();
  const saving = createMutation.isPending || updateMutation.isPending;

  const form = useForm({
    defaultValues: {
      name: '',
      heroImage: '',
      shortDescription: '',
      description: '',
      price: 0,
      packageType: '',
      minPeople: 2,
      duration: 1,
      extraDetails: '',
      includes: [],
      excludes: [],
      tags: [],
      days: []
    }
  });

  const { fields: includesFields, append: appendInclude, remove: removeInclude } = useFieldArray({
    control: form.control,
    name: 'includes'
  });

  const { fields: excludesFields, append: appendExclude, remove: removeExclude } = useFieldArray({
    control: form.control,
    name: 'excludes'
  });

  const { fields: daysFields, append: appendDay, remove: removeDay } = useFieldArray({
    control: form.control,
    name: 'days'
  });

  // Reset form when data is loaded
  useEffect(() => {
    if (tour && isEditMode) {
      console.log('Loading tour data:', tour);
      const t = tour as any;
      
      // Map API response to form structure
      const formData = {
        name: t.name || '',
        heroImage: t.heroImage || '',
        shortDescription: t.shortDescription || t.packageDescription || '',
        description: t.description || t.packageDescription || '',
        price: typeof t.price === 'number' ? t.price : t.price?.amount || 0,
        packageType: t.packageType || t.type || t.category || '',
        minPeople: t.minPeople || 2,
        duration: typeof t.duration === 'number' ? t.duration : parseInt(t.duration) || 1,
        extraDetails: t.extraDetails || '',
        includes: t.includes || [],
        excludes: t.excludes || [],
        tags: t.tags || [],
        days: t.days || (t.itinerary || []).map((day: any, index: number) => ({
          dayNumber: day.day || index + 1,
          location: day.location || '',
          topic: day.title || day.topic || '',
          subTopic: day.subTopic || '',
          image: day.image || '',
          description: day.description || '',
          mealPlan: day.mealPlan || '',
          accommodation: day.accommodation || false,
          hotelName: day.hotelName || '',
          hotelLocation: day.hotelLocation || '',
          roomType: day.roomType || '',
          destinationIds: day.destinationIds || [],
          thingToDoIds: day.thingToDoIds || []
        }))
      };
      
      console.log('Form data being set:', formData);
      form.reset(formData);
    }
  }, [tour, isEditMode, form]);

  const sections = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'details', label: 'Tour Details' },
    { id: 'description', label: 'Description' },
    { id: 'inclusions', label: 'Includes/Excludes' },
    { id: 'days', label: 'Daily Itinerary' }
  ];

  // Scroll-based navigation detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      let currentSection = sections[0].id;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop } = element;
          if (scrollPosition >= offsetTop) {
            currentSection = section.id;
          }
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const addDay = () => {
    appendDay({
      dayNumber: daysFields.length + 1,
      location: '',
      topic: '',
      subTopic: '',
      image: '',
      description: '',
      mealPlan: '',
      accommodation: false,
      hotelName: '',
      hotelLocation: '',
      roomType: '',
      destinationIds: [],
      thingToDoIds: []
    });
  };

  const onSubmit = async (data) => {
    // Frontend validation matching backend DTO requirements
    if (!data.name?.trim()) {
      toast.error('Package name is required.');
      return;
    }
    if (!data.heroImage?.trim()) {
      toast.error('Hero image is required.');
      return;
    }
    if (!data.description?.trim()) {
      toast.error('Description is required.');
      return;
    }
    const price = parseFloat(data.price);
    if (isNaN(price) || price < 0) {
      toast.error('Price must be a valid number greater than or equal to 0.');
      return;
    }
    if (!data.packageType?.trim()) {
      toast.error('Package type is required.');
      return;
    }
    const minPeople = parseInt(data.minPeople);
    if (isNaN(minPeople) || minPeople < 1) {
      toast.error('Minimum people must be at least 1.');
      return;
    }
    const duration = parseInt(data.duration);
    if (isNaN(duration) || duration < 1) {
      toast.error('Duration must be at least 1.');
      return;
    }
    if (!data.days || data.days.length === 0) {
      toast.error('At least one day is required.');
      return;
    }

    // Validate days
    for (let i = 0; i < data.days.length; i++) {
      const day = data.days[i];
      const dayNumber = parseInt(day.dayNumber);
      if (isNaN(dayNumber) || dayNumber < 1) {
        toast.error(`Day ${i + 1}: Day number must be at least 1.`);
        return;
      }
      if (!day.topic?.trim()) {
        toast.error(`Day ${i + 1}: Topic is required.`);
        return;
      }
      if (!day.description?.trim()) {
        toast.error(`Day ${i + 1}: Description is required.`);
        return;
      }
    }

    // Build payload matching DTO structure
    const payload = {
      name: data.name.trim(),
      heroImage: data.heroImage.trim(),
      shortDescription: data.shortDescription?.trim() || undefined,
      description: data.description.trim(),
      price: price,
      packageType: data.packageType.trim(),
      minPeople: minPeople,
      duration: duration,
      extraDetails: data.extraDetails?.trim() || undefined,
      includes: Array.isArray(data.includes) ? data.includes.filter(item => item?.trim()) : [],
      excludes: Array.isArray(data.excludes) ? data.excludes.filter(item => item?.trim()) : [],
      tags: Array.isArray(data.tags) ? data.tags.filter(item => item?.trim()) : [],
      days: data.days.map((day, index) => ({
        dayNumber: parseInt(day.dayNumber) || index + 1,
        location: day.location?.trim() || undefined,
        topic: day.topic.trim(),
        subTopic: day.subTopic?.trim() || undefined,
        image: day.image?.trim() || undefined,
        description: day.description.trim(),
        mealPlan: day.mealPlan?.trim() || undefined,
        accommodation: day.accommodation || false,
        hotelName: day.hotelName?.trim() || undefined,
        hotelLocation: day.hotelLocation?.trim() || undefined,
        roomType: day.roomType?.trim() || undefined,
        destinationIds: Array.isArray(day.destinationIds) ? day.destinationIds.filter(id => id != null).map(id => typeof id === 'number' ? id : parseInt(String(id))).filter(id => !isNaN(id)) : [],
        thingToDoIds: Array.isArray(day.thingToDoIds) ? day.thingToDoIds.filter(id => id != null).map(id => typeof id === 'number' ? id : parseInt(String(id))).filter(id => !isNaN(id)) : [],
      })),
    };

    console.log("TourForm payload:", payload);

    if (isEditMode && id) {
      updateMutation.mutate({ id, data: payload as CreateTourPackagePayload }, {
        onSuccess: () => {
          toast.success("Tour package updated successfully");
          navigate('/admin/tours');
        },
        onError: () => {
          toast.error("Failed to update tour package.");
        },
      });
    } else {
      createMutation.mutate(payload as CreateTourPackagePayload, {
        onSuccess: () => {
          toast.success("Tour package created successfully");
          navigate('/admin/tours');
        },
        onError: () => {
          toast.error("Failed to create tour package.");
        },
      });
    }
  };

  if (loading && isEditMode) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading tour package...</span>
        </div>
      </div>
    );
  }

  // Show error if failed to load
  if (isEditMode && !loading && !tour && tourError) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-destructive font-medium">Failed to load tour package</p>
          <p className="text-sm text-muted-foreground">
            {isPublished ? 'Published' : 'Draft'} tour package not found. Make sure you're accessing it from the correct tab.
          </p>
          <Button onClick={() => navigate('/admin/tours')} variant="outline">
            Back to Tours
          </Button>
        </div>
      </div>
    );
  }

  const packageTitle = form.watch('name');

  return (
    <div className="min-h-screen bg-muted/50">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        {/* Main Form */}
        <div className="flex-1 space-y-6 pb-48">
          {/* Page Header with Back Button and Actions */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => navigate('/admin/tours')}
                className="h-10 w-10 rounded-lg border-border bg-card hover:bg-muted"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {isEditMode ? `Edit ${packageTitle || 'Tour Package'}` : 'Create New Tour Package'}
                </h1>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isEditMode ? 'bg-blue-500' : 'bg-amber-500'}`}></span>
                  {isEditMode ? 'Editing existing package' : 'Draft Mode - Fill in the details below'}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="gap-2 h-10 px-4 border-border bg-white hover:bg-muted hover:border-primary/50 hover:shadow-sm transition-all duration-200"
                disabled={saving}
              >
                <Save className="w-4 h-4" /> Save Draft
              </Button>
              <Button
                onClick={form.handleSubmit(onSubmit)}
                className="gap-2 h-10 px-5 bg-primary hover:bg-primary/90 shadow-md"
                disabled={saving}
              >
                {saving ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                ) : (
                  <><Eye className="w-4 h-4" /> {isEditMode ? 'Update' : 'Publish'} Package</>
                )}
              </Button>
            </div>
          </div>

          {/* Section 1: Basic Info */}
          <Card id="basic" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Package Name <span className="text-destructive">*</span></Label>
                <Input
                  {...form.register('name')}
                  placeholder="e.g., Sigiriya & Dambulla Day Tour"
                  className="h-12 text-base bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <ImageUpload
                label="Hero Image *"
                value={form.watch('heroImage')}
                onChange={(val) => form.setValue('heroImage', val)}
              />

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Short Description <span className="text-destructive">*</span></Label>
                <Textarea
                  {...form.register('shortDescription')}
                  placeholder="A brief summary of the tour (1-2 sentences)"
                  className="min-h-[80px] bg-background border-border focus:border-primary resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Tags</Label>
                <Controller
                  control={form.control}
                  name="tags"
                  render={({ field }) => (
                    <TagsInput value={field.value} onChange={field.onChange} />
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Tour Details */}
          <Card id="details" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Tour Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Package Type <span className="text-destructive">*</span></Label>
                  <Input
                    {...form.register('packageType')}
                    placeholder="e.g., Day Tour"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Price (USD) <span className="text-destructive">*</span></Label>
                  <Input
                    type="number"
                    step="0.01"
                    {...form.register('price')}
                    placeholder="e.g., 150.00"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Duration (Days) <span className="text-destructive">*</span></Label>
                  <Input
                    type="number"
                    {...form.register('duration')}
                    placeholder="e.g., 1"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Minimum No. of People <span className="text-destructive">*</span></Label>
                  <Input
                    type="number"
                    {...form.register('minPeople')}
                    placeholder="e.g., 2"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-2 mt-6">
                <Label className="text-sm font-semibold text-foreground">Extra Details</Label>
                <Textarea
                  {...form.register('extraDetails')}
                  placeholder="Any additional details about the tour..."
                  className="min-h-[100px] bg-background border-border focus:border-primary resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Description */}
          <Card id="description" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                Full Description
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Description <span className="text-destructive">*</span></Label>
                <div className="border border-border rounded-lg overflow-hidden bg-background">
                  <Controller
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <div className="max-h-[400px] overflow-y-auto">
                        <TiptapEditor
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Write the full tour description here..."
                        />
                      </div>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Includes & Excludes */}
          <Card id="inclusions" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                Includes & Excludes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Includes */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold text-foreground">Includes</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendInclude('')}
                      className="gap-2 h-8"
                    >
                      <Plus className="w-3 h-3" /> Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {includesFields.map((field, index) => (
                      <div key={field.id} className="flex gap-2">
                        <Input
                          {...form.register(`includes.${index}`)}
                          placeholder="e.g., Transport"
                          className="bg-background border-border"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeInclude(index)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {includesFields.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4 border border-dashed border-border rounded-lg">
                        No items added yet
                      </p>
                    )}
                  </div>
                </div>

                {/* Excludes */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold text-foreground">Excludes</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendExclude('')}
                      className="gap-2 h-8"
                    >
                      <Plus className="w-3 h-3" /> Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {excludesFields.map((field, index) => (
                      <div key={field.id} className="flex gap-2">
                        <Input
                          {...form.register(`excludes.${index}`)}
                          placeholder="e.g., Tips"
                          className="bg-background border-border"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeExclude(index)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    {excludesFields.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4 border border-dashed border-border rounded-lg">
                        No items added yet
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Daily Itinerary */}
          <Card id="days" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                Daily Itinerary
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addDay}
                className="gap-2 border-border hover:bg-muted"
              >
                <Plus className="w-4 h-4" /> Add Day
              </Button>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {daysFields.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-lg bg-muted/20">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">No days added yet. Click "Add Day" to start building your itinerary.</p>
                </div>
              ) : (
                daysFields.map((field, index) => (
                  <div key={field.id} className="border border-border rounded-lg p-6 bg-background hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                        <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm font-bold">
                          Day {form.watch(`days.${index}.dayNumber`) || index + 1}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeDay(index)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-5">
                      {/* Day Image */}
                      <ImageUpload
                        label="Day Image"
                        value={form.watch(`days.${index}.image`)}
                        onChange={(val) => form.setValue(`days.${index}.image`, val)}
                      />

                      {/* Basic Info Row */}
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-foreground">Day Number</Label>
                          <Input
                            type="number"
                            {...form.register(`days.${index}.dayNumber`)}
                            placeholder="e.g., 1"
                            className="bg-background border-border"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-foreground">Location</Label>
                          <Input
                            {...form.register(`days.${index}.location`)}
                            placeholder="e.g., Sigiriya"
                            className="bg-background border-border"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-foreground">Topic</Label>
                          <Input
                            {...form.register(`days.${index}.topic`)}
                            placeholder="e.g., Visit Lion Rock"
                            className="bg-background border-border"
                          />
                        </div>
                      </div>

                      {/* Sub Topic */}
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Sub Topic</Label>
                        <Input
                          {...form.register(`days.${index}.subTopic`)}
                          placeholder="e.g., Morning Climb"
                          className="bg-background border-border"
                        />
                      </div>

                      {/* Description */}
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Description</Label>
                        <div className="border border-border rounded-lg overflow-hidden bg-background">
                          <Controller
                            control={form.control}
                            name={`days.${index}.description`}
                            render={({ field }) => (
                              <div className="max-h-[300px] overflow-y-auto">
                                <TiptapEditor
                                  value={field.value}
                                  onChange={field.onChange}
                                  placeholder="Describe the day's activities..."
                                />
                              </div>
                            )}
                          />
                        </div>
                      </div>

                      {/* Meal Plan */}
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Meal Plan</Label>
                        <Input
                          {...form.register(`days.${index}.mealPlan`)}
                          placeholder="e.g., Lunch at local restaurant"
                          className="bg-background border-border"
                        />
                      </div>

                      <Separator />

                      {/* Accommodation Section */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <Label className="text-sm font-semibold text-foreground">Accommodation Details</Label>
                          <Controller
                            control={form.control}
                            name={`days.${index}.accommodation`}
                            render={({ field }) => (
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                                <span className="text-sm text-muted-foreground">
                                  {field.value ? 'Enabled' : 'Disabled'}
                                </span>
                              </div>
                            )}
                          />
                        </div>

                        {form.watch(`days.${index}.accommodation`) && (
                          <div className="grid md:grid-cols-3 gap-4 p-4 bg-muted/20 rounded-lg border border-border">
                            <div className="space-y-2">
                              <Label className="text-sm text-foreground">Hotel Name</Label>
                              <Input
                                {...form.register(`days.${index}.hotelName`)}
                                placeholder="Hotel name"
                                className="bg-background border-border"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm text-foreground">Hotel Location</Label>
                              <Input
                                {...form.register(`days.${index}.hotelLocation`)}
                                placeholder="Hotel location"
                                className="bg-background border-border"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm text-foreground">Room Type</Label>
                              <Input
                                {...form.register(`days.${index}.roomType`)}
                                placeholder="e.g., Deluxe"
                                className="bg-background border-border"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <Separator />

                      {/* Destination & Thing To Do IDs */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <Controller
                          control={form.control}
                          name={`days.${index}.destinationIds`}
                          render={({ field }) => (
                            <MultiSelectInput
                              value={field.value}
                              onChange={field.onChange}
                              label="Destination IDs"
                              placeholder="Add destination ID..."
                            />
                          )}
                        />
                        <Controller
                          control={form.control}
                          name={`days.${index}.thingToDoIds`}
                          render={({ field }) => (
                            <MultiSelectInput
                              value={field.value}
                              onChange={field.onChange}
                              label="Thing To Do IDs"
                              placeholder="Add activity ID..."
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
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
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-300 ease-out ${activeSection === section.id
                    ? 'bg-primary text-primary-foreground font-medium shadow-sm scale-[1.02] translate-x-1'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground hover:translate-x-0.5'
                    }`}
                >
                  <span className={`w-6 h-6 rounded-md text-xs flex items-center justify-center font-bold transition-all duration-300 ${activeSection === section.id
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

          {/* Helper Card */}
          <Card className="mt-4 border border-border bg-white dark:bg-card shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-start gap-3">
                <span className="text-lg">💡</span>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Pro Tip</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Build detailed day-by-day itineraries with accommodation and activity links for a complete tour experience.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}