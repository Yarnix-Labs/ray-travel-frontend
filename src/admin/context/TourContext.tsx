import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import axios from "axios";
import { tourService } from "@/admin/services/tourService";
import type { AdminTourPackage } from "@/admin/services/tourService";
import { toast } from "sonner";

interface TourContextType {
    isLoading: boolean;
    isSaving: boolean;
    getTourById: (id: string) => Promise<AdminTourPackage | undefined>;
    createTour: (data: Omit<AdminTourPackage, "id">) => Promise<AdminTourPackage>;
    updateTour: (id: string, data: Partial<AdminTourPackage>) => Promise<AdminTourPackage>;
    deleteTour: (id: string) => Promise<void>;
}

const TourContext = createContext<TourContextType | undefined>(undefined);

export const TourProvider = ({ children }: { children: ReactNode }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const getTourById = useCallback(async (id: string) => {
        setIsLoading(true);
        try {
            return await tourService.getById(id);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createTour = useCallback(async (data: Omit<AdminTourPackage, "id">) => {
        setIsSaving(true);
        try {
            const created = await tourService.create(data);
            toast.success("Tour package created successfully");
            return created;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Tour create failed:", {
                    status: error.response?.status,
                    data: error.response?.data,
                });
            } else {
                console.error("Tour create failed:", error);
            }
            throw error;
        } finally {
            setIsSaving(false);
        }
    }, []);

    const updateTour = useCallback(async (id: string, data: Partial<AdminTourPackage>) => {
        setIsSaving(true);
        try {
            const updated = await tourService.update(id, data);
            toast.success("Tour package updated successfully");
            return updated;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Tour update failed:", {
                    status: error.response?.status,
                    data: error.response?.data,
                });
            } else {
                console.error("Tour update failed:", error);
            }
            throw error;
        } finally {
            setIsSaving(false);
        }
    }, []);

    const deleteTour = useCallback(async (id: string) => {
        setIsSaving(true);
        try {
            await tourService.delete(id);
            toast.success("Tour package deleted successfully");
        } finally {
            setIsSaving(false);
        }
    }, []);

    return (
        <TourContext.Provider value={{ isLoading, isSaving, getTourById, createTour, updateTour, deleteTour }}>
            {children}
        </TourContext.Provider>
    );
};

export const useTourContext = () => {
    const context = useContext(TourContext);
    if (!context) {
        throw new Error("useTourContext must be used within a TourProvider");
    }
    return context;
};
