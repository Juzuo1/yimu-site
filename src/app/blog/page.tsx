import Link from "next/link";
import { blogPosts } from "../../../content/blog";

const categories = [
  "All",
  "Buying Guide",
  "Technology",
  "Installation",
  "Industry News",
  "Case Study",
];

interface Props {
  searchParams?: Promise<{ category?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const selectedCategory = (await searchParams)?.category || "All";
  const visiblePosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <>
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

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={cat === "All" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
                className={`rounded-full px-5 py-2 text-[14px] font-medium transition-all ${
                  cat === selectedCategory
                    ? "bg-[#f18336] text-white"
                    : "bg-[#f9f9fb] text-[#46494a] hover:bg-[#fde8d7] hover:text-[#f18336]"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-[200px] items-center justify-center bg-gradient-to-br from-[#212934] to-[#141617]">
                  <span className="text-[14px] font-medium text-white/60">{post.category}</span>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#fde8d7] px-2.5 py-0.5 text-[11px] font-medium text-[#f18336]">
                      {post.category}
                    </span>
                    <span className="text-[12px] text-[#9ea0a4]">{post.date}</span>
                    <span className="text-[12px] text-[#9ea0a4]">{post.readTime}</span>
                  </div>
                  <h2 className="font-heading text-[17px] font-semibold leading-snug text-[#141617] transition-colors line-clamp-2 group-hover:text-[#f18336]">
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
