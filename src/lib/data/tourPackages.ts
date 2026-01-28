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
  heroImage: string;
  price: number;
  discountedPrice?: number;
  refNo: string;
  category: string;
  minPeople: number;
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

export const tourPackages: TourPackage[] = [
  {
    id: "1",
    slug: "best-of-sri-lanka",
    name: "Best of Sri Lanka",
    duration: "6 Nights / 7 Days",
    type: "Adventure",
    published: true,
    price: {
      amount: 930,
      discountedAmount: 780,
      currency: "USD"
    },
    heroImage: "/tour-packages/best-of-srilanka-hero.jpg",
    price: 930.00,
    discountedPrice: 780.00,
    refNo: "TOUR-3033",
    category: "Culture Adventure",
    minPeople: 2,
    packageDescription: `Embark on an unforgettable journey through Sri Lanka’s most captivating destinations. Begin your adventure with the Colombo City Tour, where the island’s modern charm blends beautifully with its colonial heritage. Stroll through lively streets, colorful markets, and coastal promenades that showcase the country’s vibrant spirit.

Continue to the Spice Garden, where the air is filled with the rich aroma of cinnamon, cardamom, and pepper. Learn about Sri Lanka’s ancient spice trade and the traditional uses of these natural treasures.

The journey then leads to the hill capital, Kandy, a city of culture, history, and natural beauty. During the Kandy City Tour, visit the Temple of the Tooth Relic, one of Buddhism’s most sacred sites, and experience the spiritual essence of this royal city.

A visit to a Tea Factory offers insight into the art of producing world-renowned Ceylon tea. Walk through green hills blanketed with tea bushes and enjoy a fresh cup straight from the source.

At the Pinnawala Elephant Orphanage, witness the gentle giants as they bathe and play by the river — a heartwarming experience that highlights Sri Lanka’s care for wildlife.

The adventure continues to the magnificent Sigiriya Lion Rock, a UNESCO World Heritage site. Climb the ancient fortress to uncover its royal history, ancient frescoes, and breathtaking panoramic views.

Enjoy a scenic Train Ride through lush tea estates, misty mountains, and picturesque villages — one of the most beautiful rail journeys in the world. Upon reaching Nuwara Eliya, unwind with a Gregory Lake Walk, surrounded by cool breezes and mountain scenery.

Head down south for a tranquil Madu River Boat Ride, where you’ll drift through mangrove forests, small islands, and peaceful waterways full of natural beauty. Visit the Turtle Hatchery to learn about sea turtle conservation and witness the release of tiny hatchlings into the ocean.

From cultural landmarks to natural wonders, this journey across Sri Lanka is filled with moments of discovery, peace, and beauty — an experience that will stay with you forever.`,
    includes: [
      "Meet & assistance at the Airport.",
      "Map of Sri Lanka",
      "Free upgrades on availability",
      "Accommodation on HB Basis",
      "Transfers on a private basis in an A/C vehicle – Car",
      "English Speaking Chauffer Driver",
      "One bottle of Mineral Water per person per day (For round tour clients only).",
      "Sightseeing visits and Entrance Fees"
    ],
    excludes: [
      "Airfare and visa charges.",
      "Lunches.",
      "Any compulsory room supplements during the tour.",
      "Video and Camera permits at sights.",
      "Meals outside of the stated meal plan.",
      "Use of vehicles other than the specified itinerary.",
      "Expenses of a personal nature.",
      "Any other services not specified above."
    ],
    itinerary: [
      {
        day: 1,
        title: "COLOMBO AIRPORT – NEGOMBO",
        location: "Negombo",
        accommodation: "Tropical Life - Dambulla",
        description: "Experience seamless travel with our dedicated pickup service from Colombo Airport (CMB) to Hotel Negombo. Your journey begins with a warm welcome at the airport, where our professional driver will ensure a comfortable transfer to the hotel. Upon arrival at Hotel Negombo, indulge in a leisurely stay, surrounded by the tranquil ambiance and excellent amenities, setting the stage for a memorable and relaxing experience.",
      },
      {
        day: 2,
        title: "DAMBULLA – HOTEL AT SIGIRIYA",
        location: "Sigiriya",
        accommodation: "Tropical Life - Dambulla",
        description: "Embark on a cultural journey with a visit to the renowned Dambulla Cave Temple, adorned with captivating paintings and statues. Delve into nearby cultural gems, unraveling the historical tapestry of Sri Lanka. After a morning of exploration, head to Sigiriya for a midday check-in at your hotel. Enjoy a leisurely afternoon, reflecting on the day's cultural wonders. This day seamlessly blends historical immersion at Dambulla with the tranquility of a retreat in Sigiriya.",
        destinationSlugs: ["sigiriya"],
      },
      {
        day: 3,
        title: "SIGIRIYA – KANDY",
        location: "Kandy",
        accommodation: "Earl's Regent - Kandy",
        description: "Begin your day with an invigorating hike to the summit of the iconic Sigiriya Lion Rock, uncovering ancient ruins and breathtaking panoramic views. Afterwards, visit the heartwarming Pinnawala Elephant Orphanage to witness the care and rehabilitation of majestic giants. Continue your adventure with a unique elephant ride and an exploration of the aromatic Spice Garden. Conclude the day by checking in at your Kandy hotel and immersing yourself in the evening serenity of the Temple of the Sacred Tooth Relic.",
        destinationSlugs: ["sigiriya", "kandy"],
      },
      {
        day: 4,
        title: "NUWARAELIYA – ELLA",
        location: "Ella",
        accommodation: "Araliya Red - Nuwara Eliya",
        description: "Experience a spectacular sunrise over the misty mountains after an early morning check-out. Wander through the picturesque tea estates of Nuwara Eliya to learn about the traditional tea-making process. Visit the enchanting Ramboda Water Falls and the lush Botanical Garden, capturing the natural beauty of the hill country. Conclude your day exploring the grasslands and unique cloud forests of Horton Plains National Park, surrounded by diverse flora and fauna.",
        destinationSlugs: ["ella"],
        activitySlugs: ["tea-plantation-tour"],
      },
      {
        day: 5,
        title: "YALA – THISSAMAHARAMAYA",
        location: "Thissamaharamaya",
        accommodation: "Earl's Reef - Bentota",
        description: "Embark on a thrilling wildlife adventure at Yala National Park, encountering a diverse range of flora and fauna in their natural habitat. Enjoy an exciting jeep safari for a closer view of majestic elephants, elusive leopards, and numerous bird species. Catch the golden glow of a safari sunset before heading to your hotel in Thissamaharamaya. Relax and unwind after a day of exploration, reflecting on the incredible wildlife encounters of the day.",
      },
    ],
    vision: {
      title: "Our Vision",
      description: "Our vision is to be the gateway to an unforgettable journey for travelers exploring the beauty of Sri Lanka. We aspire to create seamless and enriching travel experiences by providing exceptional services that showcase the diverse landscapes, rich culture, and warm hospitality of this island paradise. With a commitment to excellence, we envision becoming the trusted companion, offering tailored solutions and insights that turn every traveler's visit into a cherished and immersive adventure.",
      image: "/tour-packages/traveler-boarding.jpg"
    }
  },
  {
    id: "2",
    slug: "cultural-triangle",
    name: "Cultural Triangle",
    duration: "3 Nights / 4 Days",
    type: "Culture",
    published: true,
    price: {
      amount: 600,
      currency: "USD"
    },
    heroImage: "/tour-packages/best-of-srilanka-hero.jpg",
    price: 650.00,
    refNo: "TOUR-3034",
    category: "Heritage",
    minPeople: 2,
    packageDescription: `Step back in time as you explore Sri Lanka's cultural heartland. This journey takes you through the "Cultural Triangle," home to ancient kingdoms, sacred temples, and architectural marvels that date back over two millennia.

Begin in Anuradhapura, the first capital of Sri Lanka, where you'll witness majestic stupas and the sacred Bodhi Tree. Continue to Polonnaruwa to marvel at the well-preserved ruins of a medieval empire.

The highlight of the tour is the ascent of Sigiriya Lion Rock, a breathtaking fortress built atop a massive monolith. Nearby, the Dambulla Cave Temples offer a spiritual retreat adorned with exquisite Buddhist art.

Conclude your journey in Kandy, the last royal capital, nestled in the misty hills. Visit the Temple of the Sacred Tooth Relic and experience the vibrant cultural traditions that continue to thrive in this historic city.`,
    includes: [
      "Airport pickup and drop-off.",
      "Professional English-speaking guide.",
      "Accommodation in 4-star heritage hotels.",
      "Daily breakfast and dinner.",
      "All entrance fees to UNESCO sites.",
      "Private air-conditioned transportation."
    ],
    excludes: [
      "International flights and visa fees.",
      "Lunch and beverages.",
      "Gratuities for guides and drivers.",
      "Personal expenses and insurance."
    ],
    itinerary: [
      {
        day: 1,
        title: "COLOMBO – ANURADHAPURA",
        location: "Anuradhapura",
        accommodation: "Heritage Hotel - Anuradhapura",
        description: "Begin your cultural journey from Colombo to the ancient city of Anuradhapura. Explore the sacred Bodhi Tree, one of the oldest historically documented trees in the world, and discover the ancient stupas and monasteries that mark this UNESCO World Heritage site.",
      },
      {
        day: 2,
        title: "POLONNARUWA ANCIENT CITY",
        location: "Polonnaruwa",
        accommodation: "Hotel Sudu Araliya - Polonnaruwa",
        description: "Visit the medieval capital of Polonnaruwa, featuring impressive ruins including the Royal Palace, the Gal Vihara with its magnificent Buddha statues, and the ancient irrigation systems that showcase the engineering brilliance of ancient Sri Lanka.",
      },
      {
        day: 3,
        title: "SIGIRIYA – DAMBULLA",
        location: "Sigiriya",
        accommodation: "Aliya Resort - Sigiriya",
        description: "Ascend the iconic Sigiriya Lion Rock, a 5th-century fortress and UNESCO World Heritage site featuring ancient frescoes and the historic mirror wall. Afterwards, explore the spiritual depths of the Dambulla Cave Temples, where you'll find over 150 Buddha statues and ancient paintings dating back 2,000 years. This day offers a deep dive into Sri Lanka's architectural and spiritual heritage, combining the majesty of a royal fortress with the tranquility of sacred caves.",
      },
      {
        day: 4,
        title: "KANDY – COLOMBO",
        location: "Kandy",
        accommodation: "Earl's Regency - Kandy",
        description: "Visit the sacred Temple of the Sacred Tooth Relic in Kandy and experience the spiritual richness of the morning puja ceremony. Take a peaceful walk around the scenic Kandy Lake and explore the vibrant local markets and artisanal craft centers. Conclude your cultural journey as you travel back to Colombo, reflecting on the incredible historical and spiritual discoveries made throughout the Cultural Triangle.",
      },
    ],
    vision: {
      title: "Our Vision",
      description: "Our vision is to be the gateway to an unforgettable journey for travelers exploring the beauty of Sri Lanka. We aspire to create seamless and enriching travel experiences by providing exceptional services that showcase the diverse landscapes, rich culture, and warm hospitality of this island paradise.",
      image: "/tour-packages/traveler-boarding.jpg"
    }
  },
  {
    id: "3",
    slug: "beach-paradise",
    name: "Beach Paradise",
    duration: "5 Nights / 6 Days",
    type: "Honeymoon",
    published: false,
    price: {
      amount: 1200,
      discountedAmount: 1050,
      currency: "USD"
    },
    heroImage: "/tour-packages/best-of-srilanka-hero.jpg",
    price: 850.00,
    discountedPrice: 800.00,
    refNo: "TOUR-3035",
    category: "Relaxation",
    minPeople: 2,
    packageDescription: `Escape to the sun-drenched shores of Sri Lanka's southern and western coasts. This package is designed for those seeking the perfect blend of relaxation, adventure, and coastal charm.

Start your getaway in Bentota, a paradise for water sports enthusiasts and those looking to unwind on golden sands. Experience a tranquil boat safari on the Madu River, exploring lush mangroves and local island life.

Journey further south to the historic city of Galle. Walk through the cobblestone streets of the Galle Fort, a UNESCO World Heritage site that beautifully blends European architecture with South Asian traditions.

Mirissa awaits with its pristine beaches and the thrilling opportunity for whale watching in the deep blue waters of the Indian Ocean. End your journey with a visit to the vibrant coral reefs of Hikkaduwa before returning home rejuvenated.`,
    includes: [
      "Private transfers in a comfortable A/C vehicle.",
      "Beachfront hotel accommodations (HB basis).",
      "Madu River boat safari.",
      "Guided tour of Galle Fort.",
      "Whale watching expedition in Mirissa.",
      "All government taxes and service charges."
    ],
    excludes: [
      "Visa fees and airfare.",
      "Water sports activities in Bentota.",
      "Lunch and dinner beverages.",
      "Optional excursions not mentioned."
    ],
    itinerary: [
      {
        day: 1,
        title: "COLOMBO – BENTOTA",
        location: "Bentota",
        accommodation: "Cinnamon Bey - Beruwala",
        description: "Travel from Colombo to the stunning beach resort town of Bentota. Settle into your beachfront hotel and enjoy the golden sands and turquoise waters. Optional water sports activities available including jet skiing and banana boat rides.",
      },
      {
        day: 2,
        title: "BENTOTA EXPLORATION",
        location: "Bentota",
        accommodation: "Cinnamon Bey - Beruwala",
        description: "Embark on a tranquil boat safari through the lush mangrove forests of the Madu River, visiting a local cinnamon island and a unique fish therapy center. Discover the artistic beauty of Brief Garden, the masterpiece created by renowned artist Bevis Bawa, featuring sculptures and exotic tropical landscaping. This day perfectly blends the serenity of river life with the creative elegance of one of Sri Lanka's most famous private gardens.",
      },
      {
        day: 3,
        title: "GALLE FORT",
        location: "Galle",
        accommodation: "Le Grand - Galle",
        description: "Explore the historic Galle Fort, a UNESCO World Heritage site known for its colonial architecture and vibrant lifestyle. Walk along the ancient ramparts, visit boutique shops and cafes, and admire the Dutch Reformed Church. Return to Bentota for a relaxing evening, reflecting on the rich history and coastal charm of this iconic maritime fortress.",
      },
      {
        day: 4,
        title: "MIRISSA WHALE WATCHING",
        location: "Mirissa",
        accommodation: "Mandara Resort - Mirissa",
        description: "Join an early morning boat expedition to spot majestic blue whales and playful dolphins in their natural habitat in the Indian Ocean. Afterwards, relax on the pristine sands of Mirissa Beach, one of Sri Lanka's most beautiful coastal retreats. Enjoy fresh seafood at beachside restaurants and soak in the laid-back atmosphere of this tropical paradise as the sun sets over the horizon.",
      },
      {
        day: 5,
        title: "UNAWATUNA – HIKKADUWA",
        location: "Unawatuna",
        accommodation: "Hikka Tranz by Cinnamon",
        description: "Discover the underwater wonders of Unawatuna Beach with a snorkeling adventure at the coral reef, and visit the serene Japanese Peace Pagoda. Continue to the Hikkaduwa Coral Sanctuary for a glass-bottom boat ride over vibrant reefs and the chance to swim with gentle sea turtles. This day is dedicated to experiencing the incredible marine biodiversity and tranquil spiritual landmarks of the southern coast.",
      },
      {
        day: 6,
        title: "DEPARTURE",
        location: "Colombo",
        description: "After a leisurely breakfast, transfer to Colombo Airport for your departure. Take with you memories of pristine beaches, azure waters, and the warm Sri Lankan hospitality.",
      }
    ],
    vision: {
      title: "Our Vision",
      description: "Our vision is to be the gateway to an unforgettable journey for travelers exploring the beauty of Sri Lanka. We aspire to create seamless and enriching travel experiences by providing exceptional services that showcase the diverse landscapes, rich culture, and warm hospitality of this island paradise.",
      image: "/tour-packages/traveler-boarding.jpg"
    }
  }
];

export const getTourPackageBySlug = (slug: string): TourPackage | undefined => {
  return tourPackages.find(pkg => pkg.slug === slug);
};
