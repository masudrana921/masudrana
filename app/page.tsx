"use client";
import NextImage from "next/image";
import { TypeAnimation } from "react-type-animation";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import TimelineSection from "@/components/TimelineSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FooterSeaction from "@/components/FooterSeaction";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import CVDocument from "@/components/CVDocument";
import { pdf } from "@react-pdf/renderer";



export default function Home() {
  const downloadCV = async () => {
    try {
      const blob = await pdf(<CVDocument />).toBlob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = "Masud-Hossain-CV.pdf";
      link.click();

      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
      console.error("CV download failed:", error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section id="home" className="container mx-auto px-6 lg:px-20 py-20 bg-slate-900">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <h3 className="text-lg text-cyan-400 mb-3">
              Hello, I&apos;m
            </h3>

            <h1 className="text-5xl md:text-6xl font-bold mb-5">
              Masud Rana
            </h1>

            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Next.js Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Python Developer",
                2000,
                "Django Developer",
                2000,
                "Django Rest Framework Developer",
                2000,
                "Flask Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-2xl md:text-4xl font-semibold text-cyan-400"
            />

            <p className="mt-6 text-gray-400 max-w-xl">
              I create modern, responsive and high-performance web
              applications using React, Next.js and modern web
              technologies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#contact" className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition">
                Hire Me
              </a>

              <button
                type="button"
                onClick={downloadCV}
                className="cursor-pointer px-6 py-3 border border-cyan-500 hover:bg-cyan-500 rounded-lg font-semibold transition"
              >
                Download CV
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-30 rounded-full"></div>

              <div className="relative z-10 w-[350px] h-[350px] rounded-full overflow-hidden border-4 border-cyan-500">
                <NextImage
                  src="/image/ed.jpeg"
                  alt="Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      <section
        id="about"
        className="relative overflow-hidden bg-[#07163d] py-12 text-white" // py-24 থেকে কমিয়ে py-12 করা হয়েছে
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7c3aed35,transparent_35%),radial-gradient(circle_at_bottom_right,#06b6d425,transparent_35%)]" />

        <div className="container relative mx-auto px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-2"> {/* gap-16 থেকে কমিয়ে gap-8 করা হয়েছে */}

            {/* Left Content */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400"> {/* text-sm থেকে text-xs */}
                About Me
              </span>

              <h2 className="mt-3 text-xl md:text-2xl lg:text-3xl font-bold leading-tight"> {/* হেডিং সাইজ এবং মার্জিন কমানো হয়েছে */}
                Building Digital Solutions That <br className="hidden md:block" />
                Make{" "}
                <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                  Impact
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300"> {/* mt-10 থেকে mt-4 এবং text-lg থেকে text-sm */}
                I&apos;m a passionate Full Stack Web Developer with 3+ years of experience
                building modern, scalable, and high-performance web applications for
                real-world businesses.
              </p>

              <div className="mt-6 space-y-3"> {/* mt-10 এবং space-y-5 কমানো হয়েছে */}
                {[
                  "50+ completed projects for clients worldwide",
                  "Strong experience in both frontend & backend development",
                  "Experience with scalable deployment systems",
                  "Passionate about clean code and performance optimization",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400 text-xs font-bold text-emerald-400">
                      ✓
                    </span>
                    <p className="text-sm text-slate-300">{item}</p> {/* text-base থেকে text-sm */}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Cards */}
            <div className="grid gap-4 sm:grid-cols-2"> {/* gap-6 থেকে কমিয়ে gap-4 করা হয়েছে */}

              {/* Card 1 */}
              <div className="rounded-2xl border border-white/10 bg-[#1b2b5c]/80 p-5 shadow-lg"> {/* rounded-3xl থেকে rounded-2xl এবং p-9 থেকে p-5 */}
                <div className="mb-3 text-2xl text-cyan-400">💼</div> {/* mb-8 এবং text-4xl কমানো হয়েছে */}
                <h3 className="text-3xl font-extrabold">50+</h3> {/* text-5xl থেকে text-3xl */}
                <p className="mt-1 text-sm text-slate-400">Projects Completed</p> {/* text-lg থেকে text-sm */}
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl border border-white/10 bg-[#1b2b5c]/80 p-5 shadow-lg">
                <div className="mb-3 text-2xl text-cyan-400">📅</div>
                <h3 className="text-3xl font-extrabold">3+</h3>
                <p className="mt-1 text-sm text-slate-400">Years Experience</p>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl border border-cyan-400/40 bg-[#1b2b5c]/80 p-5 shadow-lg shadow-cyan-500/5">
                <div className="mb-3 text-2xl text-cyan-400">👥</div>
                <h3 className="text-3xl font-extrabold">20+</h3>
                <p className="mt-1 text-sm text-slate-400">Happy Clients</p>
              </div>

              {/* Card 4 */}
              <div className="rounded-2xl border border-white/10 bg-[#1b2b5c]/80 p-5 shadow-lg">
                <div className="mb-3 text-2xl text-cyan-400">{"</>"}</div>
                <h3 className="text-3xl font-extrabold">10+</h3>
                <p className="mt-1 text-sm text-slate-400">Technologies</p>
              </div>

            </div>

          </div>
        </div>
      </section>

      <section id="skills">
        <SkillsSection />
      </section>

      <section id="projects">
        <ProjectsSection />
      </section>

      <section id="experience">
        <TimelineSection />
      </section>

      <section id="services">
        <ServicesSection />
      </section>

      <section id="testimonials">
        <TestimonialsSection />
      </section>

      <section id="contact">
        <ContactSection />
      </section>

      <section id="footer">
        <FooterSeaction />
      </section>

      <WhatsAppWidget />
    </main>
  );
}
