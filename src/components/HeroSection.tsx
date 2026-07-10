"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const spring = { type: "spring" as const, duration: 0.5, bounce: 0.2 };

export function HeroSection() {
  const [showLoop, setShowLoop] = useState(false);

  return (
    <section className="relative w-full h-auto md:h-[889px] bg-white overflow-hidden">
      {/* Video strip */}
      <div className="absolute top-0 left-0 w-full h-[220px] md:h-[390px] overflow-hidden">
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            showLoop ? "opacity-0" : "opacity-100"
          }`}
          autoPlay
          muted
          playsInline
          onEnded={() => setShowLoop(true)}
        >
          <source src="/videos/hero-intro.webm" type="video/webm" />
        </video>
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            showLoop ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          playsInline
          loop
        >
          <source src="/videos/hero-loop.webm" type="video/webm" />
        </video>
      </div>

      {/* Text area */}
      <div className="relative md:absolute md:inset-0 mt-[220px] md:mt-0">
        {/* Subtitle */}
        <motion.p
          className="absolute top-[410px] left-6 text-[20px] font-normal tracking-[-0.2px] leading-[24px] text-black max-w-[280px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
        >
          How designers are evolving their tools, craft, and teams with AI
        </motion.p>

        {/* H1 */}
        <motion.h1
          className="absolute top-[220px] left-6 right-6 text-[60px] tracking-[-3.6px] leading-[57px] font-medium text-black md:top-[410px] md:left-[45%] md:right-6 md:text-[120px] md:tracking-[-7.2px] md:leading-[114px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.05 }}
        >
          AI in Design Report 2026
        </motion.h1>

        {/* Byline */}
        <motion.p
          className="absolute bottom-[-120px] left-6 text-[13px] font-medium uppercase tracking-[-0.48px] text-black md:bottom-[60px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...spring, delay: 0.25 }}
        >
          BY DESIGNER FUND IN PARTNERSHIP WITH FOUNDATION CAPITAL
        </motion.p>

        {/* Scroll CTA */}
        <motion.div
          className="absolute bottom-[-160px] left-1/2 -translate-x-1/2 flex items-center gap-2 text-[18px] font-medium tracking-[-0.54px] text-black md:bottom-[60px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...spring, delay: 0.3 }}
        >
          Scroll to read ↓
        </motion.div>
      </div>
    </section>
  );
}
