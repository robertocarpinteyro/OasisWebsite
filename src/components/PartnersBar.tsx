const PARTNERS = [
  "Notion",
  "Sierra",
  "Framer",
  "Linear",
  "Anthropic",
  "Shopify",
  "Stripe",
] as const;

export function PartnersBar() {
  return (
    <section className="bg-white h-[398px] border-t border-black flex flex-col justify-center px-6">
      <div className="max-w-[1440px] mx-auto w-full">
        <p className="text-[13px] font-mono uppercase tracking-[0.5px] text-black mb-8">
          OUR PARTNERS
        </p>
        <div className="hidden md:flex flex-row justify-between items-center w-full">
          {PARTNERS.map((name) => (
            <span
              key={name}
              className="text-[20px] font-medium text-black tracking-[-0.4px] whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-6 md:hidden">
          {PARTNERS.map((name) => (
            <span
              key={name}
              className="text-[16px] font-medium text-black tracking-[-0.4px] whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
