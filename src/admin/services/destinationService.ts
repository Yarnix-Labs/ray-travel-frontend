
import { MockService, BaseEntity } from "./api";
import { destinations, Destination } from "@/lib/data/destinations";

export interface AdminDestination extends Destination, BaseEntity { }

class DestinationService extends MockService<AdminDestination> {
    constructor() {
        super("ray_admin_destinations", destinations as AdminDestination[]);
    }
}

export const destinationService = new DestinationService();
