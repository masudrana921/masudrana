"use client";

import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

const messages = [
  "👋 Hi! Need help? Chat with me",
  "🚀 Let's discuss your next big project!",
  "💻 Available now for freelance & contracts",
];

export default function WhatsAppWidget() {
  const [currentMsgIndex, setCurrentMsgIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out effect start
      setFade(false);
      
      setTimeout(() => {
        setCurrentMsgIndex((prevIndex) => (prevIndex + 1) % messages.length);
        // Fade in effect start
        setFade(true);
      }, 300); // fade out duration

    }, 4000); // Protite msg 4 second thakbe

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 select-none">
      {/* Premium Message Bubble */}
      <div
        className={`bg-[#0d1626] border border-cyan-500/30 text-gray-200 px-4 py-2.5 rounded-xl shadow-xl text-xs md:text-sm font-medium tracking-wide transition-all duration-300 max-w-[240px] md:max-w-xs text-center md:text-left backdrop-blur-md shadow-cyan-500/5
          ${fade ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-95"}
        `}
      >
        <span className="relative flex h-2 w-2 mb-1.5 justify-end lg:justify-start">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        {messages[currentMsgIndex]}
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/8801709619193?text=Hello%20Masud,%20I%20visited%20your%20portfolio%20and%20want%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative bg-[#25D366] p-4 rounded-full shadow-lg hover:scale-110 transition-all duration-300 shadow-emerald-500/20 hover:shadow-emerald-500/40"
      >
        {/* Button ambient pulse background */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full blur-md opacity-0 group-hover:opacity-40 transition-all duration-300"></div>
        <FaWhatsapp className="text-white text-2xl md:text-3xl relative z-10" />
      </a>
    </div>
  );
}