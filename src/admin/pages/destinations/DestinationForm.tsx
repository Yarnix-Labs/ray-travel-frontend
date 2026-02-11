import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Trash2, Plus, Image, Save, Eye, Upload, ArrowLeft, MapPin, Loader2, X
} from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { TiptapEditor } from '@/admin/components/ui/TiptapEditor';
import { useParams, useNavigate } from 'react-router-dom';
import { useDestination, useDestinationMutations } from '@/hooks/useAdminData';
import { uploadImage } from '@/api/services/storage';
import { toast } from 'sonner';
import type { DestinationCreatePayload, KeyHighlightInput } from '@/admin/services/destinationService';

// Image upload that stores URL (uses uploadImage API)
const ImageUpload = ({
  value,
  onChange,
  label = '',
  className = '',
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}) => {
  const [preview, setPreview] = useState(value || '');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreview(value || '');
  }, [value]);

  const processFile = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }
    setIsUploading(true);
    try {
      const url = await uploadImage(file);
      setPreview(url);
      onChange(url);
    } catch {
      toast.error('Image upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith('image/')) await processFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <Label className="text-sm font-semibold text-foreground">{label}</Label>}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => !preview && !isUploading && fileInputRef.current?.click()}
        className={`relative rounded-lg overflow-hidden transition-all border-2 border-dashed p-6 cursor-pointer ${
          preview ? 'border-0' : 'border-border bg-muted/20 hover:border-primary/50'
        }`}
      >
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg flex items-center justify-center gap-2 opacity-0 hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                className="p-2.5 bg-white rounded-lg shadow-lg"
              >
                <Upload className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setPreview(''); onChange(''); }}
                className="p-2.5 bg-destructive text-white rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Image className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {isUploading ? 'Uploading...' : 'Click to upload or drag & drop'}
            </p>
            <p className="text-xs text-muted-foreground">PNG, JPG or GIF (max 10MB)</p>
          </div>
        )}
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
      </div>
    </div>
  );
};

type FormValues = {
  title: string;
  content: string;
  excerpt: string;
  coverImage: string;
  specificName: string;
  bestTime: string;
  tourCount: number;
  explorerNote: string;
  location: string;
  images: string[];
  tags: string[];
  keyHighlights: KeyHighlightInput[];
};

const defaultValues: FormValues = {
  title: '',
  content: '',
  excerpt: '',
  coverImage: '',
  specificName: '',
  bestTime: '',
  tourCount: 0,
  explorerNote: '',
  location: '',
  images: [],
  tags: [],
  keyHighlights: [],
};

