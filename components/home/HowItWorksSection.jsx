import { howItWorks } from "@/data/howItWork";

export default function HowItWorksSection() {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#0A0A0F]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#F0EFE9] font-display mb-10 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorks.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="rounded-2xl bg-[#111118] border border-[rgba(255,255,255,0.08)] p-6">
              <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-2">Step {idx + 1}</p>
              <h3 className="text-[#F0EFE9] font-semibold mb-2">{item.title}</h3>
              <p className="text-[#9b9bad] text-sm leading-6">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
