import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Software Engineering, Web Development & DevOps Insights",
  description:
    "Read expert articles on full-stack web development, Spring Boot performance, Docker production best practices, Next.js SEO, microservices architecture, and software engineering from Hardik Poudel — a Full-Stack & AI Engineer.",
  keywords: [
    "software engineering blog",
    "full-stack development articles",
    "web development blog US",
    "Spring Boot performance tuning",
    "Docker production best practices",
    "Next.js SEO guide",
    "microservices vs monolith",
    "freelance developer blog",
    "React development tips",
    "DevOps engineering blog",
    "backend development articles",
    "frontend development tips",
    "software architecture blog",
    "freelance developer insights",
    "Texas developer blog",
  ],
  alternates: {
    canonical: "https://hardikpoudel.com/blog",
    languages: {
      "en-IN": "https://hardikpoudel.com/blog",
    },
  },
  openGraph: {
    title: "Blog — Software Engineering & Development Insights | Hardik Poudel",
    description:
      "Expert articles on full-stack development, Spring Boot, Docker, Next.js SEO, microservices architecture, and software engineering from freelance developer Hardik Poudel.",
    url: "https://hardikpoudel.com/blog",
    type: "website",
    siteName: "Hardik Poudel — Full-Stack & AI Engineer",
    locale: "en_IN",
    images: [
      {
        url: "https://hardikpoudel.com/hardik/hardik_pf.jpg",
        width: 1200,
        height: 630,
        alt: "Blog — Software Engineering & Development Insights | Hardik Poudel",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Software Engineering & Development Insights | Hardik Poudel",
    description:
      "Expert articles on full-stack development, Spring Boot, Docker, Next.js SEO, microservices architecture, and software engineering.",
    images: ["https://hardikpoudel.com/hardik/hardik_pf.jpg"],
    site: "@hardikpoudel",
    creator: "@hardikpoudel",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
