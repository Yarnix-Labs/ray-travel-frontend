export interface QuickFact {
  label: string;
  value: string;
}

export interface DetailedSection {
  title?: string;
  content: string[];
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
  aboutDetailed?: DetailedSection[];
  quickFacts?: QuickFact[];
  image: string;
  gallery?: string[];
  tours?: number;
  highlights: string[];
  bestTimeToVisit: string;
  location?: {
    lat: number;
    lng: number;
  };
}

export const destinations: Destination[] = [];

export const getDestinationBySlug = (slug: string) => {
  return destinations.find(d => d.slug === slug);
};
