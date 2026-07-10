"use client";

import { motion } from "framer-motion";
import type { Chapter } from "@/types";

export interface ChapterSectionProps {
  chapter: Chapter;
}

// Exact values extracted from the Framer site's appear animation config
const slideIn = {
  initial: { x: -610 },
  whileInView: { x: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: {
    type: "tween" as const,
    duration: 0.5,
    delay: 0.2,
    ease: [0.44, 0, 0.37, 1] as [number, number, number, number],
  },
};

export function ChapterSection({ chapter }: ChapterSectionProps) {
  const bgClass =
    ({
      "rgb(254, 113, 65)": "bg-brand-orange",
      "rgb(205, 171, 254)": "bg-brand-lavender",
      "rgb(209, 221, 211)": "bg-brand-sage",
    } as Record<string, string>)[chapter.bgColor] ?? "bg-white";

  return (
    <motion.section
      className={`w-full border-t border-black flex flex-col md:flex-row ${bgClass} md:h-[889px]`}
      {...slideIn}
    >
      {/* Left column — video */}
      <div className="w-full md:w-[45%] h-[260px] md:h-full overflow-hidden relative">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          playsInline
          loop
          src={chapter.videoSrc}
        />
      </div>

      {/* Right column — content */}
      <div className="w-full md:w-[55%] flex flex-col justify-between p-8 md:p-12 md:pl-16">
        {/* Header row: title + chapter word */}
        <div className="flex flex-row justify-between items-start">
          <h2 className="text-[40px] font-medium tracking-[-1.6px] leading-[44px] text-black max-w-[480px]">
            {chapter.title}
          </h2>
          <span className="text-[60px] md:text-[120px] font-medium tracking-[-7.2px] leading-[114px] text-black shrink-0 ml-4">
            {chapter.number}
          </span>
        </div>

        {/* Description */}
        <p className="text-[20px] font-normal tracking-[-0.2px] leading-[28px] text-black">
          {chapter.description}
        </p>

        {/* Topics list */}
        <div>
          <p className="text-[13px] font-mono uppercase tracking-[0.3px] text-black mb-4">
            IN THIS CHAPTER, WE&apos;LL COVER:
          </p>
          <ul className="list-none p-0 m-0">
            {chapter.items.map((item) => (
              <li
                key={item.text}
                className="text-[20px] font-normal tracking-[-0.2px] text-black border-b border-black/20 py-3"
              >
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <a
          href={chapter.ctaHref}
          className="w-full flex flex-row justify-between items-center bg-black text-white px-6 py-5 text-[20px] font-medium tracking-[-0.4px] no-underline"
        >
          <span>{chapter.ctaText}</span>
          <span>&rarr;</span>
        </a>
      </div>
    </motion.section>
  );
}

// ── Chapter data constants ────────────────────────────────────────────────────

export const toolsChapter: Chapter = {
  number: "Tools",
  title: "The great toolstack shakeup",
  description:
    "AI usage has surged, but the toolstack is still in flux. Designers are using double the number of off-the-shelf tools than they did in 2025, and they're building custom software with AI that matches how they like to work. As everyone rushes to keep up with new releases, reliable output quality remains the largest area for improvement.",
  items: [
    { text: "The most-used AI design tools" },
    { text: "The toolstack that's multiplying" },
    { text: "What makes tools stick (+ why many don't)" },
    { text: "Designers as builders of their own tools" },
    { text: "Tool fatigue and the pressure to keep up" },
  ],
  ctaText: "Read the Tools Chapter",
  ctaHref: "#tools",
  bgColor: "rgb(254, 113, 65)",
  videoSrc: "/videos/chapter-tools.webm",
};

export const craftChapter: Chapter = {
  number: "Craft",
  title: "Craft in the age of infinite output",
  description:
    "Everyone is shipping faster. But is speed good for craft? AI has unlocked a new gear for designers: they're ideating faster, prototyping more, and learning to code. Half of respondents have pushed AI-generated code to production. At the same time, we hear concerns about craft atrophy and the loneliness of designing alongside AI instead of teammates.",
  items: [
    { text: "Coding as a core design skill" },
    { text: "Prototyping as a default output" },
    { text: "The tension between speed and quality" },
    { text: "Preserving judgment and taste" },
    { text: "The trend toward designers as builders" },
  ],
  ctaText: "Read the Craft Chapter",
  ctaHref: "#craft",
  bgColor: "rgb(205, 171, 254)",
  videoSrc: "/videos/chapter-craft.webm",
};

export const teamsChapter: Chapter = {
  number: "Teams",
  title: "Redesigning the design org",
  description:
    "AI gave designers new powers. Now organizations need to adapt. Roles are blurring as designers take on PM and engineering work, and vice versa. Hiring managers want AI fluency alongside a high bar for craft, vision, and storytelling. But few companies have updated performance reviews, team structures, or hiring practices to match how the work has changed.",
  items: [
    { text: "How companies support AI adoption" },
    { text: "Blurring of design, PM, and engineering" },
    { text: "The messy nature of collaboration" },
    { text: "Changing expectations and company policy" },
    { text: "What hiring managers are now looking for" },
  ],
  ctaText: "Read the Teams Chapter",
  ctaHref: "#teams",
  bgColor: "rgb(209, 221, 211)",
  videoSrc: "/videos/chapter-teams.webm",
};
