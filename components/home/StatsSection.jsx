const stats = [
  { label: "Industries Covered", value: "50+" },
  { label: "Interview Questions", value: "1000+" },
  { label: "Success Rate", value: "90%" },
  { label: "AI Support", value: "24/7" },
];

export default function StatsSection() {
  return (
    <section className="w-full py-14 bg-[#111118] border-y border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div key={item.label} className="text-center">
            <p className="text-[#C9A84C] text-2xl sm:text-3xl font-bold">{item.value}</p>
            <p className="text-xs uppercase tracking-wider text-[#7A7A8C] mt-1">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
