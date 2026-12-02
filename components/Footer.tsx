
"use client";

import Link from "next/link";
import { TextRoll } from "./ui/TextRoll";

const serviceLinks = [
  { label: "Websites", href: "/services/websites" },
  { label: "Web Applications", href: "/services/web-apps" },
  { label: "Mobile Apps", href: "/services/mobile-apps" },
  { label: "Agentic AI Chatbots", href: "/services/agentic-ai-chatbots" },
  {
    label: "System Integration & Business Automation",
    href: "/services/integration-automation",
  },
  { label: "DevOps & Cloud", href: "/services/devops-cloud" },
  { label: "SEO & GEO", href: "/services/seo-optimization" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
];

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0a0a0a] text-white border-t border-white/10 flex flex-col">
      {/* Main Footer Section */}
      <div className="container-xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">

        {/* ================= MOBILE LAYOUT ================= */}
        <div className="md:hidden flex flex-col gap-6">

          {/* Brand */}
          <div className="flex flex-col items-start gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-decoration-none group"
              aria-label="Hardik Poudel — Home"
            >
              <img
                src="/sm-logo.svg"
                alt="Hardik Poudel — Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              />

              <span className="font-bold text-white text-lg tracking-tight">
                HARDIK<span className="text-[#aaed2e]">.</span>
              </span>
            </Link>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Full-stack developer delivering custom websites,
              web apps, mobile apps, and agentic AI solutions.
            </p>
          </div>

          {/* Navigation & Services */}
          <div className="grid grid-cols-2 gap-6 py-5 border-t border-b border-white/10">

            {/* Navigation */}
            <div className="min-w-0">
              <h4 className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#aaed2e]" />
                Navigation
              </h4>

              <ul className="space-y-2 p-0 m-0 list-none">
                {pageLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-gray-400 hover:text-[#aaed2e] transition-colors duration-200 block py-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="min-w-0">
              <h4 className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#aaed2e]" />
                Services
              </h4>

              <ul className="space-y-2 p-0 m-0 list-none">
                {serviceLinks.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="text-xs text-gray-400 hover:text-[#aaed2e] transition-colors duration-200 block py-0.5 leading-relaxed"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Location & Availability */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-gray-400 flex items-center gap-1.5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#aaed2e"
                strokeWidth="2"
                className="w-3 h-3 shrink-0"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>

              Texas, US
            </span>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#aaed2e]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#aaed2e] animate-pulse" />
              Available for hire
            </span>
          </div>
        </div>

        {/* ================= DESKTOP LAYOUT ================= */}
        <div className="hidden md:grid md:grid-cols-[1.5fr_0.8fr_1.2fr] gap-8 lg:gap-16 xl:gap-24">

          {/* Column 1 — Brand */}
          <div className="flex flex-col items-start min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-4 text-decoration-none group"
              aria-label="Hardik Poudel — Home"
            >
              <img
                src="/sm-logo.svg"
                alt="Hardik Poudel — Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              />

              <span className="font-bold text-white text-xl tracking-tight">
                HARDIK<span className="text-[#aaed2e]">.</span>
              </span>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm mb-6">
              Hardik Poudel delivers end-to-end digital solutions
              across web applications, AI platforms, enterprise
              integrations, APIs, automation, and cloud
              infrastructure. Hire me to build, connect, and
              scale your next software product.
            </p>

            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#aaed2e]">
              <span className="w-2 h-2 rounded-full bg-[#aaed2e] animate-pulse" />
              Available for new projects
            </span>
          </div>

          {/* Column 2 — Navigation */}
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>

            <ul className="space-y-2.5 p-0 m-0 list-none">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#aaed2e] transition-colors duration-200 block"
                  >
                    <TextRoll>{link.label}</TextRoll>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Services
            </h4>

            <ul className="space-y-2.5 p-0 m-0 list-none">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-gray-400 hover:text-[#aaed2e] transition-colors duration-200 block leading-relaxed"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ================= COPYRIGHT BAR ================= */}
      <div className="border-t border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="container-xl px-4 sm:px-6 lg:px-8 pt-5 pb-24 md:pb-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">

          <p className="text-xs text-gray-400 m-0">
            &copy; {currentYear}&nbsp;&nbsp;Hardik Poudel
            &mdash; All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="/about"
              className="text-xs text-gray-400 hover:text-[#aaed2e] transition-colors duration-200"
            >
              Privacy Policy
            </Link>

            <Link
              href="/contact"
              className="text-xs text-gray-400 hover:text-[#aaed2e] transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
