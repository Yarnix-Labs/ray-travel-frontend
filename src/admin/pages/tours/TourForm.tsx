import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  Trash2, Plus, Image, GripVertical, 
  Save, Eye, Upload, X, Bold, Italic, List, 
  Heading2, Link2, Type, ArrowLeft
} from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';

// Rich Text Editor Component
const RichTextEditor = ({ value, onChange, placeholder }) => {
  const [content, setContent] = useState(value || '');
  const [activeFormats, setActiveFormats] = useState(new Set());

  const applyFormat = (command, value = null) => {
    document.execCommand(command, false, value);
    updateActiveFormats();
  };

  const updateActiveFormats = () => {
    const formats = new Set();
    if (document.queryCommandState('bold')) formats.add('bold');
    if (document.queryCommandState('italic')) formats.add('italic');
    if (document.queryCommandState('insertUnorderedList')) formats.add('ul');
    setActiveFormats(formats);
  };

  const handleInput = (e) => {
    const html = e.currentTarget.innerHTML;
    // Only update state if content is not just the placeholder
    if (html !== `<span class="text-gray-400 italic">${placeholder}</span>`) {
      setContent(html);
      onChange?.(html);
    }
  };

  const handleFocus = (e) => {
    // Clear placeholder on focus if it's just the placeholder
    if (e.currentTarget.innerHTML === `<span class="text-gray-400 italic">${placeholder}</span>`) {
      e.currentTarget.innerHTML = '';
      setContent('');
    }
  };

  const handleBlur = (e) => {
    // Show placeholder if content is empty
    if (!e.currentTarget.textContent.trim()) {
      setContent('');
    }
  };

  return (
    <div className="border rounded-lg overflow-hidden bg-background border-input">
      <div className="border-b bg-muted/50 p-2 flex gap-1 flex-wrap">
        <button
          type="button"
          onClick={() => applyFormat('bold')}
          className={`p-2 rounded hover:bg-accent hover:text-accent-foreground ${activeFormats.has('bold') ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat('italic')}
          className={`p-2 rounded hover:bg-accent hover:text-accent-foreground ${activeFormats.has('italic') ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat('formatBlock', '<h2>')}
          className="p-2 rounded hover:bg-accent hover:text-accent-foreground text-muted-foreground"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat('insertUnorderedList')}
          className={`p-2 rounded hover:bg-accent hover:text-accent-foreground ${activeFormats.has('ul') ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            const url = prompt('Enter URL:');
            if (url) applyFormat('createLink', url);
          }}
          className="p-2 rounded hover:bg-accent hover:text-accent-foreground text-muted-foreground"
        >
          <Link2 className="w-4 h-4" />
        </button>
      </div>
      <div
        contentEditable
        onInput={handleInput}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onMouseUp={updateActiveFormats}
        onKeyUp={updateActiveFormats}
        className="p-4 min-h-[120px] focus:outline-none prose dark:prose-invert max-w-none text-foreground"
        dangerouslySetInnerHTML={{ __html: content || (placeholder ? `<span class="text-muted-foreground italic">${placeholder}</span>` : '') }}
      />
    </div>
  );
};

// Image Upload Component
const ImageUpload = ({ value, onChange, label }) => {
  const [preview, setPreview] = useState(value || '');
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
        onChange?.(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isDragging ? 'border-primary bg-primary/10' : 'border-input hover:bg-muted/50'
        }`}
      >
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded" />
            <button
              type="button"
              onClick={() => { setPreview(''); onChange?.(''); }}
              className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/90"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Drag & drop an image or click to upload</p>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (e) => {
                    setPreview(e.target.result);
                    onChange?.(e.target.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="max-w-xs mx-auto"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default function TourForm() {
  const [activeSection, setActiveSection] = useState('basic');
  
  const form = useForm({
    defaultValues: {
      title: '',
      heroImage: '',
      itineraryBrief: [],
      tourRefNo: '',
      packageType: '',
      duration: '',
      minPeople: 2,
      priceTitle: '6 Nights Package Starts From',
      originalPrice: 930,
      discountedPrice: 780,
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

  const sections = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'details', label: 'Tour Details' },
    { id: 'price', label: 'Price' },
    { id: 'description', label: 'Description' },
    { id: 'includes', label: 'Includes/Excludes' },
    { id: 'highlights', label: 'Highlights' }
  ];

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    alert('Package saved! Check console for data.');
  };

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        {/* Main Form */}
        <div className="flex-1 space-y-8">
          {/* Page Header with Back Button and Actions */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => window.history.back()}
                className="h-10 w-10"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Create New Tour Package</h1>
                <p className="text-sm text-muted-foreground mt-1">Fill in the details to create a new tour package</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Save className="w-4 h-4" /> Save Draft
              </Button>
              <Button onClick={form.handleSubmit(onSubmit)} className="gap-2">
                <Eye className="w-4 h-4" /> Publish Package
              </Button>
            </div>
          </div>

          {/* Section 1: Basic Info */}
          <Card id="basic" className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-base font-medium">Package Title *</Label>
                <Input
                  {...form.register('title')}
                  placeholder="e.g., Best of Sri Lanka - 7 Days Cultural Tour"
                  className="text-lg h-12"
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
          <Card id="itinerary" className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Itinerary In Brief</CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendItinerary({ dayTitle: '', description: '' })}
                className="gap-2"
              >
                <Plus className="w-4 h-4" /> Add New Day
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {itineraryFields.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed rounded-lg text-gray-500">
                  No days added yet. Click "Add New Day" to start building your itinerary.
                </div>
              ) : (
                itineraryFields.map((field, index) => (
                  <div key={field.id} className="border rounded-lg p-5 bg-card shadow-sm hover:shadow transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                          Day {index + 1}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItinerary(index)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label>Day Title *</Label>
                        <Input
                          {...form.register(`itineraryBrief.${index}.dayTitle`)}
                          placeholder="e.g., Day 1: AIRPORT / Pinnawala Elephant Orphanage"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <div className="mt-1">
                          <Controller
                            control={form.control}
                            name={`itineraryBrief.${index}.description`}
                            render={({ field }) => (
                              <RichTextEditor
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Describe the day's activities..."
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Section 3: Tour Details */}
          <Card id="details" className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Tour Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Tour Ref No *</Label>
                  <Input {...form.register('tourRefNo')} placeholder="e.g., RLT-2024-001" />
                </div>
                <div className="space-y-2">
                  <Label>Package Type *</Label>
                  <select {...form.register('packageType')} className="w-full h-10 px-3 border rounded-md bg-background text-foreground border-input">
                    <option value="">Select type...</option>
                    <option value="culture">Culture</option>
                    <option value="adventure">Adventure</option>
                    <option value="honeymoon">Honeymoon</option>
                    <option value="wildlife">Wildlife</option>
                    <option value="luxury">Luxury</option>
                    <option value="beach">Beach</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Package Duration *</Label>
                  <Input {...form.register('duration')} placeholder="e.g., 6 Nights / 7 Days" />
                </div>
                <div className="space-y-2">
                  <Label>Minimum No. of People *</Label>
                  <Input type="number" {...form.register('minPeople')} placeholder="e.g., 2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Price Display */}
          <Card id="price" className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Package Price</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Price Title</Label>
                  <Input {...form.register('priceTitle')} />
                </div>
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <select {...form.register('currency')} className="w-full h-10 px-3 border rounded-md bg-background text-foreground border-input">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="LKR">LKR</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Original Price *</Label>
                  <Input type="number" step="0.01" {...form.register('originalPrice')} />
                </div>
                <div className="space-y-2">
                  <Label>Discounted Price *</Label>
                  <Input type="number" step="0.01" {...form.register('discountedPrice')} />
                </div>
              </div>
              
              {/* Live Preview */}
              <div className="border-t pt-6">
                <Label className="text-sm text-muted-foreground mb-3 block">Live Preview:</Label>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-foreground mb-2">{watchPriceTitle}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground line-through text-lg">
                      {watchCurrency} {watchOriginalPrice?.toFixed(2)}
                    </span>
                    <span className="text-3xl font-bold text-primary">
                      {watchCurrency} {watchDiscountedPrice?.toFixed(2)}
                    </span>
                    <span className="text-muted-foreground">PP</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Package Description */}
          <Card id="description" className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Package Description</CardTitle>
            </CardHeader>
            <CardContent>
              <Controller
                control={form.control}
                name="packageDescription"
                render={({ field }) => (
                  <RichTextEditor
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Write the full tour narrative and story here. Describe what makes this package special..."
                  />
                )}
              />
            </CardContent>
          </Card>

          {/* Section 6: Includes & Excludes */}
          <Card id="includes" className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Includes & Excludes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-base font-medium">Includes</Label>
                  <Controller
                    control={form.control}
                    name="includes"
                    render={({ field }) => (
                      <RichTextEditor
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="List what's included in the package..."
                      />
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-base font-medium">Excludes</Label>
                  <Controller
                    control={form.control}
                    name="excludes"
                    render={({ field }) => (
                      <RichTextEditor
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
          <Card id="highlights" className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Highlights of Your Journey</CardTitle>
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
                className="gap-2"
              >
                <Plus className="w-4 h-4" /> Add New Highlight
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {highlightFields.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed rounded-lg text-gray-500">
                  No highlights added yet. Click "Add New Highlight" to showcase journey moments.
                </div>
              ) : (
                highlightFields.map((field, index) => (
                  <div key={field.id} className="border rounded-lg p-6 bg-card shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                        <h4 className="font-semibold text-lg text-foreground">Highlight {index + 1}</h4>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeHighlight(index)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-6">
                      <ImageUpload
                        label="Highlight Image"
                        value={form.watch(`highlights.${index}.image`)}
                        onChange={(val) => form.setValue(`highlights.${index}.image`, val)}
                      />
                      
                      <div>
                        <Label>Day / Title *</Label>
                        <Input
                          {...form.register(`highlights.${index}.dayTitle`)}
                          placeholder="e.g., Day 1 – AIRPORT / Pinnawala Elephant Orphanage"
                          className="mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label>Description</Label>
                        <div className="mt-1">
                          <Controller
                            control={form.control}
                            name={`highlights.${index}.description`}
                            render={({ field }) => (
                              <RichTextEditor
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Describe this highlight..."
                              />
                            )}
                          />
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h5 className="font-medium mb-4 text-foreground">Extra Details</h5>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm">Check-in Hotel</Label>
                            <Input {...form.register(`highlights.${index}.checkInHotel`)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Room Type</Label>
                            <Input {...form.register(`highlights.${index}.roomType`)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Dinner & Overnight Stay</Label>
                            <Input {...form.register(`highlights.${index}.dinnerOvernight`)} />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Hotel Name</Label>
                            <Input {...form.register(`highlights.${index}.hotelName`)} />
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
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Navigation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {sections.map(section => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                    setActiveSection(section.id);
                  }}
                  className={`block px-3 py-2 rounded text-sm transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {section.label}
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}