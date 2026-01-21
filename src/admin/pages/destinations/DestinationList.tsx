
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { DataTable, Column } from "@/admin/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { destinationService, AdminDestination } from "@/admin/services/destinationService";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";

export default function DestinationList() {
    const navigate = useNavigate();
    const [data, setData] = useState<AdminDestination[]>([]);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setData(destinationService.getAll());
    };

    const handleDelete = () => {
        if (deleteId) {
            destinationService.delete(deleteId);
            toast.success("Destination deleted");
            setDeleteId(null);
            loadData();
        }
    };

    const columns: Column<AdminDestination>[] = [
        {
            key: "image",
            header: "Image",
            width: "w-[80px]",
            render: (item) => (
                <div className="h-10 w-10 rounded-md overflow-hidden bg-muted">
                    {item.image ? (
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs">No Img</div>
                    )}
                </div>
            )
        },
        {
            key: "name",
            header: "Name",
            render: (item) => (
                <div className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-muted-foreground">{item.subtitle}</span>
                </div>
            )
        },
        {
            key: "tours",
            header: "Tours Count",
            render: (item) => item.tours || 0
        }
    ];

    return (
        <>
            <AdminPageHeader
                heading="Destinations"
                description="Manage the locations available for tours."
                action={{
                    label: "Add Destination",
                    onClick: () => navigate("/admin/destinations/new")
                }}
            />

            <DataTable
                data={data}
                columns={columns}
                searchKey="name"
                actions={(item) => (
                    <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/destinations/${item.id}`)}>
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
