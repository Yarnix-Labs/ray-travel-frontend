import fishingBoat from "@/assets/images/tour-packages/fishing-boat.jpg";
import negomboBeach from "@/assets/images/tour-packages/negombo-beach.jpg";
import safariSunset from "@/assets/images/tour-packages/safari-sunset.jpg";
import travelerBoarding from "@/assets/images/tour-packages/traveler-boarding.jpg";
import leopardYala from "@/assets/images/tour-packages/leopard-yala.jpg";
import elephantRide from "@/assets/images/tour-packages/elephant-ride.jpg";
import mountainHiker from "@/assets/images/tour-packages/mountain-hiker.jpg";
import teaEstate from "@/assets/images/tour-packages/tea-estate.jpg";
import waterfall from "@/assets/images/tour-packages/waterfall.jpg";

export interface ActivityHighlight {
  title: string;
  description: string;
  image: string;
}

export interface ThingToDo {
  id: string;
  slug: string;
  name: string;
  duration: string;
  heroImage: string;
  tagline: string;
  overview: string;
  highlights: ActivityHighlight[];
  vision: {
    title: string;
    description: string;
    image: string;
  };
}

export const thingsToDo: ThingToDo[] = [
  {
    id: "1",
    slug: "whale-watching",
    name: "Whale Watching",
    duration: "Half Day",
    tagline: "Witness the Majestic Giants of the Ocean",
    heroImage: fishingBoat,
    overview: "Experience the thrill of encountering blue whales, sperm whales, and playful dolphins in their natural habitat. Sri Lanka's southern coast, particularly Mirissa, is one of the best places in the world for whale watching, offering incredible sightings from November to April.",
    highlights: [
      {
        title: "Blue Whale Encounters",
        description: "Mirissa is renowned as one of the best locations globally to spot the magnificent blue whale, the largest animal on Earth. Watch in awe as these gentle giants surface and breach just meters from your boat.",
        image: fishingBoat
      },
      {
        title: "Dolphin Pods",
        description: "Alongside whales, you'll often encounter playful pods of spinner dolphins and bottlenose dolphins. These acrobatic creatures love to swim alongside boats, creating magical moments.",
        image: negomboBeach
      },
      {
        title: "Sunrise on the Ocean",
        description: "Depart early morning as the sun rises over the Indian Ocean. The golden light creates a spectacular backdrop for your whale watching adventure, with the misty ocean coming alive.",
        image: safariSunset
      }
    ],
    vision: {
      title: "Conservation First",
      description: "We believe in responsible wildlife tourism. Our whale watching tours follow strict guidelines to minimize disturbance to marine life. We maintain safe distances, limit boat numbers, and educate visitors about marine conservation. Every tour contributes to local research and protection efforts.",
      image: travelerBoarding
    }
  },
  {
    id: "2",
    slug: "safari-adventure",
    name: "Safari Adventure",
    duration: "Full Day",
    tagline: "Explore Sri Lanka's Untamed Wilderness",
    heroImage: leopardYala,
    overview: "Embark on an unforgettable safari through Sri Lanka's renowned national parks. From the leopard-rich Yala to the elephant gatherings at Minneriya, experience the island's incredible biodiversity up close with expert naturalist guides.",
    highlights: [
      {
        title: "Leopard Spotting at Yala",
        description: "Yala National Park has one of the highest leopard densities in the world. Our experienced trackers know the best spots and times to find these elusive big cats in their natural habitat.",
        image: leopardYala
      },
      {
        title: "Elephant Gathering",
        description: "Witness the spectacular elephant gathering at Minneriya, where hundreds of wild elephants congregate around the ancient reservoir. It's one of Asia's greatest wildlife spectacles.",
        image: elephantRide
      },
      {
        title: "Diverse Wildlife",
        description: "Beyond leopards and elephants, spot sloth bears, crocodiles, water buffalo, and over 200 bird species. Each safari brings new discoveries in Sri Lanka's diverse ecosystems.",
        image: safariSunset
      }
    ],
    vision: {
      title: "Wildlife Conservation",
      description: "Our safaris support local conservation efforts and sustainable tourism. We work with certified naturalists who respect wildlife boundaries and contribute to ongoing research. A portion of every booking goes directly to habitat preservation and anti-poaching initiatives.",
      image: mountainHiker
    }
  },
  {
    id: "3",
    slug: "tea-plantation-tour",
    name: "Tea Plantation Tour",
    duration: "Full Day",
    tagline: "Journey Through Ceylon's Famous Tea Country",
    heroImage: teaEstate,
    overview: "Discover the art of Ceylon tea in the misty highlands of Sri Lanka. Walk through emerald-green tea estates, learn the centuries-old process of tea production, and savor the world's finest brews in their place of origin.",
    highlights: [
      {
        title: "Tea Factory Experience",
        description: "Visit a working tea factory and witness the journey from fresh leaf to finished tea. Learn about withering, rolling, fermenting, and drying - the processes that create Ceylon's world-famous flavors.",
        image: teaEstate
      },
      {
        title: "Scenic Train Journey",
        description: "Travel through the tea country on one of the world's most scenic train routes. Wind through tunnels, over bridges, and past cascading waterfalls as the landscape unfolds in stunning beauty.",
        image: mountainHiker
      },
      {
        title: "Tea Tasting Session",
        description: "End your tour with a professional tea tasting session. Sample different grades and varieties, learn to distinguish flavors, and take home your favorite blends from the source.",
        image: waterfall
      }
    ],
    vision: {
      title: "Supporting Communities",
      description: "Our tea plantation tours directly benefit local communities. We partner with estates that provide fair wages, education, and healthcare to their workers. By choosing our tours, you support sustainable livelihoods in Sri Lanka's hill country.",
      image: travelerBoarding
    }
  }
];

export const getThingToDoBySlug = (slug: string): ThingToDo | undefined => {
  return thingsToDo.find(thing => thing.slug === slug);
};
