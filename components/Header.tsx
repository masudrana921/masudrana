"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#060e1a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        {/* Left Brand */}
        <a
          href="#home"
          onClick={() => setActiveNav("Home")}
          className="flex items-center gap-3"
        >
          <svg
            viewBox="0 0 44 30"
            fill="none"
            className="h-8 w-11 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M3 26V4h4.4l6.2 12.6L19.8 4H24v22h-4V12.2L15.1 22h-3L7.2 12.2V26H3Z"
              fill="#1e88ff"
            />
            <path
              d="M23.5 26V4h8.4c2.4 0 4.3.6 5.6 1.8 1.3 1.2 2 2.8 2 4.8 0 1.6-.4 3-1.3 4.1-.9 1.1-2.1 1.8-3.6 2.2L40.5 26h-4.7l-5.2-8.4h-3.1V26h-4Zm4-11.8h4.1c1.3 0 2.2-.3 2.9-.9.7-.6 1-1.4 1-2.5s-.3-1.9-1-2.4c-.7-.6-1.6-.8-2.9-.8h-4.1v6.6Z"
              fill="#e2e8f0"
            />
          </svg>

          <div className="leading-tight">
            <div className="text-base font-bold tracking-tight text-white">
              Masud <span className="text-[#1e88ff]">Rana</span>
            </div>
            <div className="text-[11px] font-medium text-slate-400">
              Full Stack Developer
            </div>
          </div>
        </a>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveNav(item.label)}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#3b9bff]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#1e88ff]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-[#1e88ff]/45 bg-[#0a182d] px-5 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(30,136,255,0.12)] transition hover:border-[#1e88ff] hover:bg-[#102442] md:inline-flex"
          >
            Hire Me
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 md:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#060e1a] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.label);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#1e88ff]/15 text-[#3b9bff]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#1e88ff]/45 bg-[#0a182d] px-5 py-2.5 text-sm font-medium text-white"
            >
              Hire Me
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
