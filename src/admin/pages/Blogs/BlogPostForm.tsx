import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Trash2, Plus, Image, GripVertical, 
  Save, Eye, Upload, ArrowLeft, FileText, Loader2, Calendar, User
} from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { TiptapEditor } from '@/admin/components/ui/TiptapEditor';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// Image Upload Component
const ImageUpload = ({ value, onChange, label = '', className = '' }) => {
  const [preview, setPreview] = useState(value || '');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef(null);

  useEffect(() => {
    setPreview(value || '');
  }, [value]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      onChange?.(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (e) => {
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
              <Image className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {isDragging ? 'Drop your image here' : 'Click to upload or drag & drop'}
            </p>
            <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (max. 10MB)</p>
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

export default function BlogPostForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id && id !== 'new');
  
  const [activeSection, setActiveSection] = useState('basic');
  const [expandedBlocks, setExpandedBlocks] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const form = useForm({
    defaultValues: {
      title: '',
      heroImage: '',
      category: '',
      date: '',
      author: '',
      headerTitle: '',
      headerImage: '',
      contentBlocks: []
    }
  });

  const { fields: contentFields, append: appendContent, remove: removeContent, move: moveContent } = useFieldArray({
    control: form.control,
    name: 'contentBlocks'
  });

  // Load existing data for edit mode
  useEffect(() => {
    if (isEditMode && id) {
      setLoading(true);
      // TODO: Replace with actual blogService when available
      // Mock database of posts (mirroring BlogPosts.tsx)
      const mockPosts = [
        {
            id: "1",
            title: "Top 10 Beaches in Sri Lanka",
            category: "Travel Tips",
            publishedAt: "2024-01-15",
            image: "/src/assets/images/destination-adventure.jpg",
            author: "Admin"
        },
        {
            id: "2",
            title: "Hidden Gems of Kandy",
            category: "Destinations",
            publishedAt: "2024-01-10",
            image: "/src/assets/images/tour-temple.jpg",
            author: "Admin"
        },
        {
            id: "3",
            title: "Best Time to Visit Sigiriya",
            category: "Travel Tips",
            publishedAt: "2024-03-01",
            image: "/src/assets/images/sigirya.jpg",
            author: "Admin"
        },
        {
            id: "4",
            title: "Wildlife Safari Guide",
            category: "Activities",
            publishedAt: "2024-01-05",
            image: "/src/assets/images/elephant.jpg",
            author: "Admin"
        },
      ];

      const foundPost = mockPosts.find(p => p.id === id);

      const mockData = foundPost ? {
        title: foundPost.title,
        image: foundPost.image,
        category: foundPost.category,
        publishedAt: foundPost.publishedAt,
        author: foundPost.author,
        headerTitle: `${foundPost.title} - Complete Guide`, // Simulated detail
        headerImage: foundPost.image,
        contentBlocks: []
      } : {
        title: 'Discovering Sri Lanka',
        image: '/src/assets/images/sigirya.jpg',
        category: 'Travel Guide',
        publishedAt: 'March 30, 2023',
        author: 'Travel Connection',
        headerTitle: 'A Journey Through Paradise',
        headerImage: '',
        contentBlocks: []
      };
      
      form.reset({
        title: mockData.title || '',
        heroImage: mockData.image || '',
        category: mockData.category || '',
        date: mockData.publishedAt || '',
        author: mockData.author || '',
        headerTitle: mockData.headerTitle || '',
        headerImage: mockData.headerImage || '',
        contentBlocks: mockData.contentBlocks || []
      });
      setLoading(false);
    }
  }, [id, isEditMode]);

  const sections = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'header', label: 'Header Section' },
    { id: 'content', label: 'Content Blocks' }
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

  const toggleBlock = (index: number) => {
    setExpandedBlocks(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const addContentBlock = () => {
    const newIndex = contentFields.length;
    appendContent({ title: '', image: '', description: '' });
    setExpandedBlocks(prev => ({ ...prev, [newIndex]: true }));
  };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload = {
        title: data.title,
        image: data.heroImage,
        category: data.category,
        publishedAt: data.date,
        author: data.author,
        headerTitle: data.headerTitle,
        headerImage: data.headerImage,
        contentBlocks: data.contentBlocks
      };

      if (isEditMode && id) {
        // TODO: blogService.update(id, payload);
        toast.success('Blog post updated successfully');
      } else {
        // TODO: blogService.create(payload);
        toast.success('Blog post created successfully');
      }
      navigate('/admin/blog');
    } catch (error) {
      toast.error('Failed to save blog post');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading blog post...</span>
        </div>
      </div>
    );
  }

  const blogTitle = form.watch('title');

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
                onClick={() => navigate('/admin/blog')}
                className="h-10 w-10 rounded-lg border-border bg-card hover:bg-muted"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {isEditMode ? `Edit ${blogTitle || 'Blog Post'}` : 'Create New Blog Post'}
                </h1>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isEditMode ? 'bg-blue-500' : 'bg-amber-500'}`}></span>
                  {isEditMode ? 'Editing existing post' : 'Draft Mode - Fill in the details below'}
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
                  <><Eye className="w-4 h-4" /> {isEditMode ? 'Update' : 'Publish'} Post</>
                )}
              </Button>
            </div>
          </div>

          {/* Section 1: Basic Information */}
          <Card id="basic" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Blog Title <span className="text-destructive">*</span></Label>
                <Input
                  {...form.register('title')}
                  placeholder="e.g., Top 10 Things to Do in Sri Lanka"
                  className="h-12 text-base bg-background border-border focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <ImageUpload
                label="Hero Image *"
                value={form.watch('heroImage')}
                onChange={(val) => form.setValue('heroImage', val)}
              />
              
              {/* Category, Date, Author Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Category <span className="text-destructive">*</span></Label>
                  <Controller
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="h-11 bg-background border-border">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Travel Guide">Travel Guide</SelectItem>
                          <SelectItem value="Tips & Tricks">Tips & Tricks</SelectItem>
                          <SelectItem value="Culture">Culture</SelectItem>
                          <SelectItem value="Food">Food</SelectItem>
                          <SelectItem value="News">News</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Publish Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      {...form.register('date')}
                      placeholder="e.g., March 30, 2023"
                      className="h-11 pl-10 bg-background border-border focus:border-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Author</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      {...form.register('author')}
                      placeholder="e.g., Travel Connection"
                      className="h-11 pl-10 bg-background border-border focus:border-primary"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Header Section */}
          <Card id="header" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Blog Header Section
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Section Title</Label>
                <Input
                  {...form.register('headerTitle')}
                  placeholder="e.g., A Journey Through Paradise"
                  className="h-11 bg-background border-border focus:border-primary"
                />
                <p className="text-xs text-muted-foreground">This title appears at the top of your blog post</p>
              </div>
              <ImageUpload
                label="Header Image"
                value={form.watch('headerImage')}
                onChange={(val) => form.setValue('headerImage', val)}
              />
            </CardContent>
          </Card>

          {/* Section 3: Content Blocks */}
          <Card id="content" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-3">
                <span className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                Blog Content
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => appendContent({ type: 'description', content: '' })}
                  className="gap-2 border-border hover:bg-muted"
                >
                  <Plus className="w-4 h-4" /> Add Text Block
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => appendContent({ type: 'image', content: '' })}
                  className="gap-2 border-border hover:bg-muted"
                >
                  <Image className="w-4 h-4" /> Add Image
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {contentFields.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-lg bg-muted/20">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                    <FileText className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground mb-4">No content blocks yet. Add text and images to create your blog post.</p>
                  <div className="flex gap-3 justify-center">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendContent({ type: 'description', content: '' })}
                      className="gap-2"
                    >
                      <Plus className="w-4 h-4" /> Add Text
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendContent({ type: 'image', content: '' })}
                      className="gap-2"
                    >
                      <Image className="w-4 h-4" /> Add Image
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {contentFields.map((field, index) => (
                    <div 
                      key={field.id}
                      className="border border-border rounded-lg bg-card shadow-sm overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-top-2"
                    >
                      {/* Block Header */}
                      <div className="flex items-center justify-between p-3 bg-muted/30 border-b border-border">
                        <div className="flex items-center gap-3">
                          <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                          <span className="text-sm font-medium text-muted-foreground">
                            {form.watch(`contentBlocks.${index}.type`) === 'image' ? (
                              <span className="flex items-center gap-2">
                                <Image className="w-4 h-4" /> Image Block
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                <FileText className="w-4 h-4" /> Text Block
                              </span>
                            )}
                          </span>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeContent(index)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {/* Block Content */}
                      <div className="p-4">
                        {form.watch(`contentBlocks.${index}.type`) === 'image' ? (
                          <ImageUpload
                            value={form.watch(`contentBlocks.${index}.content`)}
                            onChange={(val) => form.setValue(`contentBlocks.${index}.content`, val)}
                          />
                        ) : (
                          <Controller
                            control={form.control}
                            name={`contentBlocks.${index}.content`}
                            render={({ field }) => (
                              <TiptapEditor
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Write your blog content here..."
                              />
                            )}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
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
          
          {/* Helper Card */}
          <Card className="mt-4 border border-border bg-white dark:bg-card shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-start gap-3">
                <span className="text-lg">💡</span>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Pro Tip</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Compelling stories and beautiful images help inspire travelers to visit your destinations.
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
