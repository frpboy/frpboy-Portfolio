import type { MetadataRoute } from "next";

const siteUrl = "https://frpboy.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Non-page resources: fonts and images under /_next/static/media and the
      // generated social card are fetched and then reported as "crawled - not
      // indexed". They can never be indexed, so keep them out of the crawl.
      // /_next/static/chunks is deliberately NOT blocked: Google needs the JS
      // to render the page.
      disallow: ["/_next/static/media/", "/opengraph-image", "/manifest.webmanifest"],
    },
    sitemap: [siteUrl + "/sitemap.xml", siteUrl + "/video-sitemap.xml"],
    host: siteUrl,
  };
}
