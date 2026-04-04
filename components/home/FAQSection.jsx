import { faqs } from "@/data/faqs";

export default function FAQSection() {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#0A0A0F]">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#F0EFE9] font-display mb-10 text-center">
          FAQ
        </h2>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div key={`${item.question}-${idx}`} className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111118] p-5">
              <h3 className="text-[#F0EFE9] font-medium">{item.question}</h3>
              <p className="text-[#9b9bad] mt-2 text-sm leading-6">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
