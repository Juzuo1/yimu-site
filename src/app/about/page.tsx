import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[300px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[380px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            About YIMU Energy
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Your trusted partner in home energy storage solutions
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px]">
                Powering Homes Worldwide with Clean Energy
              </h2>
              <div className="mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336]" />
              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-[#46494a]">
                <p>
                  YIMU Energy is a professional manufacturer specializing in residential
                  and commercial lithium battery energy storage systems. Founded with a
                  mission to make clean energy accessible to every home, we design and
                  produce high-quality LiFePO4 batteries for solar storage, backup power,
                  and off-grid applications.
                </p>
                <p>
                  Our factory is located in Shandong Province, China, equipped with
                  advanced automated production lines and rigorous quality control systems.
                  Every battery undergoes 100% inspection before shipping.
                </p>
                <p>
                  With customers in 30+ countries across Asia, Africa, the Middle East,
                  Europe, and the Americas, YIMU has become a trusted name in the global
                  energy storage market.
                </p>
              </div>
            </div>
            <div className="flex h-[300px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#fde8d7]/50 to-[#f9f9fb] lg:h-[400px]">
              <span className="font-heading text-[24px] font-bold text-[#f18336]">
                Factory Photo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-[#f9f9fb] py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: "🎯",
                title: "Our Mission",
                text: "To provide reliable, affordable, and sustainable energy storage solutions that empower every home to achieve energy independence.",
              },
              {
                icon: "🔭",
                title: "Our Vision",
                text: "To become a global leader in residential energy storage, driving the transition to a carbon-neutral future.",
              },
              {
                icon: "💎",
                title: "Our Values",
                text: "Quality first, customer-centric, continuous innovation, and environmental responsibility guide everything we do.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-white p-8 shadow-sm">
                <span className="text-[40px]">{item.icon}</span>
                <h3 className="mt-4 font-heading text-[20px] font-bold text-[#141617]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#46494a]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 text-center lg:px-8">
          <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px]">
            Certifications &amp; Quality
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-[#46494a]">
            All YIMU products meet international safety and quality standards.
          </p>
          <div className="mx-auto mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336]" />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { name: "CE", desc: "European Conformity" },
              { name: "RoHS", desc: "Hazardous Substance Free" },
              { name: "UN38.3", desc: "Transport Safety" },
              { name: "IEC 62619", desc: "Battery Safety Standard" },
              { name: "ISO 9001", desc: "Quality Management" },
              { name: "MSDS", desc: "Material Safety Data" },
            ].map((cert) => (
              <div key={cert.name} className="flex flex-col items-center gap-2">
                <div className="flex h-[100px] w-[140px] items-center justify-center rounded-xl border-2 border-[#e2e2e2] font-heading text-[18px] font-bold text-[#141617] transition-all hover:border-[#f18336] hover:text-[#f18336] hover:shadow-md md:h-[110px] md:w-[160px]">
                  {cert.name}
                </div>
                <span className="text-[13px] text-[#9ea0a4]">{cert.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#141617] py-14 text-center">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="font-heading text-[28px] font-bold text-white md:text-[36px]">
            Want to Learn More?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-400">
            Contact us for detailed product catalogs, pricing, and partnership opportunities.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  );
}
