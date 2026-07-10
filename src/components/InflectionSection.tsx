import { AnimateIn } from "@/components/ui/AnimateIn";

export function InflectionSection() {
  return (
    <section className="bg-white border-t border-black min-h-[794px] flex items-center">
      <div className="max-w-[1440px] mx-auto w-full px-6 py-20 max-md:px-4 max-md:py-12">
        <AnimateIn>
          <p className="text-[13px] font-mono uppercase tracking-[0.3px] text-black mb-8">
            AN INFLECTION POINT
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h1 className="max-w-[700px] text-[50px] font-medium tracking-[-2px] leading-[56px] text-black mb-12 max-md:text-[36px] max-md:tracking-[-1.5px] max-md:leading-[40px]">
            In 2025, designers were experimenting with AI. In 2026, they&apos;re rebuilding around it.
          </h1>
        </AnimateIn>
        <div className="flex flex-col gap-4 mt-12">
          <AnimateIn delay={0.16}>
            <p className="text-[22px] font-medium text-black tracking-[-0.4px]">
              906 designers surveyed in 60+ countries.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.22}>
            <p className="text-[22px] font-medium text-black tracking-[-0.4px]">
              25+ interviews with practitioners and leaders
            </p>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
