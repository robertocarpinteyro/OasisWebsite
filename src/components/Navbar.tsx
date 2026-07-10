"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface DropdownItem {
  name: string;
  number: string;
}

const dropdownItems: DropdownItem[] = [
  { name: "Tools", number: "01" },
  { name: "Craft", number: "02" },
  { name: "Teams", number: "03" },
];

const SCROLL_THRESHOLD = 620;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <motion.div
      ref={navRef}
      className="fixed top-0 left-0 w-full h-[56px] z-50 bg-transparent"
      animate={{ y: isVisible ? 0 : -60, opacity: isVisible ? 1 : 0 }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
    >
      <nav className="relative w-full h-[56px] flex flex-row">
        {/* Logo */}
        <Link
          href="/"
          className="absolute left-0 top-0 w-[160px] h-[56px] bg-black flex items-center justify-center"
        >
          <span className="font-sans text-[18px] font-bold text-white tracking-[-0.54px]">
            <span className="font-bold">A</span>
            <span className="font-bold">ii</span>
            <span className="font-bold">D</span>
            <span className="font-medium"> 26</span>
          </span>
        </Link>

        {/* CTA — desktop only */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="hidden md:flex absolute left-[160px] top-0 h-[56px] w-[400px] bg-brand-orange items-center justify-start px-6 cursor-pointer border-0 outline-none"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span className="font-sans text-[18px] font-medium tracking-[-0.54px] text-black">
            Read the Report +
          </span>
        </button>

        {/* Right links — desktop only */}
        <div className="hidden md:flex absolute right-0 top-0 h-[56px] items-center gap-6 pr-6">
          <Link
            href="/about"
            className="font-sans text-[18px] font-medium tracking-[-0.54px] text-black hover:underline"
          >
            About +
          </Link>
          <Link
            href="/case-studies"
            className="font-sans text-[18px] font-medium tracking-[-0.54px] text-black hover:underline"
          >
            Case Studies +
          </Link>
        </div>

        {/* Mobile menu button — mobile only */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex md:hidden absolute right-0 top-0 h-[56px] w-[120px] bg-brand-orange items-center justify-center cursor-pointer border-0 outline-none"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span className="font-sans text-[18px] font-medium tracking-[-0.54px] text-black">
            Menu +
          </span>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute top-[56px] left-0 bg-brand-lavender w-[560px] max-w-full p-6 z-50">
            <div className="flex flex-col">
              {dropdownItems.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-row justify-between items-center py-3 border-b border-black/10 last:border-b-0"
                >
                  <span className="font-sans text-[24px] font-medium text-black">
                    {item.name}
                  </span>
                  <span className="font-mono text-[13px] text-black/50">
                    {item.number}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-mono text-[13px] uppercase text-black/50 mt-6 leading-snug">
              ©2026 DESIGNER FUND, FOUNDATION CAPITAL. ALL RIGHTS RESERVED
            </p>
          </div>
        )}
      </nav>
    </motion.div>
  );
}
