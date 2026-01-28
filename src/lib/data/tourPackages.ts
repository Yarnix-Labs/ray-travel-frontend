export interface DayItinerary {
  day: number;
  title: string;
  location: string;
  description?: string;
  activities?: {
    title: string;
    items: string[];
  }[];
}

export interface TourPackage {
  id: string;
  slug: string;
  name: string;
  duration: string;
  heroImage: string;
  price?: {
    amount: number;
    discountedAmount?: number;
    currency: string;
  };
  type?: string;
  published?: boolean;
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
    itinerary: [
      {
        day: 1,
        title: "COLOMBO AIRPORT – NEGOMBO",
        location: "Negombo",
        description: "Experience seamless travel with our dedicated pickup service from Colombo Airport (CMB) to Hotel Negombo. Your journey begins with a warm welcome at the airport, where our professional driver will ensure a comfortable transfer to the hotel. Upon arrival at Hotel Negombo, indulge in a leisurely stay, surrounded by the tranquil ambiance and excellent amenities, setting the stage for a memorable and relaxing experience.",
      },
      {
        day: 2,
        title: "DAMBULLA – HOTEL AT SIGIRIYA",
        location: "Sigiriya",
        description: "Embark on a cultural journey with a visit to the renowned Dambulla Cave Temple, adorned with captivating paintings and statues. Delve into nearby cultural gems, unraveling the historical tapestry of Sri Lanka. After a morning of exploration, head to Sigiriya for a midday check-in at your hotel. Enjoy a leisurely afternoon, reflecting on the day's cultural wonders. This day seamlessly blends historical immersion at Dambulla with the tranquility of a retreat in Sigiriya.",
      },
      {
        day: 3,
        title: "SIGIRIYA – KANDY",
        location: "Kandy",
        activities: [
          {
            title: "Morning Hike at Sigiriya Lion Rock",
            items: [
              "Begin your day with an invigorating hike to the summit of Sigiriya Lion Rock.",
              "Explore ancient ruins and enjoy panoramic views from the top."
            ]
          },
          {
            title: "Pinnawala Elephant Orphanage",
            items: [
              "Visit the nearby Pinnawala Elephant Orphanage.",
              "Witness the care and rehabilitation of majestic elephants."
            ]
          },
          {
            title: "Elephant Ride & Spice Garden",
            items: [
              "Experience an elephant ride for a unique adventure.",
              "Explore the aromatic Spice Garden for a sensory delight."
            ]
          },
          {
            title: "Check-in at Kandy Hotel",
            items: [
              "Proceed to Kandy and check in at your chosen hotel for a comfortable stay."
            ]
          },
          {
            title: "Evening at Temple of the Sacred Tooth Relic",
            items: [
              "Immerse yourself in the evening serenity at the Temple of the Sacred Tooth Relic in Kandy.",
              "Witness cultural and spiritual richness in this iconic temple."
            ]
          }
        ]
      },
      {
        day: 4,
        title: "NUWARAELIYA – ELLA",
        location: "Ella",
        activities: [
          {
            title: "Early Morning Check-Out for Sunrise",
            items: [
              "Begin the day with an early check-out from the hotel.",
              "Head to a vantage point for a spectacular sunrise over the mountains."
            ]
          },
          {
            title: "Nuwara Eliya Tea Estates",
            items: [
              "Explore the picturesque tea estates of Nuwara Eliya.",
              "Learn about the tea-making process and enjoy scenic landscapes."
            ]
          },
          {
            title: "Ramboda Water Falls",
            items: [
              "Visit the enchanting Ramboda Water Falls.",
              "Take in the natural beauty and capture memorable moments."
            ]
          },
          {
            title: "Botanical Garden in Nuwara Eliya",
            items: [
              "Stroll through the lush Botanical Garden in Nuwara Eliya.",
              "Admire diverse plant species and vibrant flora."
            ]
          },
          {
            title: "Horton Plains National Park",
            items: [
              "Discover the grasslands and cloud forest at Horton Plains National Park."
            ]
          }
        ]
      },
      {
        day: 5,
        title: "YALA – THISSAMAHARAMAYA",
        location: "Thissamaharamaya",
        activities: [
          {
            title: "Yala National Park",
            items: [
              "Embark on a thrilling wildlife experience at Yala National Park.",
              "Encounter diverse flora and fauna in their natural habitat."
            ]
          },
          {
            title: "Jeep Safari at Yala National Park",
            items: [
              "Enjoy an exciting jeep safari for a closer view of wildlife.",
              "Spot elephants, leopards, and a variety of bird species."
            ]
          },
          {
            title: "Check-In at Thissamaharamaya Hotel",
            items: [
              "Conclude the day's adventure and check in at your hotel in Thissamaharamaya.",
              "Relax and unwind after a day of wildlife exploration."
            ]
          }
        ]
      }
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
    itinerary: [
      {
        day: 1,
        title: "COLOMBO – ANURADHAPURA",
        location: "Anuradhapura",
        description: "Begin your cultural journey from Colombo to the ancient city of Anuradhapura. Explore the sacred Bodhi Tree, one of the oldest historically documented trees in the world, and discover the ancient stupas and monasteries that mark this UNESCO World Heritage site.",
      },
      {
        day: 2,
        title: "POLONNARUWA ANCIENT CITY",
        location: "Polonnaruwa",
        description: "Visit the medieval capital of Polonnaruwa, featuring impressive ruins including the Royal Palace, the Gal Vihara with its magnificent Buddha statues, and the ancient irrigation systems that showcase the engineering brilliance of ancient Sri Lanka.",
      },
      {
        day: 3,
        title: "SIGIRIYA – DAMBULLA",
        location: "Sigiriya",
        activities: [
          {
            title: "Sigiriya Rock Fortress",
            items: [
              "Climb the iconic Lion Rock, a 5th-century fortress.",
              "View ancient frescoes and the mirror wall."
            ]
          },
          {
            title: "Dambulla Cave Temple",
            items: [
              "Explore the five cave temples with 150+ Buddha statues.",
              "Admire ancient paintings dating back 2,000 years."
            ]
          }
        ]
      },
      {
        day: 4,
        title: "KANDY – COLOMBO",
        location: "Kandy",
        activities: [
          {
            title: "Temple of the Tooth",
            items: [
              "Visit the sacred Temple of the Sacred Tooth Relic.",
              "Experience the morning puja ceremony."
            ]
          },
          {
            title: "Kandy City Tour",
            items: [
              "Walk around Kandy Lake.",
              "Visit local markets and craft centers."
            ]
          }
        ]
      }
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
    itinerary: [
      {
        day: 1,
        title: "COLOMBO – BENTOTA",
        location: "Bentota",
        description: "Travel from Colombo to the stunning beach resort town of Bentota. Settle into your beachfront hotel and enjoy the golden sands and turquoise waters. Optional water sports activities available including jet skiing and banana boat rides.",
      },
      {
        day: 2,
        title: "BENTOTA EXPLORATION",
        location: "Bentota",
        activities: [
          {
            title: "Madu River Safari",
            items: [
              "Cruise through mangrove forests on the Madu River.",
              "Visit a cinnamon island and fish therapy center."
            ]
          },
          {
            title: "Brief Garden",
            items: [
              "Explore the artistic garden created by Bevis Bawa.",
              "Admire sculptures and tropical landscaping."
            ]
          }
        ]
      },
      {
        day: 3,
        title: "GALLE FORT",
        location: "Galle",
        description: "Visit the historic Galle Fort, a UNESCO World Heritage site. Walk along the ramparts, explore boutique shops, cafes, and the Dutch Reformed Church. Return to Bentota for a relaxing evening.",
      },
      {
        day: 4,
        title: "MIRISSA WHALE WATCHING",
        location: "Mirissa",
        activities: [
          {
            title: "Whale Watching Expedition",
            items: [
              "Early morning boat trip to spot blue whales and dolphins.",
              "Experience the marine life of the Indian Ocean."
            ]
          },
          {
            title: "Mirissa Beach",
            items: [
              "Relax on one of Sri Lanka's most beautiful beaches.",
              "Enjoy fresh seafood at beachside restaurants."
            ]
          }
        ]
      },
      {
        day: 5,
        title: "UNAWATUNA – HIKKADUWA",
        location: "Unawatuna",
        activities: [
          {
            title: "Unawatuna Beach",
            items: [
              "Snorkeling at the coral reef.",
              "Visit the Japanese Peace Pagoda."
            ]
          },
          {
            title: "Hikkaduwa Coral Sanctuary",
            items: [
              "Glass-bottom boat ride over coral reefs.",
              "Swim with sea turtles."
            ]
          }
        ]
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
