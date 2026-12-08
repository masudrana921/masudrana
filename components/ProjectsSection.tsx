"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    domain: "10MINUTEPROGRAM.NET",
    title: "10minuteprogram.net",
    description: "Educational platform with course flows, dashboards, and scalable backend services.",
    tag: "EDUCATION",
    image: "/image/ab.png", // Ensure correct path in public folder
    tech: ["Django", "Python", "PostgreSQL"],
    liveUrl: "https://10minuteprogram.net",
    githubUrl: "#",
  },
  {
    domain: "COURSEMEISTER.COM",
    title: "coursemeister.com",
    description: "Course learning platform with modern frontend, enrollment journeys, and admin tools.",
    tag: "LMS",
    image: "/image/image2.png",
    tech: ["Django", "React", "PostgreSQL"],
    liveUrl: "https://coursemeister.com",
    githubUrl: "#",
  },
  {
    domain: "APOLLOSCRAPERS.COM",
    title: "apolloscrapers.com",
    description: "Lead export SaaS to turn Apollo people, company, and mobile searches into clean CSV files.",
    tag: "SAAS",
    image: "/image/apolloscrapers.png",
    tech: ["Next.js", "Python", "PostgreSQL"],
    liveUrl: "https://apolloscrapers.com",
    githubUrl: "#",
  },
  {
    domain: "MAPSDADDY.COM",
    title: "mapsdaddy.com",
    description: "Google Maps lead scraper and contact enrichment platform with CSV and Excel export.",
    tag: "LEAD GEN",
    image: "/image/mapsdaddy.png",
    tech: ["Next.js", "Python", "API"],
    liveUrl: "https://mapsdaddy.com",
    githubUrl: "#",
  },
  {
    domain: "FAMHENNA.SHOP",
    title: "famhenna.shop",
    description: "E-commerce storefront optimized for product discovery, checkout, and conversion.",
    tag: "E-COMMERCE",
    image: "/image/image1.png",
    tech: ["Django", "React", "Tailwind"],
    liveUrl: "https://famhenna.shop",
    githubUrl: "#",
  },
];

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-[#071125] py-14 text-white">
      {/* Background core gradient */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,#1e293b40_0%,transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-[1530px] px-6 lg:px-10">

        {/* Header Section */}
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.3em] text-indigo-400">
              Featured Projects
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl lg:text-4xl">
              Some Of My <span className="bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">Recent Work</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="self-start cursor-pointer rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white active:scale-95"
          >
            {showAll ? "Show Featured (4)" : "View All Projects"}
          </button>
        </div>

        {/* 4-Column Featured Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.domain}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1626] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] transition-all duration-300 hover:border-white/20"
            >
              {/* Browser Window Header */}
              <div className="flex items-center gap-2 bg-[#0a101d] px-4 py-3 border-b border-white/5">
                {/* Window Control Mac Dots */}
                <div className="flex gap-1.5 shrink-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                </div>
                {/* Domain Header Text */}
                <div className="flex-1 text-center text-[10px] font-mono font-semibold tracking-[0.2em] text-slate-400 select-none pr-6">
                  {project.domain}
                </div>
              </div>

              {/* Image & Badge Overlay Section */}
              <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-[#070d19]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  priority={index < 4}
                  className="object-cover object-[center_top] opacity-95 transition-transform duration-500 hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1626]/20 via-transparent to-transparent pointer-events-none" />

                <span className="absolute bottom-4 left-4 z-20 rounded-full bg-[#e2e8f0] px-3.5 py-1 text-[9px] font-black tracking-[0.15em] text-black uppercase shadow-md select-none">
                  {project.tag}
                </span>
              </div>

              {/* Content Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold tracking-tight text-white mb-2.5">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400 mb-5 min-h-[44px] line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-cyan-500/10 bg-[#122133] px-3.5 py-1 text-xs font-medium text-cyan-400 tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action CTA Buttons */}
                <div className="mt-auto grid grid-cols-2 gap-3.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 py-2.5 text-xs font-bold text-white shadow-[0_4px_15px_rgba(99,102,241,0.25)] transition-all hover:opacity-95 active:scale-[0.98]"
                  >
                    Live Demo <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#162032] py-2.5 text-xs font-semibold text-slate-300 transition-all hover:bg-white/5 hover:text-white active:scale-[0.98]"
                  >
                    GitHub <Code2 className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}