export default function DestinationForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id && id !== 'new');

  const [activeSection, setActiveSection] = useState('basic');

  const { data: destination, isLoading: loading } = useDestination(id);
  const { createMutation, updateMutation } = useDestinationMutations();
  const saving = createMutation.isPending || updateMutation.isPending;

  const form = useForm<FormValues>({ defaultValues });

  const { fields: highlightFields, append: appendHighlight, remove: removeHighlight } = useFieldArray({
    control: form.control,
    name: 'keyHighlights',
  });

  useEffect(() => {
    if (destination && isEditMode) {
      const rawLocation = (destination as unknown as { location?: string | { lat?: number; lng?: number } }).location;

      form.reset({
        title: (destination as { name?: string }).name ?? '',
        content: (destination as { content?: string }).content ?? '',
        excerpt: (destination as { excerpt?: string }).excerpt ?? (destination as { description?: string }).description ?? '',
        coverImage: (destination as { image?: string }).image ?? '',
        specificName: (destination as { specificName?: string }).specificName ?? '',
        bestTime: (destination as { bestTimeToVisit?: string }).bestTimeToVisit ?? (destination as { bestTime?: string }).bestTime ?? '',
        tourCount: (destination as { tours?: number }).tours ?? 0,
        explorerNote: (destination as { explorerNote?: string }).explorerNote ?? '',
        location: typeof rawLocation === 'string' ? rawLocation : '',
        images: (destination as { gallery?: string[] }).gallery ?? [],
        tags: (destination as { highlights?: string[] }).highlights ?? [],
        keyHighlights: (destination as { keyHighlights?: KeyHighlightInput[] }).keyHighlights ?? [],
      });
    }
  }, [destination, isEditMode, form]);

  const sections = [
    { id: 'basic', label: 'Basic & location' },
    { id: 'content', label: 'Content' },
    { id: 'media', label: 'Cover & gallery' },
    { id: 'tags', label: 'Tags' },
    { id: 'highlights', label: 'Key highlights' },
  ];

  const buildPayload = (data: FormValues): DestinationCreatePayload => ({
    title: data.title.trim(),
    content: data.content || '<p></p>',
    excerpt: data.excerpt.trim(),
    coverImage: data.coverImage || '',
    specificName: data.specificName.trim() || undefined,
    bestTime: data.bestTime.trim() || undefined,
    tourCount: data.tourCount || undefined,
    explorerNote: data.explorerNote.trim() || undefined,
    location: data.location.trim() || undefined,
    images: data.images.filter(Boolean),
    tags: data.tags.filter(Boolean),
    keyHighlights: data.keyHighlights.filter((h) => h.title.trim() || h.description.trim()),
  });

  const onSubmit = async (data: FormValues) => {
    if (!data.title.trim()) {
      toast.error('Title is required.');
      return;
    }
    if (!data.coverImage) {
      toast.error('Cover image is required.');
      return;
    }
    const payload = buildPayload(data);
    if (isEditMode && id) {
      updateMutation.mutate(
        { id, data: payload as unknown as Record<string, unknown> },
        {
          onSuccess: () => {
            toast.success('Destination updated.');
            navigate('/admin/destinations');
          },
          onError: () => toast.error('Failed to update destination.'),
        }
      );
    } else {
      createMutation.mutate(payload as unknown as Parameters<typeof createMutation.mutate>[0], {
        onSuccess: () => {
          toast.success('Destination created.');
          navigate('/admin/destinations');
        },
        onError: () => toast.error('Failed to create destination.'),
      });
    }
  };

  const addGalleryImage = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      try {
        const url = await uploadImage(file);
        form.setValue('images', [...form.getValues('images'), url]);
      } catch {
        toast.error('Image upload failed.');
      }
    };
    input.click();
  };

  const removeGalleryImage = (index: number) => {
    const list = form.getValues('images').filter((_, i) => i !== index);
    form.setValue('images', list);
  };

  const tagsValue = form.watch('tags') || [];

  if (loading && isEditMode) {
    return (
      <div className="min-h-screen bg-muted/50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading destination...</span>
        </div>
      </div>
    );
  }

  const destinationTitle = form.watch('title');

  return (
    <div className="min-h-screen bg-muted/50">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        <div className="flex-1 space-y-6 pb-48">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => navigate('/admin/destinations')} className="h-10 w-10 rounded-lg">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {isEditMode ? `Edit ${destinationTitle || 'Destination'}` : 'Create New Destination'}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {isEditMode ? 'Editing existing destination' : 'Fill in the details below'}
                </p>
              </div>
            </div>
            <Button onClick={form.handleSubmit(onSubmit)} className="gap-2 h-10 px-5 bg-primary hover:bg-primary/90" disabled={saving}>
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : <><Eye className="w-4 h-4" /> {isEditMode ? 'Update' : 'Publish'} Destination</>}
            </Button>
          </div>

          {/* Basic & location */}
          <Card id="basic" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold">Basic & location</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <Label>Title <span className="text-destructive">*</span></Label>
                <Input {...form.register('title')} placeholder="e.g. Anuradhapura" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label>Short description (excerpt)</Label>
                <Input {...form.register('excerpt')} placeholder="Short description" className="h-11" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Specific name</Label>
                  <Input {...form.register('specificName')} placeholder="specificName" className="h-11" />
                </div>
                <div className="space-y-2">
                  <Label>Best time to visit</Label>
                  <Input {...form.register('bestTime')} placeholder="e.g. Dec–Mar" className="h-11" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tour count</Label>
                  <Input
                    type="number"
                    min={0}
                    {...form.register('tourCount', { valueAsNumber: true })}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input {...form.register('location')} placeholder="e.g. Central Province" className="h-11" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Explorer note</Label>
                <Input {...form.register('explorerNote')} placeholder="Explorer note" className="h-11" />
              </div>
            </CardContent>
          </Card>

          {/* Content */}
          <Card id="content" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold">Content</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Controller
                control={form.control}
                name="content"
                render={({ field }) => (
                  <TiptapEditor value={field.value} onChange={field.onChange} placeholder="Detailed HTML content..." />
                )}
              />
            </CardContent>
          </Card>

          {/* Cover & gallery */}
          <Card id="media" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold">Cover & gallery</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <ImageUpload
                label="Cover image *"
                value={form.watch('coverImage')}
                onChange={(url) => form.setValue('coverImage', url)}
              />
              <div className="space-y-2">
                <Label>Gallery images</Label>
                <div className="flex flex-wrap gap-3">
                  {(form.watch('images') || []).map((url, index) => (
                    <div key={index} className="relative w-24 h-24 rounded-lg overflow-hidden border border-border">
                      <img src={url} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(index)}
                        className="absolute top-1 right-1 p-1 bg-destructive text-white rounded-full"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addGalleryImage}
                    className="w-24 h-24 rounded-lg border-2 border-dashed border-border bg-muted/20 flex items-center justify-center hover:border-primary/50"
                  >
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card id="tags" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4">
              <CardTitle className="text-lg font-bold">Tags</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Controller
                control={form.control}
                name="tags"
                render={({ field }) => (
                  <Input
                    placeholder="e.g. culture, temple (comma or space separated)"
                    value={field.value?.join(', ') ?? ''}
                    onChange={(e) => form.setValue('tags', e.target.value.split(/[\s,]+/).filter(Boolean))}
                    className="h-11"
                  />
                )}
              />
            </CardContent>
          </Card>

          {/* Key highlights */}
          <Card id="highlights" className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold">Key highlights</CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={() => appendHighlight({ title: '', description: '' })} className="gap-2">
                <Plus className="w-4 h-4" /> Add
              </Button>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {highlightFields.length === 0 ? (
                <p className="text-sm text-muted-foreground">No highlights yet. Click Add to add one.</p>
              ) : (
                highlightFields.map((field, index) => (
                  <div key={field.id} className="flex gap-4 items-start p-4 rounded-lg border border-border bg-muted/10">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input {...form.register(`keyHighlights.${index}.title`)} placeholder="Title" className="h-10" />
                      <Input {...form.register(`keyHighlights.${index}.description`)} placeholder="Description" className="h-10" />
                    </div>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeHighlight(index)} className="text-destructive shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block w-64 sticky top-24 h-fit">
          <Card className="border border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border bg-muted/30 py-3">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sections</CardTitle>
            </CardHeader>
            <CardContent className="p-3 space-y-1">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => { e.preventDefault(); document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' }); setActiveSection(section.id); }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${activeSection === section.id ? 'bg-primary text-primary-foreground font-medium' : 'text-muted-foreground hover:bg-muted'}`}
                >
                  <MapPin className="w-4 h-4" />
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
