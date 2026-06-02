"use client";
import { FaGithub } from "react-icons/fa";

import {
  Mail,
  ArrowUpRight,
} from "lucide-react";

import {
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaTwitch,
  FaTiktok,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-[#071125] text-white">
            {/* Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e293b30_0%,transparent_70%)]" />

            <div className="relative z-10 mx-auto max-w-8xl px-6 py-10">
                <div className="grid gap-10 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-extrabold">
                            Masud{" "}
                            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
                                Rana
                            </span>
                        </h2>

                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                            Full Stack Developer specializing in Next.js, Django,
                            API Development, DevOps and SaaS applications.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-sm text-slate-400">
                            <li>
                                <a
                                    href="#home"
                                    className="transition hover:text-cyan-400"
                                >
                                    Home
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#services"
                                    className="transition hover:text-cyan-400"
                                >
                                    Services
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#experience"
                                    className="transition hover:text-cyan-400"
                                >
                                    Experience
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#contact"
                                    className="transition hover:text-cyan-400"
                                >
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">
                            Connect
                        </h3>

                        <div className="flex gap-3">

                            <a
                                href="https://www.linkedin.com/in/masudranahc/"
                                target="_blank"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:border-cyan-400 hover:text-cyan-400"
                            >
                                <FaLinkedin size={18} />
                            </a>

                            <a
                                href="https://www.facebook.com/profile.php?id=61584190781950"
                                target="_blank"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:border-cyan-400 hover:text-cyan-400"
                            >
                                <FaFacebook size={18} />
                            </a>

                            <a
                                href="mailto:masud921.msl@gmail.com"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:border-cyan-400 hover:text-cyan-400"
                            >
                                <Mail size={18} />
                            </a>
                        </div>

                        <a
                            href="#contact"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-400"
                        >
                            Let's work together
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} Masud Rana. All rights
                        reserved.
                    </p>

                    <p>
                        Built with Next.js • Tailwind CSS • TypeScript
                    </p>
                </div>
            </div>
        </footer>
    );
}