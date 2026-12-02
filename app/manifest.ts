import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hardik Poudel | Full-Stack & AI Engineer",
    short_name: "Hardik Dev",
    description:
      "Hire Hardik Poudel - Full-Stack & AI Engineer for custom web applications, SaaS platforms, mobile apps, Spring Boot microservices, and technical SEO/GEO.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#aaed2e",
    orientation: "portrait-primary",
    categories: ["developer", "business", "portfolio", "productivity"],
    icons: [
      {
        src: "/hardik/hardik_pf.jpg",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/hardik/hardik_pf.jpg",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/sm-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Book Free Discovery Call",
        short_name: "Book Call",
        description: "Schedule a 30-minute free consultation with Hardik Poudel",
        url: "/contact",
        icons: [{ src: "/hardik/hardik_pf.jpg", sizes: "192x192" }],
      },
      {
        name: "View Live Case Studies",
        short_name: "Portfolio",
        description: "Explore production web & mobile application portfolio",
        url: "/portfolio",
        icons: [{ src: "/hardik/hardik_pf.jpg", sizes: "192x192" }],
      },
      {
        name: "Technical Articles & Guides",
        short_name: "Blog",
        description: "Read in-depth technical publications on Next.js, Spring Boot, & DevOps",
        url: "/blog",
        icons: [{ src: "/hardik/hardik_pf.jpg", sizes: "192x192" }],
      },
    ],
  };
}
