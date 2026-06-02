"use client";

import { motion } from "framer-motion";
import {
  Server,
  Code2,
  Database,
  Rocket,
} from "lucide-react";

const skills = [
  {
    title: "Backend",
    icon: Server,
    items: [
      ["Python", "Py", 88, "from-cyan-300 to-yellow-300"],
      ["Django", "dj", 89, "from-emerald-400 to-green-500"],
      ["Django REST Framework", "DRF", 90, "from-zinc-100 to-zinc-500"],
      ["REST API", "API", 91, "from-cyan-400 to-blue-500"],
      ["Authentication", "Au", 92, "from-yellow-400 to-orange-500"],
      ["JWT", "JWT", 93, "from-purple-400 to-cyan-300"],
      ["Celery", "Ce", 94, "from-lime-300 to-emerald-500"],
    ],
  },
  {
    title: "Frontend",
    icon: Code2,
    items: [
      ["React.js", "Re", 89, "from-cyan-400 to-blue-500"],
      ["Next.js", "N", 90, "from-white to-zinc-500"],
      ["Vue.js", "V", 91, "from-emerald-400 to-teal-500"],
      ["JavaScript", "JS", 92, "from-yellow-300 to-yellow-500"],
      ["TypeScript", "TS", 93, "from-blue-400 to-indigo-500"],
      ["HTML5", "H5", 94, "from-orange-400 to-red-500"],
      ["CSS3", "C3", 95, "from-cyan-400 to-blue-600"],
    ],
  },
  {
    title: "Database",
    icon: Database,
    items: [
      ["SQL", "SQL", 90, "from-violet-400 to-purple-600"],
      ["PostgreSQL", "PG", 91, "from-blue-300 to-blue-600"],
      ["MySQL", "MY", 92, "from-yellow-200 to-blue-500"],
      ["SQLite", "Lite", 93, "from-cyan-300 to-cyan-500"],
    ],
  },
  {
    title: "DevOps & Deployment",
    icon: Rocket,
    items: [
      ["Ubuntu Server", "Ub", 91, "from-orange-400 to-red-600"],
      ["VPS Deployment", "VPS", 92, "from-violet-400 to-purple-600"],
      ["Docker", "Do", 93, "from-cyan-400 to-blue-500"],
      ["Nginx", "Nx", 94, "from-emerald-400 to-green-600"],
      ["Caddy", "Ca", 95, "from-cyan-300 to-indigo-500"],
      ["CI/CD", "CI", 96, "from-pink-400 to-purple-500"],
      ["Git & GitHub", "Git", 97, "from-orange-400 to-zinc-600"],
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="relative overflow-hidden bg-[#1a0a2e] py-20 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7c3aed25,transparent_35%),radial-gradient(circle_at_bottom_right,#06b6d420,transparent_35%)]" />

      <div className="relative mx-auto max-w-8xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.4em] text-violet-400">
            Skills & Technologies
          </p>

          <h2 className="text-4xl font-extrabold md:text-5xl">
            Technologies I{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Work With
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className="group rounded-2xl border border-white/10 bg-[#2d1155]/90 p-4 shadow-2xl backdrop-blur-sm hover:border-violet-500/40"
              >
                {/* Card Header */}
                <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
                  <Icon className="h-6 w-6 text-violet-400" />
                  <h3 className="text-lg font-semibold">
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.items.map(
                    ([name, short, value, color]) => (
                      <div key={name as string}>
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br ${color} text-[11px] font-bold text-black`}
                            >
                              {short}
                            </span>

                            <span className="text-sm font-medium text-slate-100">
                              {name}
                            </span>
                          </div>

                          <span className="text-sm font-semibold text-cyan-300">
                            {value}%
                          </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-700/70">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${value}%`,
                            }}
                            transition={{
                              duration: 1,
                              ease: "easeOut",
                            }}
                            viewport={{ once: true }}
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-400 to-cyan-400"
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}