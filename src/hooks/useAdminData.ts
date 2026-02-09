
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tourService } from "@/admin/services/tourService";
import { destinationService } from "@/admin/services/destinationService";
import { blogService } from "@/admin/services/blogService";
import { thingsToDoService } from "@/admin/services/thingsToDoService";
import { toast } from "sonner";

// --- Tours ---
export const useTours = () => {
    return useQuery({
        queryKey: ["tours"],
        queryFn: () => tourService.getAll(),
    });
};

export const useTour = (id: string | undefined) => {
    return useQuery({
        queryKey: ["tours", id],
        queryFn: () => (id ? tourService.getById(id) : null),
        enabled: !!id && id !== "new",
    });
};

export const useTourMutations = () => {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: (data: any) => tourService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tours"] });
            toast.success("Tour created successfully");
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => tourService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tours"] });
            toast.success("Tour updated successfully");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => tourService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tours"] });
            toast.success("Tour deleted successfully");
        },
    });

    return { createMutation, updateMutation, deleteMutation };
};

// --- Destinations ---
export const useDestinations = () => {
    return useQuery({
        queryKey: ["destinations"],
        queryFn: () => destinationService.getAll(),
    });
};

export const useDestination = (id: string | undefined) => {
    return useQuery({
        queryKey: ["destinations", id],
        queryFn: () => (id ? destinationService.getById(id) : null),
        enabled: !!id && id !== "new",
    });
};

export const useDestinationMutations = () => {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: (data: any) => destinationService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["destinations"] });
            toast.success("Destination created successfully");
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => destinationService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["destinations"] });
            toast.success("Destination updated successfully");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => destinationService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["destinations"] });
            toast.success("Destination deleted successfully");
        },
    });

    return { createMutation, updateMutation, deleteMutation };
};

// --- Blogs ---
export const useBlogs = () => {
    return useQuery({
        queryKey: ["blogs"],
        queryFn: () => blogService.getAll(),
    });
};

export const useBlog = (id: string | undefined) => {
    return useQuery({
        queryKey: ["blogs", id],
        queryFn: () => (id ? blogService.getById(id) : null),
        enabled: !!id && id !== "new",
    });
};

export const useBlogMutations = () => {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: (data: any) => blogService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
            toast.success("Blog post created successfully");
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => blogService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
            toast.success("Blog post updated successfully");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => blogService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
            toast.success("Blog post deleted successfully");
        },
    });

    return { createMutation, updateMutation, deleteMutation };
};

// --- Things To Do ---
export const useThingsToDo = () => {
    return useQuery({
        queryKey: ["thingsToDo"],
        queryFn: () => thingsToDoService.getAll(),
    });
};

export const useThingToDo = (id: string | undefined) => {
    return useQuery({
        queryKey: ["thingsToDo", id],
        queryFn: () => (id ? thingsToDoService.getById(id) : null),
        enabled: !!id && id !== "new",
    });
};

export const useThingsToDoMutations = () => {
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: (data: any) => thingsToDoService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["thingsToDo"] });
            toast.success("Activity created successfully");
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => thingsToDoService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["thingsToDo"] });
            toast.success("Activity updated successfully");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => thingsToDoService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["thingsToDo"] });
            toast.success("Activity deleted successfully");
        },
    });

    return { createMutation, updateMutation, deleteMutation };
};
