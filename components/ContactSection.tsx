"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MessageCircle, Code2, Globe2, Send } from "lucide-react";


const contacts = [
  {
    label: "Email",
    value: "masud921@gmail.com",
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "01709619193",
    icon: MessageCircle,
  },
  {
    label: "GitHub",
    value: "github.com/masudrana921",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/masudranahc/",
    icon: Globe2,
  },
];

export default function ContactSection() {
  const form = useRef(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  const currentForm = e.currentTarget;

  emailjs
    .sendForm(
      "service_w2v5oyr",
      "template_p8ojpcs",
      currentForm,
      {
        publicKey: "lUulvYXUT7cfbelyx",
      }
    )
    .then(() => {
      alert("Message sent successfully!");
      currentForm.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      alert(error?.text || "Failed to send message!");
    })
    .finally(() => {
      setLoading(false);
    });
};

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-y border-white/10 bg-[#071125] py-16 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e293b35_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto grid max-w-8xl gap-8 px-4 md:grid-cols-2 md:px-6">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-violet-400">
            CONTACT
          </p>

          <h2 className="mb-10 text-3xl font-extrabold leading-tight md:text-4xl">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Excellent
            </span>
          </h2>

          <div className="space-y-4">
            {contacts.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#0d1626] to-[#101525] p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                    <Icon className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="break-all font-bold text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="rounded-2xl border border-white/10 bg-[#0d1324] p-6 md:p-8"
        >
          <div className="mb-5">
            <label className="mb-2 block text-sm font-bold text-white">
              Name
            </label>
            <input
              type="text"
              name="user_name"
              placeholder="Your name"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-cyan-400"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-bold text-white">
              Email
            </label>
            <input
              type="email"
              name="user_email"
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-cyan-400"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-bold text-white">
              Message
            </label>
            <textarea
              rows={5}
              name="message"
              placeholder="Tell me about your project"
              required
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}