export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "The Perfect Mediterranean Villa Experience",
    excerpt: "Discover the hidden gems of Mediterranean coastal living...",
    image: "/src/assets/images/news-villa.jpg",
    date: "28",
    author: "Travel Team",
    category: "Travel",
  },
  {
    id: "2",
    title: "Sailing Adventures Around the World",
    excerpt: "Experience the freedom of the open sea with our exclusive...",
    image: "/src/assets/images/news-sailing.jpg",
    date: "28",
    author: "Travel Team",
    category: "Adventure",
  },
  {
    id: "3",
    title: "Chasing Waterfalls: A Nature Lover's Guide",
    excerpt: "Explore the most breathtaking waterfalls around the globe...",
    image: "/src/assets/images/news-waterfall.jpg",
    date: "28",
    author: "Travel Team",
    category: "Nature",
  },
];
