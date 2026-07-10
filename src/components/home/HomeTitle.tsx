import Link from "next/link";

export default function HomeTitle() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-4 text-center lg:px-8">
        <h1 className="font-heading text-[28px] font-bold leading-tight text-[#141617] md:text-[36px] lg:text-[48px]">
          Powering the Future with Advanced
          <br />
          Lithium Solar Batteries
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-relaxed text-[#46494a] md:text-[18px]">
          YIMU is a professional manufacturer of home energy storage lithium
          batteries. We provide high-quality LiFePO4 battery solutions including
          vertical, wall mounted, rack mounted, stackable, horizontal, and
          energy storage cabinet systems. CE, RoHS, and UN38.3 certified with
          6000+ cycle life and a 10-year warranty.
        </p>
        <Link
          href="/about"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg hover:shadow-[#f18336]/25"
        >
          Learn About Us
        </Link>
      </div>
    </section>
  );
}
