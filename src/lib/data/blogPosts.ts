import newsVilla from "@/assets/images/news-villa.jpg";
import newsSailing from "@/assets/images/news-sailing.jpg";
import newsWaterfall from "@/assets/images/news-waterfall.jpg";
import teaEstate from "@/assets/images/tour-packages/tea-estate.jpg";
import sigiriyaRock from "@/assets/images/tour-packages/sigiriya-rock.jpg";
import elephantRide from "@/assets/images/tour-packages/elephant-ride.jpg";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "perfect-mediterranean-villa-experience",
    title: "The Perfect Mediterranean Villa Experience",
    excerpt: "Discover the hidden gems of Mediterranean coastal living and experience luxury like never before.",
    content: [
      "The Mediterranean coast offers some of the most breathtaking villa experiences in the world. From the sun-kissed shores of the Amalfi Coast to the tranquil bays of Croatia, each destination promises a unique blend of luxury, culture, and natural beauty.",
      "Imagine waking up to the sound of gentle waves, stepping onto your private terrace to witness a golden sunrise over crystal-clear waters. Mediterranean villas offer this dream experience, combining traditional architecture with modern amenities.",
      "The culinary journey is equally remarkable. Fresh seafood caught daily, locally pressed olive oils, and wines from nearby vineyards create an unforgettable gastronomic adventure. Many villas come with private chefs who craft authentic regional dishes.",
      "Beyond the villa walls, ancient ruins, charming villages, and hidden beaches await exploration. Whether you prefer leisurely yacht trips, hiking through olive groves, or simply lounging by an infinity pool, the Mediterranean delivers."
    ],
    image: newsVilla,
    date: "January 15, 2026",
    author: "Sarah Mitchell",
    category: "Luxury Travel",
    readTime: "5 min read"
  },
  {
    id: "2",
    slug: "sailing-adventures-around-the-world",
    title: "Sailing Adventures Around the World",
    excerpt: "Experience the freedom of the open sea with our exclusive sailing destinations and expert tips.",
    content: [
      "There's something magical about setting sail and leaving the mainland behind. The world looks different from the deck of a yacht – more peaceful, more beautiful, and infinitely more adventurous.",
      "From the Greek Islands to the Caribbean, sailing offers a unique perspective on travel. You become part of nature's rhythm, guided by wind and waves, discovering hidden coves and secluded beaches inaccessible by land.",
      "Modern sailing combines the romance of traditional seafaring with contemporary comfort. Today's yachts feature spacious cabins, gourmet kitchens, and all the amenities needed for an unforgettable voyage.",
      "Whether you're an experienced sailor or a complete novice, there's a sailing adventure waiting for you. Many operators offer skippered charters where experienced captains handle navigation while you simply enjoy the journey.",
      "The best sailing destinations change with the seasons. Summer brings perfect conditions to the Mediterranean, while winter opens up tropical paradises in Thailand and the South Pacific."
    ],
    image: newsSailing,
    date: "January 12, 2026",
    author: "James Cooper",
    category: "Adventure",
    readTime: "6 min read"
  },
  {
    id: "3",
    slug: "chasing-waterfalls-nature-lovers-guide",
    title: "Chasing Waterfalls: A Nature Lover's Guide",
    excerpt: "Explore the most breathtaking waterfalls around the globe and plan your next adventure.",
    content: [
      "Waterfalls have captivated human imagination for millennia. These natural wonders combine the raw power of nature with ethereal beauty, creating experiences that stay with travelers forever.",
      "From the thundering majesty of Iguazu Falls to the serene cascades of Plitvice Lakes, each waterfall tells a unique geological story. Some plunge dramatically from towering cliffs, while others flow gently over moss-covered rocks.",
      "The best waterfall experiences often require some effort to reach. Hiking through lush rainforests or climbing rugged mountain trails adds to the adventure and makes the final reveal even more rewarding.",
      "Photography enthusiasts particularly love waterfall destinations. The interplay of light, water, and surrounding vegetation creates endless opportunities for stunning images, especially during golden hour.",
      "Many waterfall destinations also offer opportunities for swimming, rappelling, or simply meditating by the water's edge. The negative ions released by falling water are believed to boost mood and energy."
    ],
    image: newsWaterfall,
    date: "January 10, 2026",
    author: "Emma Wilson",
    category: "Nature",
    readTime: "5 min read"
  },
  {
    id: "4",
    slug: "tea-trails-of-sri-lanka",
    title: "Tea Trails of Sri Lanka: A Journey Through Hill Country",
    excerpt: "Discover the enchanting tea estates of Sri Lanka's central highlands and their colonial heritage.",
    content: [
      "Sri Lanka's hill country is a world apart from its tropical beaches. Here, at elevations above 1,500 meters, vast tea plantations carpet the rolling hills in every shade of green imaginable.",
      "The tea industry has shaped this region for over 150 years. Colonial-era bungalows dot the landscape, now transformed into boutique hotels offering a glimpse into a bygone era of elegance.",
      "Visiting a working tea factory is a must. Watch as skilled workers pluck the tender top leaves, then follow the transformation process from wilting to rolling, oxidation, and finally drying.",
      "The scenic train journey from Kandy to Ella is consistently rated among the world's most beautiful rail trips. The track winds through tunnels, over bridges, and past countless waterfalls.",
      "Beyond tea, the hill country offers excellent hiking, from leisurely walks through tea estates to challenging climbs up Adam's Peak, a sacred mountain attracting pilgrims for centuries."
    ],
    image: teaEstate,
    date: "January 8, 2026",
    author: "Priya Fernando",
    category: "Culture",
    readTime: "7 min read"
  },
  {
    id: "5",
    slug: "ancient-kingdoms-sigiriya-and-beyond",
    title: "Ancient Kingdoms: Sigiriya and Beyond",
    excerpt: "Uncover the mysteries of Sri Lanka's ancient civilizations and their remarkable architectural achievements.",
    content: [
      "Rising 200 meters above the surrounding plains, Sigiriya Rock Fortress stands as testament to the ambition and artistry of ancient Sri Lankan kings. This UNESCO World Heritage site continues to astound visitors with its ingenious engineering.",
      "The fortress was built by King Kashyapa in the 5th century AD. Its sophisticated water gardens, mirror walls adorned with ancient frescoes, and the famous Lion Gate represent the pinnacle of ancient urban planning.",
      "Beyond Sigiriya, the Cultural Triangle encompasses other remarkable sites. The sacred city of Anuradhapura, with its ancient stupas and bodhi tree, offers insight into 2,300 years of Buddhist tradition.",
      "Polonnaruwa, the medieval capital, features remarkably preserved stone sculptures, including the serene Gal Vihara Buddha statues carved from a single granite boulder.",
      "The Dambulla Cave Temple, with its 153 Buddha statues and intricate ceiling paintings, has been a sacred pilgrimage site for over 22 centuries."
    ],
    image: sigiriyaRock,
    date: "January 5, 2026",
    author: "Michael Chen",
    category: "History",
    readTime: "6 min read"
  },
  {
    id: "6",
    slug: "wildlife-encounters-ethical-elephant-experiences",
    title: "Wildlife Encounters: Ethical Elephant Experiences",
    excerpt: "Learn how to enjoy meaningful elephant encounters while supporting conservation and animal welfare.",
    content: [
      "Elephants are among the most intelligent and emotionally complex creatures on Earth. Encountering these gentle giants in their natural habitat creates memories that last a lifetime.",
      "Sri Lanka is home to one of Asia's largest elephant populations. The island's national parks, particularly Minneriya and Udawalawe, offer exceptional opportunities for ethical wildlife viewing.",
      "The annual elephant gathering at Minneriya is one of Asia's great wildlife spectacles. During the dry season, hundreds of elephants congregate around the reservoir, creating scenes of extraordinary natural drama.",
      "Ethical elephant tourism focuses on observation rather than interaction. The best experiences maintain respectful distances and support conservation efforts rather than exploitation.",
      "Beyond elephants, Sri Lanka's parks host leopards, sloth bears, crocodiles, and over 400 bird species. A wildlife safari reveals the island's incredible biodiversity."
    ],
    image: elephantRide,
    date: "January 3, 2026",
    author: "David Atkins",
    category: "Wildlife",
    readTime: "5 min read"
  }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};
