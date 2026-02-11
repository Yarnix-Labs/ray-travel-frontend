import axiosInstance from "@/api";
import { ApiService, BaseEntity } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { Destination } from "@/lib/data/destinations";

export interface AdminDestination extends Destination, BaseEntity {}

export interface KeyHighlightInput {
    title: string;
    description: string;
}

export interface DestinationCreatePayload {
    title: string;
    content: string;
    excerpt: string;
    coverImage: string;
    specificName?: string;
    bestTime?: string;
    tourCount?: number;
    explorerNote?: string;
    location?: string;
    images: string[];
    tags: string[];
    keyHighlights: KeyHighlightInput[];
}

class DestinationService extends ApiService<AdminDestination> {
    constructor() {
        super(ENDPOINTS.destinations);
    }

    async create(item: DestinationCreatePayload | Omit<AdminDestination, "id">): Promise<AdminDestination | { id: string }> {
        const payload = item as DestinationCreatePayload;
        // Use POST /destinations/create for the new API payload shape
        if (payload?.keyHighlights && payload?.images && payload?.tags && typeof payload.title === "string") {
            const { data } = await axiosInstance.post(ENDPOINTS.destinationsCreate, payload);
            const body = data as { data?: { id: string } };
            return body?.data ?? (data as AdminDestination);
        }
        return super.create(item as Omit<AdminDestination, "id">);
    }
}

export const destinationService = new DestinationService();
