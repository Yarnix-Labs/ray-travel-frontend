import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePublicBlogsList } from "@/hooks/usePublicData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import heroImage from "@/assets/images/cover_image.jpg";
import PageLoader from "@/components/PageLoader";

const Blog = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = usePublicBlogsList(page);

  const blogPosts = data?.items ?? [];
  const meta = data?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);


  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <PageLoader />
      </div>
    );
  } 

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO 
        title="Travel Blog & Inspiration"
        description="Read the latest stories, travel tips, and inspiration for your Sri Lanka adventures from Rav Lanka Travels."
        url="/blog"
        image={heroImage}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Blog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-10 sm:py-14 md:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Page title and intro: one line for title, one for subtitle */}
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <h1 className="section-script text-3xl md:text-4xl lg:text-5xl whitespace-nowrap overflow-hidden text-ellipsis max-w-full inline-block">Blog</h1>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl mx-auto">
              Stories, tips and travel inspiration.
            </p>
          </div>

          {blogPosts.length > 0 ? (
            <>
              {/* Grid layout like Tour Packages / Destinations - no horizontal scroll */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                {blogPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="min-w-0"
                  >
                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                      <Link to={`/blog/${post.slug}`} className="block">
                        <div className="relative overflow-hidden">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-44 sm:h-48 md:h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 max-w-[calc(100%-1rem)] min-w-0">
                            <span className="bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full text-xs font-medium sm:px-3 sm:py-1 sm:text-sm block truncate">
                              Travel Blog
                            </span>
                          </div>
                        </div>
                      </Link>
                      <CardContent className="flex-1 flex flex-col p-4 sm:p-5 md:p-6 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
                          <div className="flex items-center gap-1 shrink-0 min-w-0">
                            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span className="whitespace-nowrap truncate">
                              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                          {(post.readingTime != null && String(post.readingTime).trim() !== '') && (
                            <div className="flex items-center gap-1 shrink-0 whitespace-nowrap">
                              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                              <span>
                                {/^\d+$/.test(String(post.readingTime).trim())
                                  ? `${post.readingTime} min read`
                                  : `Reading time: ${post.readingTime}`}
                              </span>
                            </div>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2 min-w-0 break-words [overflow-wrap:anywhere]" title={post.title}>
                          <Link to={`/blog/${post.slug}`} className="hover:underline focus:underline">{post.title}</Link>
                        </h3>
                        <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 flex-1 line-clamp-3 min-w-0 break-words [overflow-wrap:anywhere]" title={post.excerpt}>
                          {post.excerpt}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 mt-auto pt-3 sm:pt-4 border-t min-w-0">
                          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground min-w-0 shrink overflow-hidden">
                            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span className="truncate">{post.authorName}</span>
                          </div>
                          <Link to={`/blog/${post.slug}`} className="shrink-0">
                            <Button variant="ghost" size="sm" className="group/btn text-primary hover:text-primary text-xs sm:text-sm h-8 px-2 sm:h-9 sm:px-3 whitespace-nowrap">
                              Read More
                              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 sm:ml-1 transition-transform group-hover/btn:translate-x-1 inline" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Pagination - same style as Tour Packages / Destinations */}
              <div className="mt-8 sm:mt-12 max-w-full overflow-x-auto">
                <nav
                  role="navigation"
                  aria-label="Blog pagination"
                  className="ml-auto inline-flex items-center gap-0.5 p-0.5 sm:p-1 rounded-full bg-muted/60 border border-border/50 shadow-sm whitespace-nowrap"
                >
                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      aria-label={`Page ${num}`}
                      aria-current={page === num ? "page" : undefined}
                      className={`min-w-[2rem] h-8 px-2 rounded-full text-xs font-medium sm:min-w-[2.25rem] sm:h-9 sm:px-2.5 sm:text-sm transition-all duration-200 ${
                        page === num
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </nav>
              </div>
            </>
          ) : (
            <div className="text-center py-14 sm:py-20 px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-muted mb-4 sm:mb-6">
                  <Calendar className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-muted-foreground/50" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">No Stories Yet</h2>
                <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-md mx-auto mb-6 sm:mb-8">
                  We're currently crafting new travel stories and guides. Check back soon for inspiring adventures!
                </p>
                <Link to="/admin/blog">
                  <Button variant="outline" size="sm" className="gap-2 border-primary/20 hover:bg-primary/5 text-sm sm:text-base">
                    Manage Blog Posts
                  </Button>
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
