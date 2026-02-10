import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Trash2, Plus, Image, GripVertical,
  Save, Eye, Upload, X, ArrowLeft, Loader2
} from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { TiptapEditor } from '@/admin/components/ui/TiptapEditor';
import { useParams, useNavigate } from 'react-router-dom';
import { tourService } from '@/admin/services/tourService';
import { uploadImage } from '@/api/services/storage';
import { toast } from 'sonner';

// Image Upload Component
const ImageUpload = ({ value, onChange, label, className = '' }) => {
  const [preview, setPreview] = useState(value || '');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = React.useRef(null);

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

export default function TourForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id && id !== 'new');

  const [activeSection, setActiveSection] = useState('basic');

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const form = useForm({
    defaultValues: {
      title: '',
      heroImage: '',
      itineraryBrief: [],
      tourRefNo: '',
      packageType: '',
      duration: '',
      minPeople: 1,
      priceTitle: '',
      originalPrice: 0,
      discountedPrice: 0,
      currency: 'USD',
      packageDescription: '',
      includes: '',
      excludes: '',
      highlights: []
    }
  });

  const { fields: itineraryFields, append: appendItinerary, remove: removeItinerary } = useFieldArray({
    control: form.control,
    name: 'itineraryBrief'
  });

  const { fields: highlightFields, append: appendHighlight, remove: removeHighlight } = useFieldArray({
    control: form.control,
    name: 'highlights'
  });

  const watchOriginalPrice = form.watch('originalPrice');
  const watchDiscountedPrice = form.watch('discountedPrice');
  const watchCurrency = form.watch('currency');
  const watchPriceTitle = form.watch('priceTitle');

  // Reset form when data is loaded
  useEffect(() => {
    let isActive = true;

    const loadTour = async () => {
      if (!isEditMode || !id) {
        setTour(null);
        return;
      }

      try {
        setLoading(true);
        const data = await tourService.getById(id);
        if (isActive) {
          setTour(data || null);
        }
      } catch {
        if (isActive) {
          setTour(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadTour();

    return () => {
      isActive = false;
    };
  }, [id, isEditMode]);

  useEffect(() => {
    if (tour) {
      form.reset({
        title: tour.name || '',
        heroImage: tour.heroImage || '',
        itineraryBrief: tour.itinerary || [],
        tourRefNo: tour.slug || '',
        packageType: tour.type || '',
        duration: tour.duration || '',
        minPeople: 2, // Not in base type
        priceTitle: '6 Nights Package Starts From', // Form-only field
        originalPrice: tour.price?.amount || 930,
        discountedPrice: tour.price?.discountedAmount || 780,
        currency: tour.price?.currency || 'USD',
        packageDescription: tour.description || '',
        includes: tour.includes || '',
        excludes: tour.excludes || '',
        highlights: tour.highlights || []
      });
    }
  }, [tour, form]);

  const sections = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'details', label: 'Tour Details' },
    { id: 'price', label: 'Price' },
    { id: 'description', label: 'Description' },
    { id: 'includes', label: 'Includes/Excludes' },
    { id: 'highlights', label: 'Highlights' }
  ];

  // Scroll-based navigation detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // Offset for header

      // Find the section that is currently in view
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

    // Call once on mount to set initial state
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isDataUrl = (value) => typeof value === 'string' && value.startsWith('data:');

  const parseNumber = (value) => {
    if (value === null || value === undefined || value === '') return NaN;
    const parsed = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(parsed) ? parsed : NaN;
  };

  const stripHtml = (value) => {
    if (!value) return "";
    return String(value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  };

  const validateText = (label, value) => {
    if (!stripHtml(value)) {
      toast.error(`${label} is required.`);
      return false;
    }
    return true;
  };

  const parseDurationValue = (value) => {
    if (typeof value === 'number') return value;
    if (!value) return NaN;
    const match = String(value).match(/\d+/);
    return match ? Number(match[0]) : NaN;
  };

  const onSubmit = async (data) => {
    console.log("TourForm submit data:", data);
    if (isDataUrl(data.heroImage)) {
      toast.error("Hero image upload is not complete. Please upload and try again.");
      return;
    }

    const durationValue = parseDurationValue(data.duration);
    const minPeopleValue = parseNumber(data.minPeople);
    const originalPriceValue = parseNumber(data.originalPrice);
    const discountedPriceValue = parseNumber(data.discountedPrice);

    if (!Number.isFinite(durationValue)) {
      toast.error("Duration must be a number (e.g., 1, 3, 7).");
      return;
    }
    if (!Number.isFinite(minPeopleValue)) {
      toast.error("Minimum people must be a number.");
      return;
    }
    if (!Number.isFinite(originalPriceValue)) {
      toast.error("Original price must be a number.");
      return;
    }
    if (!Number.isFinite(discountedPriceValue)) {
      toast.error("Discounted price must be a number.");
      return;
    }
    if (originalPriceValue <= 0 || discountedPriceValue <= 0) {
      toast.error("Prices must be greater than zero.");
      return;
    }
    if (!validateText("Package title", data.title)) return;
    if (!validateText("Short description", data.packageDescription)) return;
    if (!validateText("Full description", data.packageDescription)) return;
    if (!data.heroImage) {
      toast.error("Hero image is required.");
      return;
    }
    if (!data.packageType) {
      toast.error("Package type is required.");
      return;
    }
    if (minPeopleValue < 1) {
      toast.error("Minimum people must be at least 1.");
      return;
    }

    const includesText = stripHtml(data.includes);
    const excludesText = stripHtml(data.excludes);
    if (!includesText) {
      toast.error("Includes is required.");
      return;
    }
    if (!excludesText) {
      toast.error("Excludes is required.");
      return;
    }
    if (!Array.isArray(data.itineraryBrief) || data.itineraryBrief.length === 0) {
      toast.error("Add at least one day to the itinerary.");
      return;
    }

    const itinerary = (data.itineraryBrief || []).map((day, index) => ({
      day: index + 1,
      title: day.dayTitle || `Day ${index + 1}`,
      location: day.dayTitle || `Day ${index + 1}`,
      description: day.description || "",
    }));

    for (let i = 0; i < itinerary.length; i += 1) {
      const day = itinerary[i];
      if (!stripHtml(day.title)) {
        toast.error(`Day ${i + 1} title is required.`);
        return;
      }
      if (!stripHtml(day.location)) {
        toast.error(`Day ${i + 1} location is required.`);
        return;
      }
      if (!stripHtml(day.description)) {
        toast.error(`Day ${i + 1} description is required.`);
        return;
      }
    }

    const payload = {
      name: data.title,
      heroImage: data.heroImage,
      slug: data.tourRefNo,
      type: data.packageType,
      duration: durationValue,
      minPeople: minPeopleValue,
      description: data.packageDescription,
      includes: data.includes,
      excludes: data.excludes,
      itinerary,
      highlights: data.highlights,
      price: {
        amount: originalPriceValue,
        discountedAmount: discountedPriceValue,
        currency: data.currency
      }
    };
    console.log("TourForm payload:", payload);

    try {
      setSaving(true);
      if (isEditMode && id) {
        await tourService.update(id, payload as any);
        toast.success("Tour package updated successfully");
        navigate('/admin/tours');
      } else {
        await tourService.create(payload as any);
        toast.success("Tour package created successfully");
        navigate('/admin/tours');
      }
    } catch (error) {
      toast.error("Failed to save tour package.");
      console.log("TourForm publish error detail:", error);
      console.log("TourForm publish failed");
      // Errors are handled by the API layer/interceptor
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading tour package...</span>
        </div>
      </div>
    );
  }

  const packageTitle = form.watch('title');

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
                <Label className="text-sm font-semibold text-foreground">Package Title <span className="text-destructive">*</span></Label>
                <Input
                  {...form.register('title')}
                  placeholder="e.g., Best of Sri Lanka - 7 Days Cultural Tour"
                  className="h-12 text-base bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <ImageUpload
                label="Hero Image *"
                value={form.watch('heroImage')}
                onChange={(val) => form.setValue('heroImage', val)}
              />
            </CardContent>
          </Card>

          {/* Section 2: Itinerary in Brief */}
          <Card id="itinerary" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Itinerary In Brief
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendItinerary({ dayTitle: '', description: '' })}
                className="gap-2 border-border hover:bg-muted"
              >
                <Plus className="w-4 h-4" /> Add New Day
              </Button>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {itineraryFields.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-lg bg-muted/20">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">No days added yet. Click "Add New Day" to start building your itinerary.</p>
                </div>
              ) : (
                itineraryFields.map((field, index) => (
                  <div key={field.id} className="border border-border rounded-lg p-5 bg-background hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                        <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm font-bold">
                          Day {index + 1}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItinerary(index)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Day Title <span className="text-destructive">*</span></Label>
                        <Input
                          {...form.register(`itineraryBrief.${index}.dayTitle`)}
                          placeholder="e.g., Day 1: AIRPORT / Pinnawala Elephant Orphanage"
                          className="bg-background border-border focus:border-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Description</Label>
                        <Controller
                          control={form.control}
                          name={`itineraryBrief.${index}.description`}
                          render={({ field }) => (
                            <TiptapEditor
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Describe the day's activities..."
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

          {/* Section 3: Tour Details */}
          <Card id="details" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                Tour Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Tour Ref No <span className="text-destructive">*</span></Label>
                  <Input {...form.register('tourRefNo')} placeholder="e.g., RLT-2024-001" className="bg-background border-border focus:border-primary font-mono" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Package Type <span className="text-destructive">*</span></Label>
                  <select {...form.register('packageType')} className="w-full h-10 px-3 border rounded-md bg-background text-foreground border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                    <option value="">Select type...</option>
                    <option value="culture">🏛️ Culture</option>
                    <option value="adventure">🏔️ Adventure</option>
                    <option value="honeymoon">💕 Honeymoon</option>
                    <option value="wildlife">🦁 Wildlife</option>
                    <option value="luxury">✨ Luxury</option>
                    <option value="beach">🏖️ Beach</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Package Duration <span className="text-destructive">*</span></Label>
                  <Input {...form.register('duration')} placeholder="e.g., 6 Nights / 7 Days" className="bg-background border-border focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Minimum No. of People <span className="text-destructive">*</span></Label>
                  <Input type="number" {...form.register('minPeople')} placeholder="e.g., 2" className="bg-background border-border focus:border-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Price Display */}
          <Card id="price" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                Package Price
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Price Title</Label>
                  <Input {...form.register('priceTitle')} className="bg-background border-border focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Currency</Label>
                  <select {...form.register('currency')} className="w-full h-10 px-3 border rounded-md bg-background text-foreground border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="LKR">LKR</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Original Price <span className="text-destructive">*</span></Label>
                  <Input type="number" step="0.01" {...form.register('originalPrice')} className="bg-background border-border focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Discounted Price <span className="text-destructive">*</span></Label>
                  <Input type="number" step="0.01" {...form.register('discountedPrice')} className="bg-background border-border focus:border-primary" />
                </div>
              </div>

              {/* Live Preview */}
              <div className="border-t border-border pt-6">
                <Label className="text-sm font-semibold text-foreground mb-3 block">Live Preview:</Label>
                <div className="bg-muted/50 p-6 rounded-lg border border-border">
                  <p className="text-foreground font-medium mb-2">{watchPriceTitle}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground line-through text-lg">
                      {watchCurrency} {Number(watchOriginalPrice || 0).toFixed(2)}
                    </span>
                    <span className="text-3xl font-bold text-primary">
                      {watchCurrency} {Number(watchDiscountedPrice || 0).toFixed(2)}
                    </span>
                    <span className="text-muted-foreground text-sm">per person</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Package Description */}
          <Card id="description" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                Package Description
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Controller
                control={form.control}
                name="packageDescription"
                render={({ field }) => (
                  <TiptapEditor
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Write the full tour narrative and story here. Describe what makes this package special..."
                  />
                )}
              />
            </CardContent>
          </Card>

          {/* Section 6: Includes & Excludes */}
          <Card id="includes" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
                Includes & Excludes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Includes</Label>
                  <Controller
                    control={form.control}
                    name="includes"
                    render={({ field }) => (
                      <TiptapEditor
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="List what's included in the package..."
                      />
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Excludes</Label>
                  <Controller
                    control={form.control}
                    name="excludes"
                    render={({ field }) => (
                      <TiptapEditor
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="List what's not included..."
                      />
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 7: Highlights */}
          <Card id="highlights" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</span>
                Highlights of Your Journey
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendHighlight({
                  image: '',
                  dayTitle: '',
                  description: '',
                  checkInHotel: '',
                  roomType: '',
                  dinnerOvernight: '',
                  hotelName: ''
                })}
                className="gap-2 border-border hover:bg-muted"
              >
                <Plus className="w-4 h-4" /> Add New Highlight
              </Button>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {highlightFields.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-lg bg-muted/20">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">No highlights added yet. Click "Add New Highlight" to showcase journey moments.</p>
                </div>
              ) : (
                highlightFields.map((field, index) => (
                  <div key={field.id} className="border border-border rounded-lg p-6 bg-background hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                        <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md text-sm font-bold">
                          Highlight {index + 1}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeHighlight(index)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-5">
                      <ImageUpload
                        label="Highlight Image"
                        value={form.watch(`highlights.${index}.image`)}
                        onChange={(val) => form.setValue(`highlights.${index}.image`, val)}
                      />

                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Day / Title <span className="text-destructive">*</span></Label>
                        <Input
                          {...form.register(`highlights.${index}.dayTitle`)}
                          placeholder="e.g., Day 1 – AIRPORT / Pinnawala Elephant Orphanage"
                          className="bg-background border-border focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-foreground">Description</Label>
                        <Controller
                          control={form.control}
                          name={`highlights.${index}.description`}
                          render={({ field }) => (
                            <TiptapEditor
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Describe this highlight..."
                            />
                          )}
                        />
                      </div>

                      <Separator />

                      <div>
                        <h5 className="text-sm font-semibold text-foreground mb-4">Extra Details</h5>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm text-foreground">Check-in Hotel</Label>
                            <Input {...form.register(`highlights.${index}.checkInHotel`)} className="bg-background border-border focus:border-primary" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm text-foreground">Room Type</Label>
                            <Input {...form.register(`highlights.${index}.roomType`)} className="bg-background border-border focus:border-primary" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm text-foreground">Dinner & Overnight Stay</Label>
                            <Input {...form.register(`highlights.${index}.dinnerOvernight`)} className="bg-background border-border focus:border-primary" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm text-foreground">Hotel Name</Label>
                            <Input {...form.register(`highlights.${index}.hotelName`)} className="bg-background border-border focus:border-primary" />
                          </div>
                        </div>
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
                    Save your draft regularly. Unpublished packages are only visible to admins.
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
