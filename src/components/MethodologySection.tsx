import { AnimateIn } from "@/components/ui/AnimateIn";

const stats = [
  { value: "906", label: "Survey responses" },
  { value: "25+", label: "Interviews" },
  { value: "50+", label: "Public sources" },
] as const;

export function MethodologySection() {
  return (
    <section className="bg-black border-t border-white/15">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full">
        {/* Label column */}
        <div className="p-12 border-b border-white/15 md:border-b-0 md:border-r md:border-white/15 flex flex-col justify-between">
          <AnimateIn>
            <p className="font-mono text-[13px] uppercase tracking-[0.3px] text-white/60 mb-4">
              METHODOLOGY
            </p>
            <p className="text-[24px] font-medium text-white tracking-[-0.5px]">
              This report draws from
            </p>
          </AnimateIn>
        </div>

        {/* Stat columns */}
        {stats.map((stat, index) => {
          const isLast = index === stats.length - 1;
          return (
            <div
              key={stat.label}
              className={[
                "p-12 flex flex-col justify-center",
                "border-b border-white/15",
                "md:border-b-0",
                index === 0 ? "md:border-r md:border-white/15" : "",
                !isLast ? "lg:border-r lg:border-white/15" : "lg:border-r-0",
                index < 2 ? "md:border-b md:border-white/15" : "md:border-b-0",
                "lg:border-b-0",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <AnimateIn delay={0.1 * (index + 1)}>
                <p className="text-[80px] font-medium tracking-[-4px] leading-none text-white">
                  {stat.value}
                </p>
                <p className="text-[16px] font-normal text-white/70 mt-2">
                  {stat.label}
                </p>
              </AnimateIn>
            </div>
          );
        })}
      </div>
    </section>
  );
}
