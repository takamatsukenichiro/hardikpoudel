import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ProcessPreview from "@/components/ProcessPreview";
import AccomplishmentsSection from "@/components/AccomplishmentsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import BlogPreview from "@/components/BlogPreview";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hardik Poudel | Full-Stack & AI Engineer",
  description:
    "Hire Hardik Poudel - Full-Stack & AI Engineer based in Texas, US. Expert in Next.js 15, React 19, Spring Boot, Node.js, React Native, and DevOps cloud deployments. Building custom web applications, MVPs, and enterprise systems worldwide.",
  keywords: [
    "Hardik Poudel",
    "Full-Stack & AI Engineer",
    "freelance web developer",
    "hire full-stack developer",
    "custom business website developer",
    "doctor clinic appointment website developer",
    "dietitian website developer",
    "restaurant food ordering web application",
    "online table reservation system developer",
    "sports ecommerce store developer",
    "freelance software engineer Texas",
    "hire Next.js developer US",
    "hire React developer",
    "freelance SaaS developer",
    "freelance mobile app developer",
    "freelance DevOps engineer",
    "startup MVP developer",
    "full-stack development services",
  ],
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
      "Hire Hardik Poudel - Full-Stack & AI Engineer delivering scalable web apps, mobile apps, SaaS, and DevOps cloud deployments worldwide.",
    url: "https://brandynfisher.com",
    type: "website",
    siteName: "Hardik Poudel - Full-Stack & AI Engineer",
    locale: "en_IN",
    images: [
      {
        url: "https://brandynfisher.com/hardik/hardik_pf.jpg",
        width: 1200,
        height: 630,
        alt: "Hardik Poudel — Full-Stack & AI Engineer",
      },
      {
        url: "https://brandynfisher.com/sm-logo.svg",
        width: 512,
        height: 512,
        alt: "Hardik Poudel SM Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardik Poudel | Full-Stack & AI Engineer",
    description:
      "Hire Hardik Poudel - Top rated Full-Stack & AI Engineer delivering end-to-end web, mobile, and cloud software solutions.",
    images: ["https://brandynfisher.com/hardik/hardik_pf.jpg"],
    site: "@brandynfisher",
    creator: "@brandynfisher",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ProcessPreview />
        <AccomplishmentsSection />
        {/* <TestimonialsSection /> */}
        <FAQSection />
        <BlogPreview />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
