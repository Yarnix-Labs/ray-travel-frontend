/**
 * Public (read-only) API layer for the marketing site.
 * All functions call the real API endpoints.
 * No auth required for these endpoints.
 */
import axiosInstance from "@/api";
import { ENDPOINTS } from "@/api/endpoints";
import type { TourPackage } from "@/lib/data/tourPackages";
import type { Destination } from "@/lib/data/destinations";
import type { BlogPost } from "@/lib/data/blogPosts";
import type { ThingToDo } from "@/lib/data/thingsToDo";

// --- Tours ---
export async function getPublicTours(): Promise<TourPackage[]> {
    const { data } = await axiosInstance.get<TourPackage[]>(ENDPOINTS.tours);
    return data;
}

export async function getPublicTourBySlug(slug: string): Promise<TourPackage | undefined> {
    try {
        const { data } = await axiosInstance.get<TourPackage>(ENDPOINTS.tourBySlug(slug));
        return data;
    } catch {
        // Fallback: fetch list and find by slug if by-slug endpoint doesn't exist
        const list = await getPublicTours();
        return list.find((t) => t.slug === slug);
    }
}

// --- Destinations ---

interface DestinationListResponse {
    items: Destination[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}


export async function getPublicDestinationsList(page: number = 1): Promise<DestinationListResponse> {
    const { data } = await axiosInstance.get(ENDPOINTS.destinationsList(page));
    return data.data;
    
}

export async function getPublicDestinations(): Promise<Destination[]> {
    const { data } = await axiosInstance.get<Destination[]>(ENDPOINTS.destinations);
    return data;
}

export async function getPublicDestinationBySlug(slug: string): Promise<Destination | undefined> {
    try {
        const { data } = await axiosInstance.get<Destination>(ENDPOINTS.destinationBySlug(slug));
        return data;
    } catch {
        // Fallback: fetch list and find by slug if by-slug endpoint doesn't exist
        const list = await getPublicDestinations();
        return list.find((d) => d.slug === slug);
    }
}

// ✅ Get single destination by ID (published)
export async function getPublicDestinationById(id: number): Promise<Destination> {
    try {
        const { data } = await axiosInstance.get(
            ENDPOINTS.destinationById(id.toString())
        );
        
        console.log("📡 API Response for destination ID", id, ":", data);
        
        // Return the nested destination object
        return data.data;
    } catch (error) {
        console.error("❌ Error fetching destination by ID:", error);
        throw error;
    }
}



// --- Blogs ---
export async function getPublicBlogs(): Promise<BlogPost[]> {
    const { data } = await axiosInstance.get<BlogPost[]>(ENDPOINTS.blogs);
    return data;
}

export async function getPublicBlogBySlug(slug: string): Promise<BlogPost | undefined> {
    try {
        const { data } = await axiosInstance.get<BlogPost>(ENDPOINTS.blogBySlug(slug));
        return data;
    } catch {
        // Fallback: fetch list and find by slug if by-slug endpoint doesn't exist
        const list = await getPublicBlogs();
        return list.find((b) => b.slug === slug);
    }
}

// --- Things to do ---
export async function getPublicThingsToDo(): Promise<ThingToDo[]> {
    const { data } = await axiosInstance.get<ThingToDo[]>(ENDPOINTS.thingsToDo);
    return data;
}

export async function getPublicThingToDoBySlug(slug: string): Promise<ThingToDo | undefined> {
    try {
        const { data } = await axiosInstance.get<ThingToDo>(ENDPOINTS.thingToDoBySlug(slug));
        return data;
    } catch {
        // Fallback: fetch list and find by slug if by-slug endpoint doesn't exist
        const list = await getPublicThingsToDo();
        return list.find((t) => t.slug === slug);
    }
}
