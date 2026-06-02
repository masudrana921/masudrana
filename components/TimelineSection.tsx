"use client";

import { motion } from "framer-motion";
import { Layers, Server, Rocket, Cpu } from "lucide-react";

const timelineData = [
  {
    title: "Full Stack Development",
    description:
      "Building responsive frontend interfaces using Next.js/React and integrating them seamlessly with robust backend architectures.",
    icon: Layers,
  },
  {
    title: "Backend API Development",
    description:
      "Designing scalable RESTful APIs, secure authentication systems, and background task processing using Django and Python.",
    icon: Server,
  },
  {
    title: "DevOps & Server Deployment",
    description:
      "Configuring VPS servers, Docker, Nginx/Caddy, and CI/CD pipelines for production deployment.",
    icon: Rocket,
  },
  {
    title: "SaaS Application Development",
    description:
      "Developing production-ready SaaS platforms with multitenancy, dashboards, and optimized databases.",
    icon: Cpu,
  },
];

export default function TimelineSection() {
  return (
    <section className="relative overflow-hidden bg-[#071125] py-24 text-white">
      {/* Background radial vibe */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1e293b40_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-10">
        
        {/* Header Section - Aligned perfectly to the left side of the grid */}
        <div className="mb-20 text-left">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.35em] text-indigo-400">
            My Expertise
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            Development{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
        </div>

        {/* Timeline Structure */}
        <div className="relative">
          {/* Desktop Center Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[1px] -translate-x-1/2 bg-gradient-to-b from-indigo-500/50 via-cyan-500/50 to-transparent md:block" />

          {/* Mobile Left Line */}
          <div className="absolute left-5 top-0 h-full w-[1px] bg-gradient-to-b from-cyan-500/40 via-indigo-500/20 to-transparent md:hidden" />

          <div className="space-y-12">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Desktop Center Dot Overlay */}
                  <div className="absolute left-1/2 top-4 z-20 hidden -translate-x-1/2 md:flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090f1c] shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 hover:border-cyan-500/40">
                      <Icon className="h-4 w-4 text-cyan-400" />
                    </div>
                  </div>

                  {/* Mobile Left Dot Overlay */}
                  <div className="absolute left-0 top-4 z-20 flex md:hidden">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090f1c]">
                      <Icon className="h-4 w-4 text-cyan-400" />
                    </div>
                  </div>

                  {/* Premium SaaS Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className={`ml-14 w-auto rounded-2xl border border-white/5 bg-[#0d1527] p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-cyan-500/30 md:ml-0 md:w-[46%] ${
                      isLeft ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    {/* Compact Step Identifier */}
                    <div className={`flex items-center gap-2 mb-3 ${isLeft ? "md:justify-end" : "md:justify-start"}`}>
                      <span className="rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-bold text-cyan-400">
                        STAGE {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400 md:text-sm">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}