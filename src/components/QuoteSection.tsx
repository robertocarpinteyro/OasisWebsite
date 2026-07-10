import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";

export function QuoteSection() {
  return (
    <section className="flex flex-col md:flex-row w-full md:h-[615px] border-t border-black">
      {/* Left column */}
      <div className="w-full md:w-[41.67%] h-full bg-black p-12 flex flex-col justify-end relative">
        <span className="absolute top-10 left-12 text-[60px] text-white/50 font-medium leading-none">
          &ldquo;
        </span>
        <AnimateIn delay={0.1}>
          <Image
            src="/images/quote-katie.png"
            alt="Katie Dill"
            width={176}
            height={176}
            className="w-[88px] h-[88px] rounded-full object-cover"
          />
          <p className="text-[18px] font-medium text-white mt-4">Katie Dill</p>
          <p className="text-[13px] font-mono uppercase tracking-[0.5px] text-white/60 mt-1">
            HEAD OF DESIGN, STRIPE
          </p>
        </AnimateIn>
      </div>

      {/* Right column */}
      <div className="w-full md:w-[58.33%] h-full bg-brand-sage p-12 md:px-16 flex items-center">
        <AnimateIn delay={0.05}>
          <p className="text-[40px] font-medium tracking-[-1.6px] leading-[44px] text-black max-w-[600px]">
            AI is sparking a creative renaissance in design. With new instruments,
            it&apos;s our chance to compose wholly new music.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
