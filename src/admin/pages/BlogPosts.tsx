
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { DataTable, Column } from "@/admin/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    category: string;
    status: "published" | "draft";
    author: string;
    publishedAt: string;
    image: string;
}

const mockPosts: BlogPost[] = [
    {
        id: "1",
        title: "Top 10 Beaches in Sri Lanka",
        slug: "top-10-beaches-sri-lanka",
        category: "Travel Tips",
        status: "published",
        author: "Admin",
        publishedAt: "2024-01-15",
        image: "/src/assets/images/destination-adventure.jpg",
    },
    {
        id: "2",
        title: "Hidden Gems of Kandy",
        slug: "hidden-gems-kandy",
        category: "Destinations",
        status: "published",
        author: "Admin",
        publishedAt: "2024-01-10",
        image: "/src/assets/images/tour-temple.jpg",
    },
    {
        id: "3",
        title: "Best Time to Visit Sigiriya",
        slug: "best-time-visit-sigiriya",
        category: "Travel Tips",
        status: "draft",
        author: "Admin",
        publishedAt: "",
        image: "/src/assets/images/sigirya.jpg",
    },
    {
        id: "4",
        title: "Wildlife Safari Guide",
        slug: "wildlife-safari-guide",
        category: "Activities",
        status: "published",
        author: "Admin",
        publishedAt: "2024-01-05",
        image: "/src/assets/images/elephant.jpg",
    },
];

export default function BlogPosts() {
    const navigate = useNavigate();
    const [data, setData] = useState<BlogPost[]>(mockPosts);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const handleDelete = () => {
        if (deleteId) {
            setData(data.filter(p => p.id !== deleteId));
            toast.success("Blog post deleted");
            setDeleteId(null);
        }
    };

    const columns: Column<BlogPost>[] = [
        {
            key: "image",
            header: "Image",
            width: "w-[80px]",
            sortable: false,
            render: (item) => (
                <div className="h-12 w-16 rounded-lg overflow-hidden bg-muted">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                </div>
            )
        },
        {
            key: "title",
            header: "Title",
            render: (item) => (
                <div className="flex flex-col">
                    <span className="font-medium">{item.title}</span>
                    <span className="text-xs text-muted-foreground">{item.slug}</span>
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
            key: "status",
            header: "Status",
            render: (item) => (
                <Badge 
                    variant={item.status === "published" ? "default" : "outline"}
                    className={item.status === "published" ? "bg-emerald-500 hover:bg-emerald-600" : ""}
                >
                    {item.status === "published" ? "Published" : "Draft"}
                </Badge>
            )
        },
        {
            key: "publishedAt",
            header: "Date",
            render: (item) => (
                <span className="text-muted-foreground">
                    {item.publishedAt || "—"}
                </span>
            )
        },
    ];

    return (
        <>
            <AdminPageHeader
                heading="Blog Posts"
                description="Manage your blog articles and travel guides."
                action={{
                    label: "New Post",
                    onClick: () => navigate("/admin/blog/new")
                }}
            />

            <DataTable
                data={data}
                columns={columns}
                searchKey="title"
                actions={(item) => (
                    <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => window.open(`/blog/${item.slug}`, '_blank')}>
                            <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/blog/${item.id}`)}>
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
