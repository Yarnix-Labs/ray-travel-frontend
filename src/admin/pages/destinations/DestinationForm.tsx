
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { destinationService, AdminDestination } from "@/admin/services/destinationService";
import { toast } from "sonner";

export default function DestinationForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = id && id !== "new";

    const form = useForm<AdminDestination>({
        defaultValues: {
            name: "",
            subtitle: "",
            image: "",
            tours: 0
        }
    });

    useEffect(() => {
        if (isEdit) {
            const data = destinationService.getById(id);
            if (data) {
                form.reset(data);
            } else {
                // Handle mock data id mismatch if necessary or just strict check
                toast.error("Destination not found");
                navigate("/admin/destinations");
            }
        }
    }, [id, isEdit, form, navigate]);

    const onSubmit = (data: AdminDestination) => {
        try {
            if (isEdit) {
                destinationService.update(id, data);
                toast.success("Destination updated successfully");
            } else {
                destinationService.create(data);
                toast.success("Destination created successfully");
            }
            navigate("/admin/destinations");
        } catch (e) {
            toast.error("An error occurred");
        }
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <AdminPageHeader
                heading={isEdit ? "Edit Destination" : "New Destination"}
                description={isEdit ? `Editing ${form.getValues("name")}` : "Create a new destination"}
            >
                <Button variant="outline" onClick={() => navigate("/admin/destinations")}>
                    Cancel
                </Button>
                <Button onClick={form.handleSubmit(onSubmit)}>
                    {isEdit ? "Save Changes" : "Create Destination"}
                </Button>
            </AdminPageHeader>

            <Card>
                <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                        <Label>Destination Name</Label>
                        <Input {...form.register("name")} placeholder="e.g. France" />
                    </div>
                    <div className="space-y-2">
                        <Label>Subtitle</Label>
                        <Input {...form.register("subtitle")} placeholder="e.g. Europe" />
                    </div>
                    <div className="space-y-2">
                        <Label>Image URL</Label>
                        <Input {...form.register("image")} placeholder="/path/to/image.jpg" />
                    </div>
                    <div className="space-y-2">
                        <Label>Tour Count (Display only)</Label>
                        <Input type="number" {...form.register("tours", { valueAsNumber: true })} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
