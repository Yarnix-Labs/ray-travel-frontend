export interface DayItinerary {
  day: number;
  title: string;
  location: string;
  description?: string;
  accommodation?: string;
  activities?: {
    title: string;
    items: string[];
  }[];
  destinationSlugs?: string[];
  activitySlugs?: string[];
}

export interface TourPackage {
  id: string;
  slug: string;
  name: string;
  duration: string;
  type: string;
  heroImage: string;
  price: {
    amount: number;
    currency: string;
    discountedAmount?: number;
  };
  refNo: string;
  category: string;
  minPeople: number;
  published: boolean;
  packageDescription?: string;
  includes?: string[];
  excludes?: string[];
  itinerary: DayItinerary[];
  vision: {
    title: string;
    description: string;
    image: string;
  };
}

export const tourPackages: TourPackage[] = [];

export const getTourPackageBySlug = (slug: string): TourPackage | undefined => {
  return tourPackages.find(pkg => pkg.slug === slug);
};
