import Link from "next/link";

const cases = [
  {
    title: "50MWh Residential Storage Project - South Africa",
    country: "South Africa",
    marker: "ZA",
    challenge:
      "Frequent load shedding and unreliable grid power affecting 2,000+ households in Johannesburg and Cape Town.",
    solution:
      "Deployed 2,000+ YIMU-WM-10K wall mounted lithium batteries paired with existing solar installations for whole-home backup.",
    result:
      "100% backup power coverage during outages. Average 85% reduction in grid electricity bills.",
    date: "2026 Q1",
  },
  {
    title: "Off-Grid Solar Village - Kenya",
    country: "Kenya",
    marker: "KE",
    challenge:
      "Remote village with zero grid access needed reliable power for 150 homes, a school, and a health clinic.",
    solution:
      "Installed 150 YIMU-WM-5K wall mounted lithium batteries per home, plus YIMU-ESC-225K energy storage cabinet support for community facilities.",
    result:
      "First-time electricity access for the entire village. School now has computer lab. Clinic can store vaccines.",
    date: "2025 Q4",
  },
  {
    title: "Commercial Peak Shaving - Philippines",
    country: "Philippines",
    marker: "PH",
    challenge:
      "A manufacturing plant facing high demand charges during peak hours, increasing monthly electricity costs by 40%.",
    solution:
      "Deployed a YIMU-ESC-225K energy storage cabinet with intelligent peak-shaving EMS software.",
    result:
      "40% reduction in peak demand charges. ROI achieved within 18 months. System pays for itself.",
    date: "2025 Q3",
  },
  {
    title: "Solar + Storage Microgrid - Nigeria",
    country: "Nigeria",
    marker: "NG",
    challenge:
      "A medium-sized hospital required 24/7 reliable power for critical medical equipment during frequent grid failures.",
    solution:
      "Custom microgrid with a 200kW solar array, YIMU rack mounted lithium battery bank, and backup generator integration.",
    result:
      "99.9% power uptime. Diesel generator runtime reduced by 95%. Annual fuel savings of $45,000+.",
    date: "2025 Q2",
  },
];

export default function CasesPage() {
  return (
    <>
      <section className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[350px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Customer Cases
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Real-world projects powering homes and businesses across the globe
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="space-y-10">
            {cases.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  <div className="flex items-center justify-center bg-gradient-to-br from-[#fde8d7]/50 to-[#f9f9fb] p-8 lg:p-0">
                    <div className="text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[20px] font-bold text-[#f18336] shadow-sm">
                        {item.marker}
                      </div>
                      <span className="mt-2 block text-[14px] font-medium text-[#f18336]">
                        {item.country}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 lg:col-span-2">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#fde8d7] px-3 py-1 text-[12px] font-medium text-[#f18336]">
                        {item.date}
                      </span>
                      <span className="text-[14px] font-semibold text-[#141617]">
                        {item.country}
                      </span>
                    </div>
                    <h2 className="mt-3 font-heading text-[22px] font-bold text-[#141617] md:text-[26px]">
                      {item.title}
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                      <div>
                        <h3 className="text-[14px] font-semibold text-[#f18336]">Challenge</h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#46494a]">
                          {item.challenge}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-[14px] font-semibold text-[#f18336]">Solution</h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#46494a]">
                          {item.solution}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-[14px] font-semibold text-green-600">Result</h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#46494a]">
                          {item.result}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#141617] py-14 text-center">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="font-heading text-[28px] font-bold text-white md:text-[36px]">
            Want to Be Our Next Success Story?
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
