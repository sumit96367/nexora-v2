import { features } from "@/data/features";

export default function FeaturesSection() {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#0A0A0F]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#F0EFE9] font-display mb-10 text-center">
          Powerful Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <article
              key={`${feature.title}-${idx}`}
              className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#111118] p-6"
            >
              <h3 className="text-[#F0EFE9] font-semibold mb-2">{feature.title}</h3>
              <p className="text-[#9b9bad] text-sm leading-6">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
