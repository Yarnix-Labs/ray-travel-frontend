import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePublicBlogsList } from "@/hooks/usePublicData";
import { Calendar, Clock } from "lucide-react";

export const NewsSection = () => {
  const { data, isLoading } = usePublicBlogsList(1);
  const posts = (data?.items ?? []).slice(0, 3);

  if (isLoading) {
    return (
      <section className="py-10 sm:py-14 md:py-20 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 md:mb-12 gap-4">
            <div>
              <span className="section-script">From the blog post</span>
              <h2 className="section-title mt-2">News & Articles</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl overflow-hidden bg-muted/50 animate-pulse h-full flex flex-col">
                <div className="aspect-[5/3] bg-muted shrink-0" />
                <div className="p-3 sm:p-4 space-y-2 flex-1 min-h-[7rem]">
                  <div className="h-4 bg-muted rounded w-16" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-3 bg-muted rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section className="py-10 sm:py-14 md:py-20 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 md:mb-10 gap-4 sm:gap-6">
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
            <Button variant="coral" size="sm" className="text-xs sm:text-sm md:size-lg md:text-base" asChild>
              <Link to="/blog">VIEW ALL POSTS</Link>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              className="h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Link to={`/blog/${post.slug}`} className="group block h-full">
                <div className="rounded-xl overflow-hidden border border-border/60 bg-card shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
                  <div className="relative aspect-[5/3] overflow-hidden shrink-0">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-3 sm:p-4 flex-1 flex flex-col min-h-[7rem]">
                    <div className="flex items-center gap-2 text-[10px] sm:text-xs text-muted-foreground mb-1.5 sm:mb-2">
                      <span className="flex items-center gap-0.5">
                        <Calendar className="w-3 h-3 shrink-0" />
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      {post.readingTime && (
                        <>
                          <span>·</span>
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-3 h-3 shrink-0" />
                            {post.readingTime}
                          </span>
                        </>
                      )}
                    </div>
<h3 className="text-sm sm:text-base font-semibold line-clamp-1 group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h3>
                    {post.excerpt && (
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
