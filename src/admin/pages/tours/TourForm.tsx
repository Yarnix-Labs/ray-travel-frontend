
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { tourService, AdminTourPackage } from "@/admin/services/tourService";
import { toast } from "sonner";
import { Trash2, Plus, Image as ImageIcon, Map, Layers } from "lucide-react";

export default function TourForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = id && id !== "new";
    const [activeTab, setActiveTab] = useState("overview");

    const form = useForm<AdminTourPackage>({
        defaultValues: {
            name: "",
            slug: "",
            duration: "",
            heroImage: "/placeholder.svg",
            vision: {
                title: "Our Vision",
                description: "",
                image: "/placeholder.svg"
            },
            itinerary: []
        }
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "itinerary"
    });

    // Watch for image changes to show previews
    const heroImage = form.watch("heroImage");
    const visionImage = form.watch("vision.image");

    useEffect(() => {
        if (isEdit) {
            const data = tourService.getById(id);
            if (data) {
                form.reset(data);
            } else {
                toast.error("Tour not found");
                navigate("/admin/tours");
            }
        }
    }, [id, isEdit, form, navigate]);

    const onSubmit = (data: AdminTourPackage) => {
        try {
            if (isEdit) {
                tourService.update(id, data);
                toast.success("Tour updated successfully");
            } else {
                tourService.create(data);
                toast.success("Tour created successfully");
            }
            navigate("/admin/tours");
        } catch (e) {
            toast.error("An error occurred");
        }
    };

    return (
        <div className="space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <AdminPageHeader
                heading={isEdit ? "Edit Tour Package" : "New Tour Package"}
                description={isEdit ? `Editing ${form.getValues("name")}` : "Create a new travel package"}
            >
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => navigate("/admin/tours")}>
                        Cancel
                    </Button>
                    <Button onClick={form.handleSubmit(onSubmit)}>
                        {isEdit ? "Save Changes" : "Create Package"}
                    </Button>
                </div>
            </AdminPageHeader>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                    <TabsTrigger value="overview" className="flex gap-2 items-center"><Layers className="w-4 h-4" /> Overview</TabsTrigger>
                    <TabsTrigger value="itinerary" className="flex gap-2 items-center"><Map className="w-4 h-4" /> Itinerary</TabsTrigger>
                    <TabsTrigger value="media" className="flex gap-2 items-center"><ImageIcon className="w-4 h-4" /> Media & Vision</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                    <div className="grid gap-6 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Basic Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Package Name</Label>
                                    <Input {...form.register("name")} placeholder="e.g. Best of Sri Lanka" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Slug</Label>
                                        <Input {...form.register("slug")} placeholder="e.g. best-of-sri-lanka" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Duration</Label>
                                        <Input {...form.register("duration")} placeholder="e.g. 5 Days" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="itinerary" className="space-y-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Day-by-Day Itinerary</CardTitle>
                            <Button variant="outline" size="sm" onClick={() => append({ day: fields.length + 1, title: "", location: "", description: "" })}>
                                <Plus className="mr-2 h-4 w-4" /> Add Day
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {fields.length === 0 && (
                                <div className="text-center py-10 text-muted-foreground border-2 border-dashed rounded-lg">
                                    No itinerary days added yet. Click "Add Day" to start.
                                </div>
                            )}
                            {fields.map((field, index) => (
                                <div key={field.id} className="relative pl-6 border-l-2 border-muted pb-6 last:pb-0">
                                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary" />
                                    <div className="w-full bg-card rounded-lg border p-4 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-semibold text-sm">Day {index + 1}</h4>
                                            <Button variant="ghost" size="sm" className="text-destructive h-8 w-8 p-0" onClick={() => remove(index)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Title</Label>
                                                <Input {...form.register(`itinerary.${index}.title`)} placeholder="e.g. COLOMBO - KANDY" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Location</Label>
                                                <Input {...form.register(`itinerary.${index}.location`)} placeholder="e.g. Kandy" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Description</Label>
                                            <Textarea {...form.register(`itinerary.${index}.description`)} className="min-h-[80px]" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="media" className="space-y-4">
                    <div className="grid gap-6 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Hero Image</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Hero Image URL</Label>
                                    <Input {...form.register("heroImage")} placeholder="/path/to/image.jpg" />
                                </div>
                                <div className="aspect-video w-full rounded-md border bg-muted overflow-hidden relative group">
                                    {heroImage ? (
                                        <img src={heroImage} alt="Hero Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "/placeholder.svg")} />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-muted-foreground">No Preview</div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Vision Section</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Title</Label>
                                    <Input {...form.register("vision.title")} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Description</Label>
                                    <Textarea {...form.register("vision.description")} className="min-h-[100px]" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Vision Image URL</Label>
                                    <Input {...form.register("vision.image")} />
                                </div>
                                <div className="aspect-video w-full rounded-md border bg-muted overflow-hidden relative">
                                    {visionImage ? (
                                        <img src={visionImage} alt="Vision Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "/placeholder.svg")} />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-muted-foreground">No Preview</div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
