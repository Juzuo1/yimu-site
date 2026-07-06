interface Stat {
  value: string;
  label: string;
  icon: string;
}

const stats: Stat[] = [
  { value: "2GWh+", label: "Annual Production Capacity", icon: "⚡" },
  { value: "One-Stop", label: "Custom Solution Service", icon: "🔧" },
  { value: "30+", label: "Countries Exported To", icon: "🌍" },
  { value: "150+", label: "Professional Team Members", icon: "👥" },
  { value: "50,000+", label: "Units Installed Worldwide", icon: "🏠" },
  { value: "100%", label: "Quality Inspection Rate", icon: "✅" },
];

export default function StatsBar() {
  return (
    <section className="bg-[#f9f9fb] py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="text-[36px] md:text-[40px]">{stat.icon}</span>
              <div className="mt-2 font-heading text-[28px] font-bold text-[#141617] md:text-[32px]">
                {stat.value}
              </div>
              <div className="mt-1 text-[14px] text-[#46494a]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
