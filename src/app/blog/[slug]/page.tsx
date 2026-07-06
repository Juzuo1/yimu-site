import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "../../../../content/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found | YIMU Energy" };
  }

  return {
    title: `${post.title} | YIMU Energy`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((item) => item.category === post.category && item.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <section className="bg-[#141617] py-14 md:py-20">
        <div className="mx-auto max-w-[960px] px-4 text-center lg:px-8">
          <Link
            href="/blog"
            className="text-[14px] font-medium text-[#f18336] transition-colors hover:text-white"
          >
            ← Back to Blog
          </Link>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[13px] text-gray-400">
            <span className="rounded-full bg-[#fde8d7] px-3 py-1 font-medium text-[#f18336]">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-5 font-heading text-[32px] font-bold leading-tight text-white md:text-[48px]">
            {post.title}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-relaxed text-gray-300 md:text-[18px]">
            {post.excerpt}
          </p>
        </div>
      </section>

      <article className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[860px] px-4 lg:px-8">
          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-[24px] font-bold text-[#141617] md:text-[30px]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-[16px] leading-8 text-[#46494a]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-[#f9f9fb] p-6 md:p-8">
            <h2 className="font-heading text-[22px] font-bold text-[#141617]">
              Need product details for your market?
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#46494a]">
              Send your target battery capacity, inverter brand, and destination country. YIMU can prepare matching models, datasheets, and a distributor quotation.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#f18336] px-7 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
            >
              Request Battery Quote
            </Link>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="bg-[#f9f9fb] py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
            <h2 className="mb-8 font-heading text-[28px] font-bold text-[#141617]">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group block rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="text-[12px] font-medium text-[#f18336]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-heading text-[17px] font-semibold text-[#141617] transition-colors group-hover:text-[#f18336]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#46494a] line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
