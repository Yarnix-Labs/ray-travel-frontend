import axiosInstance from "@/api";
import { ENDPOINTS } from "@/api/endpoints";

export interface GalleryCreatePayload {
    title: string;
    description: string;
    imageUrl: string;
}

export interface GalleryCreateResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        id?: string;
        title?: string;
        description?: string;
        imageUrl?: string;
    } | null;
    timestamp: string;
    path: string;
}

export interface GalleryItem {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    isActive?: boolean;
}



export interface GalleryGetAllResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        items: GalleryItem[];
        meta?: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNextPage: boolean;
            hasPreviousPage: boolean;
        };
    };
    timestamp: string;
    path: string;
}

export const galleryService = {
    async create(payload: GalleryCreatePayload): Promise<GalleryCreateResponse> {
        const { data } = await axiosInstance.post<GalleryCreateResponse>(ENDPOINTS.galleryCreate, payload);
        return data;
    },



    async getAll(
        page: number = 1
    ): Promise<GalleryGetAllResponse> {

        const { data } =
            await axiosInstance.get(
                `${ENDPOINTS.galleryGetAll}?page=${page}`
            );

        return data;
    },
};


