import Image from "next/image"
import { AnimateIn } from "@/components/ui/AnimateIn";

export function AboutSection() {
  return (
    <section className="bg-white min-h-[1500px]">
      {/* Photo wrap */}
      <div className="w-full h-[300px] sm:h-[500px] overflow-hidden relative">
        <Image
          src="/images/about-katie.jpg"
          alt="Katie Dill — About section banner"
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority
        />
      </div>

      {/* Text wrap */}
      <div className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="ml-auto max-w-full sm:max-w-[700px]">
          <AnimateIn>
            <p className="text-[50px] font-medium tracking-[-2px] leading-[56px] text-black mb-12">
              AI in Design 2026 aims to capture how AI is transforming tech design
              across designers&apos; desks and within their teams.
            </p>
          </AnimateIn>

          <div className="max-w-full sm:max-w-[520px] ml-auto flex flex-col gap-6">
            <AnimateIn delay={0.08}>
              <p className="text-[20px] font-normal tracking-[-0.2px] leading-[28px] text-black">
                We ran our first AI in Design survey in early 2025 because we
                consistently heard designers and leaders ask, &ldquo;How are
                others doing this, and what&apos;s working?&rdquo; A year later,
                we&apos;re attempting to get a sense for what&apos;s changed and
                share firsthand perspectives.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.14}>
              <p className="text-[20px] font-normal tracking-[-0.2px] leading-[28px] text-black">
                The answers come from over 900 designers at startups, enterprises,
                and agencies who work across disciplines like product design, brand
                design, research, and design engineering. We also conducted over 20
                interviews with leaders at companies actively navigating this shift.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <p className="text-[20px] font-normal tracking-[-0.2px] leading-[28px] text-black">
                Given how quickly practices are evolving, we&apos;ll continue to
                release new findings throughout the year, including case studies
                about design at companies like Anthropic, Sierra, Stripe, Notion,
                Shopify, Linear, and Framer.{" "}
                <a href="#" className="underline">
                  Sign up for new releases.
                </a>
              </p>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  )
}
