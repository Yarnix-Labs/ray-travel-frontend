import { ApiService, BaseEntity } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { ThingToDo } from "@/lib/data/thingsToDo";

export interface AdminThingToDo extends ThingToDo, BaseEntity {
    category: string;
    location: string;
    difficulty: "Easy" | "Moderate" | "Challenging" | string;
    published?: boolean;
}

class ThingsToDoService extends ApiService<AdminThingToDo> {
    constructor() {
        super(ENDPOINTS.thingsToDo);
    }
}

export const thingsToDoService = new ThingsToDoService();
