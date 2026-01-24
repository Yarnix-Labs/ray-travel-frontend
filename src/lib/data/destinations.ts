export interface Destination {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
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

export const destinations: Destination[] = [
  {
    id: "sigiriya",
    slug: "sigiriya",
    name: "Sigiriya",
    subtitle: "The Lion Rock",
    description: "Sigiriya or Sinhagiri is an ancient rock fortress located in the northern Matale District near the town of Dambulla in the Central Province, Sri Lanka. It is a site of historical and archaeological significance that is dominated by a massive column of rock around 180 metres (590 ft) high.",
    image: "https://images.unsplash.com/photo-1588596389081-545c7ba99161?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800",
      "https://images.unsplash.com/photo-1620619767323-b95a89183081?q=80&w=800"
    ],
    tours: 12,
    highlights: ["Lion's Paw Entrance", "Mirror Wall", "Ancient Frescoes", "Water Gardens"],
    bestTimeToVisit: "January to April"
  },
  {
    id: "ella",
    slug: "ella",
    name: "Ella",
    subtitle: "Hill Country Paradise",
    description: "Ella is a small town in the Badulla District of Uva Province, Sri Lanka governed by an Urban Council. It is approximately 200 kilometres east of Colombo and is situated at an elevation of 1,041 metres above sea level. The area has a rich bio-diversity, dense with numerous varieties of flora and fauna.",
    image: "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1590418606746-018840fb9cd0?q=80&w=800",
      "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?q=80&w=800"
    ],
    tours: 8,
    highlights: ["Nine Arch Bridge", "Little Adam's Peak", "Ella Rock", "Ravana Falls"],
    bestTimeToVisit: "January to March"
  },
  {
    id: "galle",
    slug: "galle",
    name: "Galle",
    subtitle: "The Colonial Fort City",
    description: "Galle is a major city in Sri Lanka, situated on the southwestern tip, 119 km from Colombo. Galle is the administrative capital of Southern Province, Sri Lanka and is the district capital of Galle District. Galle was known as Gimhathitha before the arrival of the Portuguese in the 16th century, when it was the main port on the island.",
    image: "https://images.unsplash.com/photo-1625736341271-92572111a91e?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1586902197503-e71026292412?q=80&w=800",
      "https://images.unsplash.com/photo-1589181165651-7893113545df?q=80&w=800"
    ],
    tours: 10,
    highlights: ["Galle Fort", "Lighthouse", "Dutch Reformed Church", "Maritime Museum"],
    bestTimeToVisit: "December to April"
  },
  {
    id: "kandy",
    slug: "kandy",
    name: "Kandy",
    subtitle: "Cultural Capital",
    description: "Kandy is a major city in Sri Lanka located in the Central Province. It was the last capital of the ancient kings' era of Sri Lanka. The city lies in the midst of hills in the Kandy Plateau, which crosses an area of tropical plantations, mainly tea.",
    image: "https://images.unsplash.com/photo-1584042846944-77bf949d9703?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1627447492981-01f143715fbc?q=80&w=800",
      "https://images.unsplash.com/photo-1596797038530-2c34d370e7e8?q=80&w=800"
    ],
    tours: 15,
    highlights: ["Temple of the Sacred Tooth Relic", "Kandy Lake", "Royal Botanical Gardens", "Bahirawakanda Temple"],
    bestTimeToVisit: "January to March"
  }
];

export const getDestinationBySlug = (slug: string) => {
  return destinations.find(d => d.slug === slug);
};
