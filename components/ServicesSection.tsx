"use client";

import { Zap } from "lucide-react";

// Service list with dynamic subtitles
const services = [
  {
    title: "Full Stack Web Development",
    subtitle: "End-to-end robust web applications built for scale and high traffic."
  },
  {
    title: "Django Backend Development",
    subtitle: "Secure, reliable, and enterprise-grade server-side architecture."
  },
  {
    title: "REST API Development",
    subtitle: "Highly-optimized, clean, and well-documented API endpoints."
  },
  {
    title: "Next.js Frontend Development",
    subtitle: "Blazing fast, SEO-friendly premium user interfaces with modern tech."
  },
  {
    title: "VPS Deployment",
    subtitle: "Production server provisioning, configuration, and secure launching."
  },
  {
    title: "Docker Setup",
    subtitle: "Containerized environments ensuring consistency across dev & prod."
  },
  {
    title: "Server Optimization",
    subtitle: "Tuning server configurations for maximum speed and lowest latency."
  },
  {
    title: "CI/CD Pipeline Setup",
    subtitle: "Automated testing and deployment workflows for seamless shipping."
  },
  {
    title: "Database Design",
    subtitle: "Relational & non-relational structural design optimized for queries."
  },
  {
    title: "Bug Fixing & Performance Optimization",
    subtitle: "Identifying bottlenecks, refactoring code, and boosting core vitals."
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#071125] py-12 md:py-16"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e293b30_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-8xl px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em] text-violet-400">
            SERVICES
          </p>

          <h2 className="max-w-3xl text-2xl font-extrabold leading-tight text-white md:text-4xl lg:text-5xl">
            Premium Development Services For{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Modern Teams
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, index) => (
            <div
              key={index}
              className="group flex flex-col justify-between rounded-2xl border border-white/5 bg-gradient-to-b from-[#0d1626] to-[#09101d] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-500/5"
            >
              <div>
                {/* Icon */}
                <div className="mb-4">
                  <Zap className="h-5 w-5 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold leading-snug text-white mb-2">
                  {service.title}
                </h3>
              </div>

              {/* Subtitle */}
              <p className="text-xs leading-relaxed text-gray-400 line-clamp-3">
                {service.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}