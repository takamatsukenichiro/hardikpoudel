import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import AIChatBot from "@/components/AIChatBot";
import BookCallButton from "@/components/BookCallButton";
import WelcomeScreen from "@/components/WelcomeScreen";
import DisableRightClick from "@/components/DisableRightClick";
import ScrollToTop from "@/components/ScrollToTop";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brandynfisher.com"),
  title: {
    default: "Hardik Poudel | Full-Stack & AI Engineer",
    template: "%s | Hardik Poudel — Full-Stack & AI Engineer",
  },
  description:
    "Hire Hardik Poudel — an expert Full-Stack & AI Engineer & software engineer delivering scalable custom web apps, mobile apps, SaaS products, and DevOps cloud deployments for startups, SMBs, and enterprises worldwide. Based in Texas, US.",
  keywords: [
    "Hardik Poudel",
    "Hardik Poudel developer",
    "Full-Stack & AI Engineer",
    "freelance full stack developer for hire",
    "full-stack developer for hire",
    "hire full-stack developer",
    "hire full stack engineer",
    "freelance web developer",
    "freelance software developer",
    "freelance developer US",
    "freelance developer Texas",
    "hire React developer",
    "hire Next.js developer",
    "hire Spring Boot developer",
    "hire DevOps engineer",
    "freelance mobile app developer",
    "hire React Native developer",
    "freelance UI/UX designer",
    "hire software engineer",
    "freelance Node.js developer",
    "freelance Java developer",
    "contract software developer",
    "remote full-stack developer",
    "web developer Texas",
    "mobile app developer US",
    "custom software development",
    "custom web application development",
    "SaaS application developer",
    "freelance SaaS developer",
    "microservices architecture expert",
    "cloud deployment engineer",
    "Docker Kubernetes freelancer",
    "freelance DevOps consultant",
    "end-to-end software development",
    "business software solutions",
    "zero-downtime deployment",
    "React developer US",
    "Next.js developer US",
    "TypeScript developer",
    "PostgreSQL developer",
    "MongoDB developer",
    "Firebase developer",
    "REST API developer",
    "GraphQL developer",
    "real-time application developer",
    "e-commerce developer",
    "startup MVP developer",
    "freelance MVP developer",
    "enterprise software developer",
    "digital transformation developer",
    "API integration specialist",
    "database design expert",
    "performance optimization expert",
    "SEO optimized web developer",
    "responsive web design",
    "cross-platform mobile development",
    "desktop application developer",
    "Electron app developer",
    "Tauri developer",
    "freelance Figma designer",
    "UI/UX design services",
    "full-stack freelance services",
    "affordable web development",
    "best freelance developer US",
    "top rated full-stack developer",
    "software consultant US",
    "CTO as a service",
    "technical co-founder",
    "MVP development for startups",
    "product development freelancer",
    "agile software developer",
    "clean code developer",
    "scalable web architecture",
    "backend developer US",
    "frontend developer US",
    "full-stack development services",
    "digital product developer",
    "web app development company",
    "custom software company US",
    "hire dedicated developer",
    "staff augmentation developer",
    "outsourced development US",
    "project-based development",
    "fixed-price web development",
    "hourly freelance developer",
    "Full-Stack & AI Engineer Texas",
    "hire full-stack developer US",
    "best freelance web developer",
    "top freelance software engineer",
    "full-stack developer for startups",
    "freelance developer for enterprises",
    "digital solutions freelancer",
    "custom website developer US",
    "SaaS MVP developer US",
    "freelance cloud architect",
    "React 19 developer",
    "Next.js 15 developer",
    "Spring Boot 3 expert",
    "Kubernetes cloud deployment",
    "Next.js SEO expert",
    "freelance SEO developer",
    "technical SEO optimization",
    "Generative Engine Optimization",
    "GEO optimization services",
    "Google AI Overviews SEO",
    "ChatGPT Search optimization",
    "Perplexity AI SEO specialist",
    "Agentic AI chatbot developer",
    "autonomous AI agents freelancer",
    "RAG chatbot development",
    "custom business website developer",
    "doctor clinic appointment website developer",
    "dietitian website developer",
    "restaurant food ordering web application",
    "online table reservation system developer",
    "sports ecommerce store developer",
    "retail online store developer",
    "real estate web application developer",
    "gym fitness website developer",
    "healthcare software developer US",
    "fintech payment gateway developer",
    "freelance software consultant Texas",
    "remote software engineer for hire",
  ],
  authors: [{ name: "Hardik Poudel", url: "https://brandynfisher.com" }],
  creator: "Hardik Poudel",
  publisher: "Hardik Poudel",
  category: "Technology & Software Development",
  icons: {
    icon: [
      { url: "/hardik/hardik_pf.jpg", type: "image/png" },
      { url: "/hardik/hardik_pf.jpg", type: "image/png", sizes: "32x32" },
      { url: "/hardik/hardik_pf.jpg", type: "image/png", sizes: "192x192" },
      { url: "/hardik/hardik_pf.jpg", type: "image/png", sizes: "512x512" },
      { url: "/sm-logo.svg", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: ["/hardik/hardik_pf.jpg", "/sm-logo.svg"],
    apple: [
      { url: "/hardik/hardik_pf.jpg", sizes: "180x180", type: "image/png" },
      { url: "/sm-logo.svg", sizes: "180x180", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "https://brandynfisher.com",
    languages: {
      "en-IN": "https://brandynfisher.com",
      "en-US": "https://brandynfisher.com",
      "en-GB": "https://brandynfisher.com",
      "en-CA": "https://brandynfisher.com",
      "en-AU": "https://brandynfisher.com",
      "x-default": "https://brandynfisher.com",
    },
  },
  openGraph: {
    title: "Hardik Poudel | Full-Stack & AI Engineer",
    description:
      "Hire Hardik Poudel — a full-stack & AI Engineer delivering end-to-end digital solutions for startups, SMBs, and enterprises. From custom web & mobile apps to DevOps & cloud deployment. Available worldwide.",
    type: "website",
    siteName: "Hardik Poudel — Full-Stack & AI Engineer",
    url: "https://brandynfisher.com",
    locale: "en_IN",
    images: [
      {
        url: "https://brandynfisher.com/hardik/hardik_pf.jpg",
        width: 1200,
        height: 630,
        alt: "Hardik Poudel — Full-Stack & AI Engineer | Web, Mobile & DevOps",
        type: "image/png",
      },
      {
        url: "https://brandynfisher.com/sm-logo.svg",
        width: 512,
        height: 512,
        alt: "Hardik Poudel BF Logo",
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardik Poudel | Full-Stack & AI Engineer",
    description:
      "Hire Hardik Poudel — a full-stack & AI Engineer delivering end-to-end digital solutions for startups, SMBs, and enterprises. Web, mobile, DevOps — all under one roof.",
    images: [
      {
        url: "https://brandynfisher.com/hardik/hardik_pf.jpg",
        alt: "Hardik Poudel — Full-Stack & AI Engineer",
        width: 1200,
        height: 630,
      },
    ],
    site: "@brandynfisher",
    creator: "@brandynfisher",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google1e768dc26890864e",
  },
  other: {
    "msvalidate.01": "bing-verification-placeholder",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${spaceGrotesk.variable} antialiased`}>
      <head>
        <link rel="icon" href="/hardik/hardik_pf.jpg" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/hardik/hardik_pf.jpg" type="image/png" />
        <link rel="apple-touch-icon" href="/hardik/hardik_pf.jpg" />
        <meta name="theme-color" content="#aaed2e" />
        <meta name="msapplication-TileColor" content="#aaed2e" />
        <meta name="msapplication-TileImage" content="/hardik/hardik_pf.jpg" />
        <meta property="og:logo" content="https://brandynfisher.com/hardik/hardik_pf.jpg" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('hardik-website-lockout-until') || localStorage.getItem('hardik-chat-lockout-until');
                  if (saved && Number(saved) > Date.now()) {
                    document.documentElement.classList.add('website-locked-active');
                  }
                } catch(e){}
                document.addEventListener('contextmenu', function(e) {
                  e.preventDefault();
                }, false);
              })();
            `,
          }}
        />
        <StructuredData />
      </head>
      <body className="min-h-screen font-[family-name:var(--font-space-grotesk)] bg-white text-[#0a0a0a]">
        <DisableRightClick />
        <WelcomeScreen />
        {children}
        <AIChatBot />
        <BookCallButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
