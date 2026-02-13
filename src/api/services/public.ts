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
import type { ContactMessage, ContactMessageResponse } from "@/lib/data/contactus";
import type { CreateBooking, CreateBookingResponse } from "@/lib/data/booking";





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


interface ThingsToDoListResponse {
    items: ThingToDo[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}

export interface BlogListResponse {
    items: BlogPost[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}


export interface TourPackageListResponse {
    items: TourPackage[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}


// tourlist
export async function getPublicTourPacakgesList(page: number = 1): Promise<TourPackageListResponse> {
    const { data } = await axiosInstance.get(ENDPOINTS.tourPackagesList(page));
    return data.data;

}

// ✅ Get single tour by ID (published)
export async function getPublicTourPackageById(id: number): Promise<TourPackage> {
    try {
        const { data } = await axiosInstance.get(
            ENDPOINTS.tourPackageById(id.toString())
        );

        console.log("📡 API Response for tour package ID", id, ":", data);

        // Return the nested tour package object
        return data.data;
    } catch (error) {
        console.error("❌ Error fetching tour package by ID:", error);
        throw error;
    }
}



export async function getPublicDestinationsList(page: number = 1): Promise<DestinationListResponse> {
    const { data } = await axiosInstance.get(ENDPOINTS.destinationsList(page));
    return data.data;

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


// --- Things to do ---

export async function getPublicThingsToDoList(page: number = 1): Promise<ThingsToDoListResponse> {
    const { data } = await axiosInstance.get(ENDPOINTS.thingsToDoList(page));
    return data.data;

}

export async function getPublicThingToDoById(id: number): Promise<ThingToDo> {
    try {
        const { data } = await axiosInstance.get(
            ENDPOINTS.thingToDoById(id.toString())
        );

        console.log("📡 API Response for thing to do ID", id, ":", data);

        // Return the nested thing to do object
        return data.data;
    } catch (error) {
        console.error("❌ Error fetching thing to do by ID:", error);
        throw error;
    }
}


export async function getPublicThingsToDo(): Promise<ThingToDo[]> {
    const { data } = await axiosInstance.get<ThingToDo[]>(ENDPOINTS.thingsToDo);
    return data;
}





// --- Blogs ---

export async function getPublicBlogsList(page: number = 1): Promise<BlogListResponse> {
    const { data } = await axiosInstance.get(ENDPOINTS.blogList(page));
    return data.data;

}


export async function getPublicBlogsById(id: number): Promise<BlogPost> {
    try {
        const { data } = await axiosInstance.get(
            ENDPOINTS.blogById(id.toString())
        );

        console.log("📡 API Response for blog ID", id, ":", data);

        // Return the nested blog object
        return data.data;
    } catch (error) {
        console.error("❌ Error fetching blog by ID:", error);
        throw error;
    }
}

export async function getPublicBlogs(): Promise<BlogPost[]> {
    const { data } = await axiosInstance.get<BlogPost[]>(ENDPOINTS.blogs);
    return data;
}



export async function sendContactMessage(
    payload: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
): Promise<ContactMessageResponse> {
    try {
        console.log("📤 Sending contact message to:", ENDPOINTS.contactMessage);
        console.log("📤 Payload:", JSON.stringify(payload, null, 2));

        const { data } = await axiosInstance.post<ContactMessageResponse>(
            ENDPOINTS.contactMessage,
            payload
        );

        console.log("📧 Contact message sent successfully:", data);
        return data;
    } catch (error: any) {
        console.error("❌ Error sending contact message:", error);
        console.error("❌ Error response:", error?.response?.data);
        console.error("❌ Error status:", error?.response?.status);

        // Log validation field errors if present
        if (error?.response?.data?.error?.fields) {
            console.error("❌ Validation field errors:", JSON.stringify(error.response.data.error.fields, null, 2));
        }

        throw error;
    }
}



export async function createBooking(
    payload: Omit<CreateBooking, 'id' | 'createdAt'>
): Promise<CreateBookingResponse> {
    try {
        console.log("📤 Creating booking to:", ENDPOINTS.createBooking);
        console.log("📤 Payload:", JSON.stringify(payload, null, 2));

        const { data } = await axiosInstance.post<CreateBookingResponse>(
            ENDPOINTS.createBooking,
            payload
        );

        console.log("📧 Booking created successfully:", data);
        return data;
    } catch (error: any) {
        console.error("❌ Error creating booking:", error);
        console.error("❌ Error response:", error?.response?.data);
        console.error("❌ Error status:", error?.response?.status);

        // Log validation field errors if present
        if (error?.response?.data?.error?.fields) {
            console.error("❌ Validation field errors:", JSON.stringify(error.response.data.error.fields, null, 2));
        }

        throw error;
    }
}