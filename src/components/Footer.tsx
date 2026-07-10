import Image from "next/image";
import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";

const reportPartners = [
  "Anthropic",
  "Framer",
  "Stripe",
  "Sierra",
  "Notion",
  "Shopify",
  "Linear",
];

const reportLinks = ["Read the Report", "About", "Case Studies"];

export function Footer() {
  return (
    <footer className="bg-black">
      {/* Big Display Text */}
      <div className="px-6 pt-16 pb-0 overflow-hidden">
        <AnimateIn from="bottom">
          <h2 className="text-[clamp(80px,15vw,220px)] font-bold tracking-[-0.05em] leading-[0.85] text-white font-sans">
            Ai in Design
            <br />
            2026&#8482;
          </h2>
        </AnimateIn>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/15 px-6 py-4 flex flex-row justify-between items-start flex-wrap gap-8 mt-8">
        {/* Navigation Columns */}
        <div className="flex flex-row gap-16">
          {/* Report Partners Column */}
          <div>
            <p className="text-[13px] font-mono uppercase text-white/50 mb-4 tracking-[0.5px]">
              REPORT PARTNERS
            </p>
            <div className="flex flex-col gap-2">
              {reportPartners.map((partner) => (
                <span
                  key={partner}
                  className="text-[18px] font-normal text-white hover:underline cursor-pointer"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>

          {/* Report Column */}
          <div>
            <p className="text-[13px] font-mono uppercase text-white/50 mb-4 tracking-[0.5px]">
              REPORT
            </p>
            <div className="flex flex-col gap-2">
              {reportLinks.map((label) => (
                <Link
                  key={label}
                  href="#"
                  className="text-[18px] font-normal text-white hover:underline"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="flex flex-row items-center gap-3">
          <Image
            src="/images/designer-fund-logo.svg"
            alt="Designer Fund"
            width={96}
            height={24}
            className="h-6 w-auto object-contain brightness-0 invert"
          />
          <span className="text-white/40 text-[20px]">•</span>
          <Image
            src="/images/foundation-capital-logo.svg"
            alt="Foundation Capital"
            width={96}
            height={24}
            className="h-6 w-auto object-contain brightness-0 invert"
          />
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-1 text-right">
          <p className="text-[13px] text-white/50">
            ©2026 Designer Fund, Foundation Capital. All rights reserved
          </p>
          <p className="text-[13px] text-white/50">
            Made in Framer by ++hellohello
          </p>
        </div>
      </div>
    </footer>
  );
}
