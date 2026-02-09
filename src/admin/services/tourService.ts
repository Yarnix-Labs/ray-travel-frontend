import { ApiService, BaseEntity } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { TourPackage } from "@/lib/data/tourPackages";

export interface AdminTourPackage extends TourPackage, BaseEntity {}

class TourService extends ApiService<AdminTourPackage> {
    constructor() {
        super(ENDPOINTS.tours);
    }
}

export const tourService = new TourService();
