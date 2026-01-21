
import { MockService, BaseEntity } from "./api";
import { tourPackages, TourPackage } from "@/lib/data/tourPackages";

// Extend the type to include BaseEntity requirements if needed, 
// strictly speaking TourPackage has 'id' so it works.
export interface AdminTourPackage extends TourPackage, BaseEntity { }

class TourService extends MockService<AdminTourPackage> {
    constructor() {
        super("ray_admin_tours", tourPackages as AdminTourPackage[]);
    }
}

export const tourService = new TourService();
