export interface QuickFact {
  label: string;
  value: string;
}

export interface DetailedSection {
  title?: string;
  content: string[];
}

export interface Destination {
  id: number;
    title: string;              // API: title
    slug: string;
    excerpt: string;            // API: excerpt
    content: string;
    coverImage: string;         // API: coverImage
    images: string[];
    tags: string[];
    location: string;           // API: location
    status: "PUBLISHED" | "DRAFT";
    publishedAt: string;
    views: number;
    createdAt: string;
    updatedAt: string;
}

export const destinations: Destination[] = [];

export const getDestinationBySlug = (slug: string) => {
  return destinations.find(d => d.slug === slug);
};
