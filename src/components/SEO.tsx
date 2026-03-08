import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description?: string;
  type?: "website" | "article" | "profile" | "product";
  name?: string;
  image?: string;
  url?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema?: Record<string, any> | Record<string, any>[];
}

export function SEO({
  title,
  description = "Plan your dream Sri Lanka holiday with Rav Lanka Travels. Explore curated tour packages, stunning destinations, wildlife safaris, cultural tours and more.",
  type = "website",
  name = "Rav Lanka Travels",
  image = "https://ravlankatravels.com/og-image.png",
  url,
  schema,
}: SEOProps) {
  const isBrowser = typeof window !== "undefined";
  const siteUrl = "https://ravlankatravels.com";
  
  // Clean up URL to prevent query parameters in canonical 
  let canonicalUrl = siteUrl;
  if (url) {
    canonicalUrl = url.startsWith("http") ? url : `${siteUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  } else if (isBrowser) {
    canonicalUrl = window.location.href.split("?")[0];
  }

  const fullTitle = title.includes("Rav Lanka") || title.includes("—") ? title : `${title} | ${name}`;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      
      {/* Canonical Link */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Facebook Open Graph tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={name} />

      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@ravlankatravels" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
