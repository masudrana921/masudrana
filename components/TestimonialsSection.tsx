"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Founder & CEO",
    company: "TechFlow SaaS",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80", // replace with local or dynamic image path
    rating: 5,
    feedback:
      "Working together was an absolute game-changer for our platform. The full-stack expertise delivered not only a lightning-fast Next.js frontend but also a highly optimized Django API that scaled flawlessly during our product launch.",
  },
  {
    name: "Sarah Jenkins",
    role: "Product Manager",
    company: "EduSphere",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    feedback:
      "The dedication to clean code and pixel-perfect UI execution is rare. Our new learning management application feels premium, works smoothly on mobile, and the server architecture was deployed flawlessly with zero downtime.",
  },
  {
    name: "David Chen",
    role: "CTO",
    company: "Nexus Automation",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    feedback:
      "Exceptional DevOps and backend infrastructure engineering. The Docker containerization, custom reverse-proxy setups, and background task queues handle huge amounts of Webhook data perfectly. Highly recommended!",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[#071125] py-24 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom,#1e293b35_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-10">
        
        {/* Section Header - Left-aligned to match your Timeline/Projects */}
        <div className="mb-16 text-left">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.35em] text-indigo-400">
            Client Reviews
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            What Clients <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Say About Me</span>
          </h2>
        </div>

        {/* 3-Column Testimonial Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-[#0d1527] p-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-cyan-500/20"
            >
              {/* Top Quote & Rating Row */}
              <div className="mb-6 flex items-center justify-between">
                {/* 5 Stars */}
                <div className="flex gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                {/* Minimalist Quote Icon */}
                <Quote className="h-8 w-8 text-indigo-500/20" />
              </div>

              {/* Feedback Message */}
              <p className="flex-1 text-sm leading-relaxed text-slate-300/90 italic">
                "{item.feedback}"
              </p>

              {/* Separator Line */}
              <div className="my-6 h-[1px] w-full bg-white/5" />

              {/* Client Profile Section */}
              <div className="flex items-center gap-3.5">
                {/* Avatar */}
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/10 bg-slate-800">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                {/* Info */}
                <div>
                  <h4 className="text-sm font-bold tracking-wide text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {item.role}, <span className="text-cyan-400 font-medium">{item.company}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}