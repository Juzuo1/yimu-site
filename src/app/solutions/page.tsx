import Link from "next/link";

const solutions = [
  {
    title: "Home Energy Storage",
    icon: "🏠",
    description: "Complete residential battery storage solutions for solar self-consumption, time-of-use optimization, and backup power. Our wall-mounted, stackable, and rack-mounted LiFePO4 batteries are designed for seamless integration with existing solar systems.",
    features: [
      "5-30kWh scalable capacity for any home size",
      "Seamless integration with major inverter brands",
      "Smart energy management with mobile app",
      "10-year warranty with 6000+ cycle life",
      "IP65 rated for indoor/outdoor installation",
    ],
  },
  {
    title: "Commercial & Industrial",
    icon: "🏭",
    description: "High-capacity battery systems for commercial peak shaving, demand response, and industrial backup power. Our DC-side and all-in-one ESS solutions help businesses reduce electricity costs and ensure power reliability.",
    features: [
      "100kWh to 2MWh scalable configurations",
      "Peak shaving reduces demand charges by up to 40%",
      "Seamless grid-tied and off-grid operation",
      "Remote monitoring and diagnostics platform",
      "Rapid ROI typically within 2-3 years",
    ],
  },
  {
    title: "Microgrid & Off-Grid",
    icon: "🏝️",
    description: "Complete off-grid and microgrid solutions for remote areas, islands, and communities without reliable grid access. Our containerized BESS solutions provide utility-grade power independence.",
    features: [
      "Containerized BESS from 500kW to 2MW",
      "Solar + battery + generator hybrid control",
      "Remote monitoring via satellite/cellular",
      "Rugged design for harsh environments",
      "Turnkey EPC service available",
    ],
  },
  {
    title: "OEM & ODM Services",
    icon: "🔧",
    description: "Custom battery design and manufacturing for brands and distributors. We offer flexible OEM/ODM services with your branding, custom specifications, and tailored enclosure designs.",
    features: [
      "Custom voltage, capacity, and form factor",
      "Your brand logo and packaging design",
      "Custom BMS and communication protocols",
      "MOQ as low as 20 units for sampling",
      "Fast prototyping and certification support",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[350px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Solutions
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Tailored energy storage solutions for every application
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="space-y-16">
            {solutions.map((sol, i) => (
              <div
                key={sol.title}
                className={`grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image placeholder */}
                <div className={`flex h-[280px] items-center justify-center rounded-2xl bg-gradient-to-br ${
                  i % 2 === 0
                    ? "from-[#fde8d7]/50 to-[#f9f9fb]"
                    : "from-[#141617]/5 to-[#f9f9fb]"
                } md:h-[350px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <span className="text-[60px]">{sol.icon}</span>
                </div>

                {/* Content */}
                <div className={`flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px]">
                    {sol.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#46494a]">
                    {sol.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {sol.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[15px] text-[#46494a]">
                        <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f18336] px-7 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg w-fit"
                  >
                    Request This Solution
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#141617] py-14 text-center">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="font-heading text-[28px] font-bold text-white md:text-[36px]">
            Need a Custom Solution?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-400">
            Every project is unique. Contact us to discuss your specific requirements.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
          >
            Talk to Our Engineers
          </Link>
        </div>
      </section>
    </>
  );
}
