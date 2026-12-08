"use client";
import NextImage from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { FaEnvelope, FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import Header from "@/components/Header";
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
    <main className="min-h-screen bg-[#050b14] text-white">
      <Header />

      <section
        id="home"
        className="relative overflow-hidden border-b border-white/10 bg-[#050b14]"
      >
        {/* Atmospheric background glow */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_48%,rgba(19,86,184,0.34),rgba(10,43,95,0.14)_42%,transparent_68%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid items-center gap-10 pt-12 lg:grid-cols-12 lg:gap-6 lg:pt-8">
            {/* Left Content */}
            <div className="pb-6 text-center lg:col-span-6 lg:py-20 lg:text-left">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-300">
                <span aria-hidden="true">👋</span>
                <span>Hello, I&apos;m</span>
              </p>

              <h1 className="mt-3 text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">
                Masud <span className="text-[#1e88ff]">Rana</span>
              </h1>

              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Full Stack Developer
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300/85 sm:text-base lg:mx-0">
                I build modern, fast and scalable web applications using React &amp;
                Python (Django). Turning ideas into real products.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1677ff] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(22,119,255,0.35)] transition hover:bg-[#2a86ff]"
                >
                  View My Projects
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={downloadCV}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.09]"
                >
                  Download CV
                  <Download className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
                <a
                  href="https://github.com/masudrana921"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-slate-200 transition hover:text-[#1e88ff]"
                >
                  <FaGithub size={22} />
                </a>

                <a
                  href="https://www.linkedin.com/in/masudranahc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-slate-200 transition hover:text-[#1e88ff]"
                >
                  <FaLinkedin size={22} />
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61584190781950"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-slate-200 transition hover:text-[#1e88ff]"
                >
                  <FaFacebook size={22} />
                </a>

                <a
                  href="mailto:masud921@gmail.com"
                  aria-label="Email"
                  className="text-slate-200 transition hover:text-[#1e88ff]"
                >
                  <FaEnvelope size={22} />
                </a>
              </div>
            </div>

            {/* Right Portrait + Handwritten Tagline */}
            <div className="relative flex items-end justify-center self-end lg:col-span-6 lg:justify-end">
              <div className="relative flex w-full max-w-[480px] items-end justify-center lg:pr-16">
                {/* Soft blue backlight behind portrait */}
                <div
                  className="pointer-events-none absolute bottom-6 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#1677ff]/25 blur-3xl"
                  aria-hidden="true"
                />

                {/* Portrait */}
                <div className="relative aspect-[4/5] w-[300px] sm:w-[360px] lg:w-[400px]">
                  <NextImage
                    src="/image/masud.jpeg"
                    alt="Masud Rana"
                    fill
                    priority
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 400px"
                    className="object-cover object-top"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 68% 90% at 50% 58%, black 58%, transparent 98%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 68% 90% at 50% 58%, black 58%, transparent 98%)",
                    }}
                  />
                </div>

                {/* Handwritten Code / Build / Grow accent */}
                <div
                  className="pointer-events-none absolute right-1 top-[44%] z-20 hidden -translate-y-1/2 -rotate-6 select-none sm:block"
                  aria-hidden="true"
                >
                  <div className="font-handwriting text-3xl leading-[1.05] tracking-wide lg:text-[2.35rem]">
                    <span className="block text-[#58a6ff]">Code</span>
                    <span className="block text-white">Build</span>
                    <span className="block text-white">Grow</span>
                  </div>
                  <svg
                    viewBox="0 0 110 18"
                    fill="none"
                    className="mt-1 h-4 w-24 text-[#1e88ff]"
                  >
                    <path
                      d="M4 13C34 5 76 3 106 7"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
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
