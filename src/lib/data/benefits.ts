import { Plane, Map, Shield } from "lucide-react";

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: "plane" | "map" | "shield";
}

export const benefits: Benefit[] = [
  {
    id: "1",
    title: "Professional and Certified",
    description: "Lorem ipsum is simply free text dolor sit but the majority have suffered amet, consectetur notted.",
    icon: "plane",
  },
  {
    id: "2",
    title: "Get Instant Tour Bookings",
    description: "Lorem ipsum is simply free text dolor sit but the majority have suffered amet, consectetur notted.",
    icon: "map",
  },
  {
    id: "3",
    title: "24/7 Customer Support",
    description: "Lorem ipsum is simply free text dolor sit but the majority have suffered amet, consectetur notted.",
    icon: "shield",
  },
];
