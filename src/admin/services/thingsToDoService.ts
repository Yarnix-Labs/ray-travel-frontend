
import { MockService, BaseEntity } from "./api";
import { thingsToDo, ThingToDo } from "@/lib/data/thingsToDo";

export interface AdminThingToDo extends ThingToDo, BaseEntity {
    category: string;
    location: string;
    difficulty: "Easy" | "Moderate" | "Challenging" | string;
    published?: boolean;
}

class ThingsToDoService extends MockService<AdminThingToDo> {
    constructor() {
        super("ray_admin_things_to_do", thingsToDo as AdminThingToDo[]);
    }
}

export const thingsToDoService = new ThingsToDoService();
