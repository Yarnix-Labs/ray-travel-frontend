
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ReactNode } from "react";

interface AdminPageHeaderProps {
    heading: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
        icon?: ReactNode;
    };
    children?: ReactNode;
}

export function AdminPageHeader({
    heading,
    description,
    action,
    children,
}: AdminPageHeaderProps) {
    return (
        <div className="flex items-center justify-between space-y-2 mb-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">{heading}</h2>
                {description && (
                    <p className="text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            <div className="flex items-center space-x-2">
                {children}
                {action && (
                    <Button onClick={action.onClick} className="h-9">
                        {action.icon || <Plus className="mr-2 h-4 w-4" />}
                        {action.label}
                    </Button>
                )}
            </div>
        </div>
    );
}
