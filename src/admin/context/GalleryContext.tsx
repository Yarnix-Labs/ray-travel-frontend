import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import axios from "axios";
import { galleryService, GalleryCreatePayload } from "@/admin/services/galleryService";
import { toast } from "sonner";

interface GalleryContextType {
    isSaving: boolean;
    createGalleryItem: (payload: GalleryCreatePayload) => Promise<void>;
}

const GalleryContext = createContext<GalleryContextType | undefined>(undefined);

export const GalleryProvider = ({ children }: { children: ReactNode }) => {
    const [isSaving, setIsSaving] = useState(false);

    const createGalleryItem = useCallback(async (payload: GalleryCreatePayload) => {
        setIsSaving(true);
        try {
            await galleryService.create(payload);
            toast.success("Gallery item created successfully");
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Gallery create failed:", {
                    status: error.response?.status,
                    data: error.response?.data,
                });
            } else {
                console.error("Gallery create failed:", error);
            }
            throw error;
        } finally {
            setIsSaving(false);
        }
    }, []);

    return (
        <GalleryContext.Provider value={{ isSaving, createGalleryItem }}>
            {children}
        </GalleryContext.Provider>
    );
};

export const useGalleryContext = () => {
    const context = useContext(GalleryContext);
    if (!context) {
        throw new Error("useGalleryContext must be used within a GalleryProvider");
    }
    return context;
};
