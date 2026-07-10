"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { type CaseStudyCard } from "@/types";

const cards: CaseStudyCard[] = [
  {
    company: "Framer",
    number: "01",
    tagline: "",
    image: "/images/case-framer.png",
    status: "coming-soon",
  },
  {
    company: "Sierra",
    number: "02",
    tagline: "Scaling craft, keeping the bar",
    image: "/images/case-sierra.png",
    status: "coming-soon",
  },
  {
    company: "Shopify",
    number: "03",
    tagline: "Growing as a designer",
    image: "/images/case-shopify.jpg",
    status: "coming-soon",
  },
  {
    company: "Notion",
    number: "04",
    tagline: "",
    image: "/images/case-notion.jpg",
    status: "coming-soon",
  },
  {
    company: "Stripe",
    number: "05",
    tagline: "Creating the conditions for adoption",
    image: "/images/case-stripe.png",
    status: "coming-soon",
  },
  {
    company: "Linear",
    number: "06",
    tagline: "",
    image: "/images/case-linear.png",
    status: "coming-soon",
  },
  {
    company: "Anthropic",
    number: "07",
    tagline: "When code is no longer the constraint",
    image: "/images/case-anthropic.png",
    status: "coming-soon",
  },
];

const CARD_WIDTH = 462; // 460px card + 2px gap

export function CaseStudiesSection() {
  const [offset, setOffset] = useState(0);
  const maxOffset = (cards.length - 4) * CARD_WIDTH;

  const prev = () => setOffset(Math.max(0, offset - CARD_WIDTH));
  const next = () => setOffset(Math.min(maxOffset, offset + CARD_WIDTH));

  return (
    <section className="bg-white border-t border-black pb-20">
      <div className="w-full">
        {/* Header */}
        <div className="flex flex-row justify-between items-start p-6">
          {/* Left: label + heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
          >
            <p className="text-[13px] font-mono uppercase tracking-[0.3px] text-black mb-3">
              VIDEO CASE STUDIES
            </p>
            <h1 className="text-[50px] font-medium tracking-[-2px] leading-[56px] text-black max-w-[600px]">
              Seven companies. Seven ways of navigating the same shift.
            </h1>
          </motion.div>

          {/* Right: arrow buttons */}
          <div className="flex flex-row gap-4 items-center mt-2">
            <button
              onClick={prev}
              disabled={offset === 0}
              aria-label="Previous"
              className="w-12 h-12 border border-black flex items-center justify-center text-[18px] cursor-pointer hover:bg-black hover:text-white transition-colors disabled:opacity-30"
            >
              ←
            </button>
            <button
              onClick={next}
              disabled={offset >= maxOffset}
              aria-label="Next"
              className="w-12 h-12 border border-black flex items-center justify-center text-[18px] cursor-pointer hover:bg-black hover:text-white transition-colors disabled:opacity-30"
            >
              →
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden w-full">
          <div
            className="flex flex-row transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {cards.map((card) => (
              <CaseStudyCardItem key={card.number} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface CaseStudyCardItemProps {
  card: CaseStudyCard;
}

function CaseStudyCardItem({ card }: CaseStudyCardItemProps) {
  return (
    <div className="group min-w-[460px] flex-shrink-0 mr-[2px]">
      {/* Image wrapper */}
      <div className="relative overflow-hidden w-full h-[333px]">
        <Image
          src={card.image}
          alt={card.company}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]"
          sizes="460px"
        />
        {card.status === "coming-soon" && (
          <span className="absolute top-3 left-3 bg-white text-black text-[12px] font-mono px-2 py-1">
            Coming soon
          </span>
        )}
      </div>

      {/* Accent bar */}
      <div className="h-1 w-full bg-brand-lavender" />

      {/* Company name */}
      <p className="text-[40px] font-medium tracking-[-1.6px] leading-[44px] text-black mt-4 px-0">
        {card.company}
      </p>

      {/* Tagline */}
      {card.tagline && (
        <p className="text-[16px] font-normal text-black mt-2">{card.tagline}</p>
      )}

      {/* Divider */}
      <hr className="border-t border-black mt-4" />

      {/* Notify link */}
      <a
        href="#"
        className="flex flex-row justify-between items-center pt-3 cursor-pointer"
      >
        <span className="text-[16px] font-medium text-black">Get notified</span>
        <span className="text-[16px] transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:translate-x-1">→</span>
      </a>
    </div>
  );
}
