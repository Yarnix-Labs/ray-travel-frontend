import { useParams, Link, useNavigate, Navigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { usePublicBlogPostBySlug } from "@/hooks/usePublicData";
import { htmlToPlainText } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Tag } from "lucide-react";
import PageLoader from "@/components/PageLoader";

const BlogPostDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // ✅ Hook එක use කරනවා
  const { data: post, isLoading, error } = usePublicBlogPostBySlug(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <PageLoader />
      </div>
    );

  }

  if (error || !post) {
    return <Navigate to="/blog" replace />;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "image": post.coverImage,
    "author": {
      "@type": "Person",
      "name": post.authorName || "Rav Lanka Travels"
    },
    "datePublished": post.publishedAt,
    "description": post.excerpt ? htmlToPlainText(post.excerpt).substring(0, 160) : "",
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={post.title}
        description={post.excerpt ? htmlToPlainText(post.excerpt).substring(0, 160) : `Read our blog post about ${post.title}.`}
        image={post.coverImage}
        url={`/blog/${post.slug}`}
        type="article"
        schema={schema}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] lg:h-[60vh] lg:min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>
      </section>

      {/* Back Button - matches DestinationDetail design */}
      <section className="py-4 sm:py-6 border-b">
        <div className="container mx-auto max-w-6xl px-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-bold text-sm sm:text-base group"
            aria-label="Back to Blog"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-x-1 shrink-0" />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-8 sm:py-10 md:py-12 lg:py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-sm sm:prose md:prose-lg max-w-none"
          >
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6 break-words">
              {post.title}
            </h1>

            <div className="text-foreground/90 leading-relaxed text-sm sm:text-base md:text-lg break-words whitespace-pre-line text-justify">
              {post.content}
            </div>

            {/* Meta below content: author, date, reading time, category */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-muted-foreground mt-8 pt-6 border-t border-border/60">
              {post.authorName && (
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 shrink-0" />
                  {post.authorName}
                </span>
              )}
              {post.publishedAt && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 shrink-0" />
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
              {post.readingTime && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 shrink-0" />
                  {post.readingTime}
                </span>
              )}
              {post.slug && (
                <span className="flex items-center gap-1.5">
                  <Tag className="w-4 h-4 shrink-0" />
                  <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {post.slug}
                  </span>
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      {/* {relatedPosts.length > 0 && (
        <section className="py-10 sm:py-14 md:py-16 bg-muted/30">
          <div className="container mx-auto max-w-6xl px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 sm:mb-12"
            >
              <p className="font-caveat text-xl sm:text-2xl text-primary mb-1 sm:mb-2">Keep Reading</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Related Articles</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                    <div className="relative overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-44 sm:h-48 md:h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                        <span className="bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full text-xs font-medium sm:px-3 sm:py-1 sm:text-sm">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="flex-1 flex flex-col p-4 sm:p-5 md:p-6">
                      <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 flex-1 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <Link to={`/blog/${relatedPost.slug}`}>
                        <Button variant="ghost" size="sm" className="w-full group/btn text-primary hover:text-primary text-xs sm:text-sm h-8 sm:h-9">
                          Read More
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 sm:ml-1 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )} */}

      <Footer />
    </div>
  );
};

export default BlogPostDetail;
