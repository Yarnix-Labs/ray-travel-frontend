
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { DataTable, Column } from "@/admin/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";

interface ThingToDo {
    id: string;
    name: string;
    slug: string;
    category: string;
    location: string;
    duration: string;
    difficulty: "Easy" | "Moderate" | "Challenging";
    image: string;
}

const mockActivities: ThingToDo[] = [
    {
        id: "1",
        name: "Sigiriya Rock Climbing",
        slug: "sigiriya-rock-climbing",
        category: "Adventure",
        location: "Sigiriya",
        duration: "3-4 hours",
        difficulty: "Moderate",
        image: "/src/assets/images/sigirya.jpg",
    },
    {
        id: "2",
        name: "Whale Watching Mirissa",
        slug: "whale-watching-mirissa",
        category: "Wildlife",
        location: "Mirissa",
        duration: "Half Day",
        difficulty: "Easy",
        image: "/src/assets/images/seawomen.jpg",
    },
    {
        id: "3",
        name: "Tea Plantation Tour",
        slug: "tea-plantation-tour",
        category: "Cultural",
        location: "Nuwara Eliya",
        duration: "2-3 hours",
        difficulty: "Easy",
        image: "/src/assets/images/tea.jpg",
    },
    {
        id: "4",
        name: "Elephant Safari",
        slug: "elephant-safari",
        category: "Wildlife",
        location: "Udawalawe",
        duration: "Half Day",
        difficulty: "Easy",
        image: "/src/assets/images/elephant.jpg",
    },
];

export default function ThingsToDoList() {
    const navigate = useNavigate();
    const [data, setData] = useState<ThingToDo[]>(mockActivities);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const handleDelete = () => {
        if (deleteId) {
            setData(data.filter(p => p.id !== deleteId));
            toast.success("Activity deleted");
            setDeleteId(null);
        }
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case "Easy": return "bg-emerald-500 hover:bg-emerald-600";
            case "Moderate": return "bg-amber-500 hover:bg-amber-600";
            case "Challenging": return "bg-rose-500 hover:bg-rose-600";
            default: return "";
        }
    };

    const columns: Column<ThingToDo>[] = [
        {
            key: "image",
            header: "Image",
            width: "w-[80px]",
            sortable: false,
            render: (item) => (
                <div className="h-12 w-16 rounded-lg overflow-hidden bg-muted">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
            )
        },
        {
            key: "name",
            header: "Activity",
            render: (item) => (
                <div className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-muted-foreground">{item.location}</span>
                </div>
            )
        },
        {
            key: "category",
            header: "Category",
            render: (item) => (
                <Badge variant="secondary" className="font-normal">
                    {item.category}
                </Badge>
            )
        },
        {
            key: "duration",
            header: "Duration",
        },
        {
            key: "difficulty",
            header: "Difficulty",
            render: (item) => (
                <Badge className={getDifficultyColor(item.difficulty)}>
                    {item.difficulty}
                </Badge>
            )
        },
    ];

    return (
        <>
            <AdminPageHeader
                heading="Things To Do"
                description="Manage activities and experiences for travelers."
                action={{
                    label: "Add Activity",
                    onClick: () => navigate("/admin/things-to-do/new")
                }}
            />

            <DataTable
                data={data}
                columns={columns}
                searchKey="name"
                actions={(item) => (
                    <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => window.open(`/activities/${item.slug}`, '_blank')}>
                            <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/things-to-do/${item.id}`)}>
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
