import Link from "next/link";

const posts = [
  {
    title: "How to Choose the Right Home Battery Size (5-20kWh Guide)",
    excerpt: "A comprehensive guide to help homeowners select the optimal battery capacity based on daily energy consumption, solar panel size, and backup power requirements.",
    date: "June 20, 2026",
    category: "Buying Guide",
    slug: "choose-home-battery-size",
  },
  {
    title: "LiFePO4 vs NCM Battery: Which Is Safer for Your Home?",
    excerpt: "Detailed comparison of LiFePO4 and NCM battery technologies covering safety, thermal stability, cycle life, cost, and suitability for residential energy storage.",
    date: "June 5, 2026",
    category: "Technology",
    slug: "lifepo4-vs-ncm",
  },
  {
    title: "Wall-Mounted vs Rack-Mounted vs Stackable: Which Battery Type Is Right for You?",
    excerpt: "Compare the three main battery enclosure types for home energy storage. Learn about installation requirements, space efficiency, and scalability for each design.",
    date: "May 22, 2026",
    category: "Buying Guide",
    slug: "wall-rack-stackable-comparison",
  },
  {
    title: "Complete Off-Grid Solar Battery System for a 4-Bedroom Home",
    excerpt: "Step-by-step guide to designing an off-grid solar plus battery storage system for a typical 4-bedroom house. Including load calculation, battery sizing, and inverter selection.",
    date: "May 10, 2026",
    category: "Installation",
    slug: "off-grid-solar-battery-system",
  },
  {
    title: "Home Battery Storage System Price Guide 2026",
    excerpt: "Updated pricing breakdown for home battery storage systems in 2026. Compare costs across different brands, capacities, and chemistries to find the best value.",
    date: "April 28, 2026",
    category: "Buying Guide",
    slug: "home-battery-price-guide-2026",
  },
  {
    title: "How Long Do Home Solar Batteries Last? Lifespan & Maintenance Guide",
    excerpt: "Everything you need to know about home battery lifespan. Learn how cycle life, depth of discharge, temperature, and maintenance affect your battery's longevity.",
    date: "April 15, 2026",
    category: "Technology",
    slug: "home-battery-lifespan-guide",
  },
  {
    title: "Home Energy Storage Market Trends 2026: What Importers Need to Know",
    excerpt: "Analysis of the latest trends in the global home energy storage market. Key insights for importers, distributors, and businesses looking to enter the market.",
    date: "March 30, 2026",
    category: "Industry News",
    slug: "energy-storage-market-trends-2026",
  },
  {
    title: "How to Install a Wall-Mounted Home Battery: Step-by-Step Guide",
    excerpt: "Professional installation guide for wall-mounted home batteries. Covers mounting, wiring, inverter connection, commissioning, and safety precautions.",
    date: "March 15, 2026",
    category: "Installation",
    slug: "install-wall-mounted-battery",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[350px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Blog &amp; Resources
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Expert guides, industry insights, and product knowledge for energy storage
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          {/* Categories */}
          <div className="mb-10 flex flex-wrap gap-3">
            {["All", "Buying Guide", "Technology", "Installation", "Industry News"].map((cat) => (
              <button
                key={cat}
                className={`rounded-full px-5 py-2 text-[14px] font-medium transition-all ${
                  cat === "All"
                    ? "bg-[#f18336] text-white"
                    : "bg-[#f9f9fb] text-[#46494a] hover:bg-[#fde8d7] hover:text-[#f18336]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-[200px] items-center justify-center bg-gradient-to-br from-[#212934] to-[#141617]">
                  <span className="text-[14px] font-medium text-white/60">{post.category}</span>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full bg-[#fde8d7] px-2.5 py-0.5 text-[11px] font-medium text-[#f18336]">
                      {post.category}
                    </span>
                    <span className="text-[12px] text-[#9ea0a4]">{post.date}</span>
                  </div>
                  <h2 className="font-heading text-[17px] font-semibold leading-snug text-[#141617] group-hover:text-[#f18336] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#46494a] line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="mt-3 inline-flex items-center text-[14px] font-medium text-[#f18336]">
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#141617] py-14 text-center">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="font-heading text-[28px] font-bold text-white md:text-[36px]">
            Have Questions About Energy Storage?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-400">
            Our experts are here to help. Contact us for free consultation and product recommendations.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>
    </>
  );
}
