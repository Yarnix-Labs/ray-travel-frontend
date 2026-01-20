export interface Tour {
  id: string;
  title: string;
  image: string;
  rating: number;
  ratingLabel: string;
  price: number;
  priceUnit: string;
  duration: string;
  minAge: string;
  location: string;
  isFavorite?: boolean;
}

export const tours: Tour[] = [
  {
    id: "1",
    title: "Discover Depth of Beach",
    image: "/src/assets/images/tour-ruins.jpg",
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    priceUnit: "Per Person",
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
  },
  {
    id: "2",
    title: "National Park 2 Days Tour",
    image: "/src/assets/images/tour-mountains.jpg",
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    priceUnit: "Per Person",
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
  },
  {
    id: "3",
    title: "National Park 2 Days Tour",
    image: "/src/assets/images/tour-beach.jpg",
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    priceUnit: "Per Person",
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
    isFavorite: true,
  },
  {
    id: "4",
    title: "National Park 2 Days Tour",
    image: "/src/assets/images/tour-temple.jpg",
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    priceUnit: "Per Person",
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
  },
];
