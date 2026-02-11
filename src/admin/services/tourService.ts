import axiosInstance from "@/api";
import { ENDPOINTS } from "@/api/endpoints";
import type { TourPackage } from "@/lib/data/tourPackages";
import { BaseEntity } from "./api";

export interface AdminTourPackage extends TourPackage, BaseEntity {}

export interface CreateTourPackageDayPayload {
    dayNumber: number;
    location?: string;
    topic: string;
    subTopic?: string;
    image?: string;
    description: string;
    mealPlan?: string;
    accommodation?: boolean;
    hotelName?: string;
    hotelLocation?: string;
    roomType?: string;
    status?: string;
    destinationIds?: number[];
    thingToDoIds?: number[];
}

export interface CreateTourPackagePayload {
    name: string;
    heroImage: string;
    shortDescription?: string;
    description: string;
    price: number;
    packageType: string;
    minPeople: number;
    duration: number;
    extraDetails?: string;
    includes?: string[];
    excludes?: string[];
    tags?: string[];
    days: CreateTourPackageDayPayload[];
}

interface ApiTourDay {
    dayNumber?: number;
    location?: string;
    topic?: string;
    subTopic?: string;
    image?: string;
    description?: string;
    mealPlan?: string;
    accommodation?: boolean;
    hotelName?: string;
    hotelLocation?: string;
    roomType?: string;
    destinationIds?: number[];
    thingToDoIds?: number[];
}

interface ApiTourPackage {
    id: string;
    name: string;
    heroImage: string;
    shortDescription?: string;
    description?: string;
    price?: number;
    packageType?: string;
    minPeople?: number;
    duration?: number;
    extraDetails?: string;
    includes?: string[];
    excludes?: string[];
    tags?: string[];
    days?: ApiTourDay[];
    slug?: string;
    published?: boolean;
}

const toStringArray = (value?: string[] | string) => {
    if (Array.isArray(value)) {
        return value.filter(Boolean);
    }
    if (!value) {
        return [];
    }
    const stripped = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    return stripped
        .split(/[\n,•]+/)
        .map((item) => item.trim())
        .filter(Boolean);
};

const parseDuration = (value?: string | number) => {
    if (typeof value === "number") {
        return value;
    }
    if (!value) {
        return undefined;
    }
    const match = String(value).match(/\d+/);
    return match ? Number(match[0]) : undefined;
};

const normalizeTour = (item: ApiTourPackage): AdminTourPackage => {
    const itinerary = (item.days ?? []).map((day, index) => ({
        day: day.dayNumber ?? index + 1,
        title: day.topic || day.subTopic || `Day ${index + 1}`,
        location: day.location || "",
        description: day.description || "",
        accommodation: day.accommodation ? day.hotelName || "Included" : undefined,
    }));

    return {
        id: item.id,
        slug: item.slug || item.id,
        name: item.name,
        duration: item.duration ? String(item.duration) : "",
        type: item.packageType || "",
        heroImage: item.heroImage,
        price: {
            amount: item.price ?? 0,
            currency: "USD",
        },
        refNo: item.slug || item.id,
        category: item.packageType || "",
        minPeople: item.minPeople ?? 1,
        published: item.published ?? false,
        packageDescription: item.description || item.shortDescription || "",
        includes: item.includes || [],
        excludes: item.excludes || [],
        itinerary,
        vision: {
            title: "",
            description: "",
            image: "",
        },
    };
};

const buildPayload = (data: Partial<AdminTourPackage>): CreateTourPackagePayload => ({
    name: data.name || "",
    heroImage: data.heroImage || "",
    shortDescription: data.packageDescription || data.name,
    description: data.packageDescription || "",
    price: typeof data.price === "number" ? data.price : data.price?.amount || 0,
    packageType: data.type || data.category || "",
    minPeople: data.minPeople || 1,
    duration: parseDuration(data.duration) || 1,
    extraDetails: "",
    includes: toStringArray(data.includes),
    excludes: toStringArray(data.excludes),
    tags: [],
    days: (data.itinerary || []).map((day, index) => ({
        dayNumber: day.day || index + 1,
        location: day.location || "",
        topic: day.title || "",
        subTopic: "",
        image: data.heroImage || undefined,
        description: day.description || "",
        mealPlan: "",
        accommodation: !!day.accommodation,
        hotelName: typeof day.accommodation === "string" ? day.accommodation : "",
        hotelLocation: "",
        roomType: "",
        destinationIds: [],
        thingToDoIds: [],
    })),
});

export const tourService = {
    async getAll(): Promise<AdminTourPackage[]> {
        const { data } = await axiosInstance.get<ApiTourPackage[]>(ENDPOINTS.tours);
        return data.map(normalizeTour);
    },
    async getById(id: string): Promise<AdminTourPackage | undefined> {
        const { data } = await axiosInstance.get<ApiTourPackage>(`${ENDPOINTS.tours}/${id}`);
        return normalizeTour(data);
    },
    async create(payload: CreateTourPackagePayload | Omit<AdminTourPackage, "id">): Promise<AdminTourPackage> {
        // If payload is already CreateTourPackagePayload, use it directly; otherwise build it
        const apiPayload = 'days' in payload && Array.isArray(payload.days) && payload.days.length > 0 && 'topic' in payload.days[0]
            ? payload as CreateTourPackagePayload
            : buildPayload(payload as Partial<AdminTourPackage>);
        const { data } = await axiosInstance.post<ApiTourPackage>(ENDPOINTS.tours, apiPayload);
        return normalizeTour(data);
    },
    async update(id: string, updates: Partial<AdminTourPackage>): Promise<AdminTourPackage> {
        const { data } = await axiosInstance.patch<ApiTourPackage>(
            `${ENDPOINTS.tours}/${id}`,
            buildPayload(updates)
        );
        return normalizeTour(data);
    },
    async delete(id: string): Promise<void> {
        await axiosInstance.delete(`${ENDPOINTS.tours}/${id}`);
    },
};
