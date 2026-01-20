export interface Destination {
  id: string;
  name: string;
  subtitle?: string;
  image: string;
  tours?: number;
}

export const destinations: Destination[] = [
  {
    id: "spain",
    name: "Spain",
    image: "/src/assets/images/destination-spain.jpg",
  },
  {
    id: "thailand",
    name: "Thailand",
    subtitle: "Wildlife",
    image: "/src/assets/images/destination-thailand.jpg",
    tours: 6,
  },
  {
    id: "africa",
    name: "Africa",
    image: "/src/assets/images/destination-africa.jpg",
  },
  {
    id: "italy",
    name: "Italy",
    image: "/src/assets/images/destination-italy.jpg",
  },
  {
    id: "adventure",
    name: "Adventure",
    image: "/src/assets/images/destination-adventure.jpg",
  },
];
