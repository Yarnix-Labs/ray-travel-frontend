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

export const destinations: Destination[] = [
  {
    id: "sigiriya",
    slug: "sigiriya",
    name: "Sigiriya",
    subtitle: "The Lion Rock",
    description: "Sigiriya or Sinhagiri is an ancient rock fortress located in the northern Matale District near the town of Dambulla in the Central Province, Sri Lanka. It is a site of historical and archaeological significance that is dominated by a massive column of rock around 180 metres (590 ft) high.",
    aboutDetailed: [
      {
        title: "A Marvel of Ancient Engineering",
        content: [
          "Sigiriya is one of the most valuable historical monuments of Sri Lanka. Referred by locals as the Eighth Wonder of the World, this ancient palace and fortress complex has significant archaeological importance and attracts thousands of tourists every year. It is probably the most visited tourist destination of Sri Lanka.",
          "The fortress was built by King Kashyapa (477 – 495 AD) who chose the location for its strategic advantage. He constructed a magnificent palace on the top of the rock and decorated its sides with colorful frescoes."
        ]
      },
      {
        title: "The Lion's Ascent",
        content: [
          "On a small plateau about halfway up the side of this rock, he built a gateway in the form of an enormous lion. The name of this place is derived from this structure — Sīhāgiri, the Lion Rock (a term similar to Siṃhapura, the Sanskrit name of Singapore).",
          "The ascent to the summit is a journey through history, passing the celebrated frescoes of the 'cloud damsels' and the mirror wall, once polished so finely that the king could see his reflection in it."
        ]
      }
    ],
    quickFacts: [
      { label: "Location", value: "Central Province" },
      { label: "Climate", value: "Tropical (22°C - 32°C)" },
      { label: "Best Time", value: "Jan - April" },
      { label: "Altitude", value: "349m above sea level" }
    ],
    image: "https://images.unsplash.com/photo-1588596389081-545c7ba99161?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800",
      "https://images.unsplash.com/photo-1620619767323-b95a89183081?q=80&w=800"
    ],
    tours: 12,
    highlights: ["Lion's Paw Entrance", "Mirror Wall", "Ancient Frescoes", "Water Gardens", "Cobra Hood Cave", "Pidurangala Rock Views"],
    bestTimeToVisit: "January to April"
  },
  {
    id: "ella",
    slug: "ella",
    name: "Ella",
    subtitle: "Hill Country Paradise",
    description: "Ella is a charming mountain village nestled in the heart of Sri Lanka's hill country. Famous for its breathtaking views, lush tea plantations, and cool climate, it's a sanctuary for hikers and nature lovers alike. From the iconic Nine Arch Bridge to the misty peaks of Ella Rock, every corner of this town offers a new adventure.",
    aboutDetailed: [
      {
        title: "Discover the Magic of Ella",
        content: [
          "Ella is everyone's favorite hill country village due to its spectacular views and relaxed atmosphere. It's the perfect base for trekking and exploring the surrounding tea plantations and waterfalls.",
          "The town itself is a vibrant hub of cozy cafes and boutique stays, offering a perfect blend of local culture and modern comfort. The air is crisp and filled with the scent of fresh tea leaves, creating an atmosphere of pure tranquility.",
          "The legendary train journey from Kandy to Ella is often cited as the most beautiful train ride in the world. As the blue train winds through lush green tea carpets and enters mist-covered tunnels, you'll witness the unparalleled beauty of the island's interior.",
          "For those seeking a bit of adventure, Ella offers some of the best hiking trails in Sri Lanka. Little Adam's Peak is a rewarding hike that offers a 360-degree view of the surrounding mountains, while the more challenging Ella Rock trek leads you through eucalyptus forests to a dramatic cliff edge.",
          "The world-famous Nine Arch Bridge, also known as the 'Bridge in the Sky', is a masterpiece of colonial-era engineering. Built entirely of brick, stone, and cement without a single piece of steel, it stands tall amidst a backdrop of dense jungle and tea bushes.",
          "Nature lovers shouldn't miss Ravana Falls, one of the widest waterfalls in the country, steeped in local legend and perfect for a refreshing stop on a warm afternoon."
        ]
      }
    ],
    quickFacts: [
      { label: "Elevation", value: "1,041 meters" },
      { label: "Landscape", value: "Mist-covered peaks" },
      { label: "Best Time", value: "Jan - March" },
      { label: "Vibe", value: "Adventure & Serenity" }
    ],
    image: "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1590418606746-018840fb9cd0?q=80&w=800",
      "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?q=80&w=800",
      "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?q=80&w=800"
    ],
    tours: 8,
    highlights: ["Nine Arch Bridge", "Little Adam's Peak", "Ella Rock", "Ravana Falls", "Tea Factory Visits", "Zip Lining Adventures"],
    bestTimeToVisit: "January to March"
  },
  {
    id: "galle",
    slug: "galle",
    name: "Galle",
    subtitle: "The Colonial Fort City",
    description: "Galle is a major city in Sri Lanka, situated on the southwestern tip, 119 km from Colombo. Galle is the administrative capital of Southern Province, Sri Lanka and is the district capital of Galle District. Galle was known as Gimhathitha before the arrival of the Portuguese in the 16th century, when it was the main port on the island.",
    aboutDetailed: [
      {
        title: "A Timeless Colonial Legacy",
        content: [
          "The UNESCO World Heritage Site of Galle Fort is a living historical monument. Originally built by the Portuguese in 1588 and then extensively fortified by the Dutch during the 17th century from 1649 onwards.",
          "Walking through the narrow cobblestone streets, you'll find boutique shops, art galleries, and cafes housed in beautifully restored colonial buildings, all while the ocean breeze blows in from the surrounding ramparts."
        ]
      }
    ],
    quickFacts: [
      { label: "Heritage", value: "UNESCO World Site" },
      { label: "Architecture", value: "Dutch Colonial" },
      { label: "Best Time", value: "Dec - April" },
      { label: "Famous for", value: "The Galle Fort" }
    ],
    image: "https://images.unsplash.com/photo-1625736341271-92572111a91e?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1586902197503-e71026292412?q=80&w=800",
      "https://images.unsplash.com/photo-1589181165651-7893113545df?q=80&w=800"
    ],
    tours: 10,
    highlights: ["Galle Fort", "Lighthouse", "Dutch Reformed Church", "Maritime Museum", "Flag Rock Bastion", "Unawatuna Beach Proximity"],
    bestTimeToVisit: "December to April"
  },
  {
    id: "kandy",
    slug: "kandy",
    name: "Kandy",
    subtitle: "Cultural Capital",
    description: "Kandy is a major city in Sri Lanka located in the Central Province. It was the last capital of the ancient kings' era of Sri Lanka. The city lies in the midst of hills in the Kandy Plateau, which crosses an area of tropical plantations, mainly tea.",
    aboutDetailed: [
      {
        title: "The Soul of Sri Lankan Heritage",
        content: [
          "Kandy is the spiritual heart of Sri Lanka, home to the Temple of the Sacred Tooth Relic (Sri Dalada Maligawa), one of the most sacred places of worship in the Buddhist world.",
          "The city is famous for the Kandy Esala Perahera, an annual festival where dozens of majestic elephants and thousands of dancers take to the streets in a grand procession."
        ]
      }
    ],
    quickFacts: [
      { label: "Significance", value: "Spiritual Heart" },
      { label: "Elevation", value: "500 meters" },
      { label: "Best Time", value: "Jan - March" },
      { label: "Climate", value: "Mild & Humid" }
    ],
    image: "https://images.unsplash.com/photo-1584042846944-77bf949d9703?q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1627447492981-01f143715fbc?q=80&w=800",
      "https://images.unsplash.com/photo-1596797038530-2c34d370e7e8?q=80&w=800"
    ],
    tours: 15,
    highlights: ["Temple of the Sacred Tooth Relic", "Kandy Lake", "Royal Botanical Gardens", "Bahirawakanda Temple", "Hanthana Mountain Range", "Udawattakele Sanctuary"],
    bestTimeToVisit: "January to March"
  }
];

export const getDestinationBySlug = (slug: string) => {
  return destinations.find(d => d.slug === slug);
};
