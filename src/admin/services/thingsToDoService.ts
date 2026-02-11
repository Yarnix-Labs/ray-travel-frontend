import axiosInstance from "@/api";
import { ApiService, BaseEntity } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { ThingToDo } from "@/lib/data/thingsToDo";

export interface AdminThingToDo extends ThingToDo, BaseEntity {
    category: string;
    location: string;
    difficulty: "Easy" | "Moderate" | "Challenging" | string;
    published?: boolean;
}

export interface ThingsToDoCreatePayload {
    title: string;
    content: string;
    excerpt?: string;
    coverImage?: string;
    images?: string[];
    tags?: string[];
    location?: string;
}

class ThingsToDoService extends ApiService<AdminThingToDo> {
    constructor() {
        super(ENDPOINTS.thingsToDo);
    }

    async createThingToDo(payload: ThingsToDoCreatePayload): Promise<AdminThingToDo> {
        const { data } = await axiosInstance.post<{ data?: AdminThingToDo }>(ENDPOINTS.thingsToDoCreate, payload);
        return (data as { data?: AdminThingToDo })?.data ?? (data as AdminThingToDo);
    }
}

export const thingsToDoService = new ThingsToDoService();
