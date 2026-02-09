export interface ThingToDo {
  id: string;
  slug: string;
  category: string;
  title: string;
  name?: string; // For UI compatibility
  tagline?: string;
  overview?: string;
  location: string;
  duration: string;
  price: string;
  ratingCount: number;
  image: string;
  heroImage: string;
  description: string;
  difficulty: "Easy" | "Moderate" | "Challenging" | string;
  highlights: {
    title: string;
    image: string;
    description: string;
  }[];
  whatsIncluded: string[];
  vision: {
    title: string;
    description: string;
    image: string;
  };
}

export const thingsToDo: ThingToDo[] = [];

export const getThingToDoBySlug = (slug: string): ThingToDo | undefined => {
  return thingsToDo.find(thing => thing.slug === slug);
};
