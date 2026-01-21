
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { DataTable, Column } from "@/admin/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { tourService, AdminTourPackage } from "@/admin/services/tourService";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";

export default function TourList() {
    const navigate = useNavigate();
    const [data, setData] = useState<AdminTourPackage[]>([]);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setData(tourService.getAll());
    };

    const handleDelete = () => {
        if (deleteId) {
            tourService.delete(deleteId);
            toast.success("Tour package deleted");
            setDeleteId(null);
            loadData();
        }
    };

    const columns: Column<AdminTourPackage>[] = [
        {
            key: "name",
            header: "Package Name",
            render: (item) => (
                <div className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-muted-foreground">{item.slug}</span>
                </div>
            )
        },
        {
            key: "duration",
            header: "Duration",
            width: "w-[150px]"
        },
        {
            key: "heroImage",
            header: "Image",
            render: (item) => (
                <img src={item.heroImage} alt={item.name} className="h-10 w-16 object-cover rounded" />
            ),
            width: "w-[100px]"
        }
    ];

    return (
        <>
            <AdminPageHeader
                heading="Tour Packages"
                description="Manage your travel packages and itineraries."
                action={{
                    label: "Add New Package",
                    onClick: () => navigate("/admin/tours/new")
                }}
            />

            <DataTable
                data={data}
                columns={columns}
                searchKey="name"
                actions={(item) => (
                    <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => window.open(`/tour-packages/${item.slug}`, '_blank')}>
                            <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/tours/${item.id}`)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteId(item.id)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            />

            <DeleteDialog
                open={!!deleteId}
                onOpenChange={(open) => !open && setDeleteId(null)}
                onConfirm={handleDelete}
            />
        </>
    );
}
