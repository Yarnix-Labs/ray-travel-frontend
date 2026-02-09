import { ApiService, BaseEntity } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { Destination } from "@/lib/data/destinations";

export interface AdminDestination extends Destination, BaseEntity {}

class DestinationService extends ApiService<AdminDestination> {
    constructor() {
        super(ENDPOINTS.destinations);
    }
}

export const destinationService = new DestinationService();
