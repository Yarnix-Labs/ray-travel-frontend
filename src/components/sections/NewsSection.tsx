import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import newsVilla from "@/assets/images/news-villa.jpg";
import newsSailing from "@/assets/images/news-sailing.jpg";
import newsWaterfall from "@/assets/images/news-waterfall.jpg";

const articles = [
  {
    id: "1",
    title: "The Perfect Mediterranean Villa Experience",
    image: newsVilla,
    date: "28",
    month: "Jan",
  },
  {
    id: "2",
    title: "Sailing Adventures Around the World",
    image: newsSailing,
    date: "28",
    month: "Jan",
  },
  {
    id: "3",
    title: "Chasing Waterfalls: A Nature Lover's Guide",
    image: newsWaterfall,
    date: "28",
    month: "Jan",
  },
];

export const NewsSection = () => {
  return (
    <section className="py-10 sm:py-14 md:py-20 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 md:mb-12 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-script">From the blog post</span>
            <h2 className="section-title mt-2">News & Articles</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Button variant="coral" size="sm" className="text-xs sm:text-sm md:size-lg md:text-base">
              VIEW ALL POSTS
            </Button>
          </motion.div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-3 sm:mb-4 md:mb-5">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                
                {/* Date Badge */}
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-primary text-primary-foreground px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg">
                  <span className="text-base sm:text-lg md:text-xl font-bold">{article.date}</span>
                  <span className="text-[10px] sm:text-xs uppercase ml-0.5 sm:ml-1">{article.month}</span>
                </div>

                {/* Plus Icon */}
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-primary-foreground text-base sm:text-lg md:text-xl">+</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg md:text-xl font-semibold group-hover:text-primary transition-colors leading-tight">
                {article.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
