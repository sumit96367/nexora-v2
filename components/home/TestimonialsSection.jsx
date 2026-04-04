import { testimonial } from "@/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#111118]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#F0EFE9] font-display mb-10 text-center">
          Testimonials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonial.map((item, idx) => (
            <blockquote key={`${item.author}-${idx}`} className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0A0A0F] p-6">
              <p className="text-[#C8C7C0] italic">"{item.quote}"</p>
              <footer className="text-[#7A7A8C] text-sm mt-4">
                {item.author} - {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
