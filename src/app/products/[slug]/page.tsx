import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getProductBySlug, products } from "../../../../content/products";
import ProductInquirySection from "./ProductInquirySection";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} | ${product.category} | YIMU Energy`,
    description: `${product.name} is a ${product.capacity} ${product.chemistry} solution in our ${product.category.toLowerCase()} lineup, featuring ${product.voltage}, ${product.cycleLife}, and a ${product.warranty} warranty.`,
    openGraph: {
      title: `${product.name} | YIMU Energy`,
      description: `${product.name} - ${product.category} with ${product.capacity} capacity and ${product.voltage} system voltage.`,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="text-[28px] font-bold text-[#141617]">Product Not Found</h1>
        <Link href="/products" className="mt-4 text-[#f18336] hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((item) => item.categorySlug === product.categorySlug && item.slug !== product.slug)
    .slice(0, 4);

  return (
    <>
      <div className="border-b border-gray-100 bg-[#f9f9fb]">
        <div className="mx-auto max-w-[1400px] px-4 py-3 lg:px-8">
          <nav className="flex items-center gap-2 text-[13px] text-[#9ea0a4]">
            <Link href="/" className="hover:text-[#f18336]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#f18336]">
              Products
            </Link>
            <span>/</span>
            <Link href={`/products#${product.categorySlug}`} className="hover:text-[#f18336]">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#f18336]">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="bg-white py-10 md:py-16">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            {product.categorySlug === "vertical" ? (
              <div className="relative h-[350px] overflow-hidden rounded-2xl border border-gray-100 bg-white md:h-[450px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-6"
                />
              </div>
            ) : (
              <div className="flex h-[350px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#fde8d7]/30 to-[#f9f9fb] md:h-[450px]">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-[#fde8d7]">
                    <svg className="h-10 w-10 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <span className="text-[16px] font-medium text-[#f18336]">{product.name}</span>
                </div>
              </div>
            )}

            <div>
              <span className="inline-block rounded-full bg-[#fde8d7] px-3 py-1 text-[13px] font-medium text-[#f18336]">
                {product.category}
              </span>
              <h1 className="mt-3 font-heading text-[30px] font-bold text-[#141617] md:text-[40px]">
                {product.name}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#46494a]">
                {product.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { label: "Voltage", value: product.voltage },
                  { label: "Capacity", value: product.capacity },
                  { label: "Chemistry", value: product.chemistry },
                  { label: "Cycle Life", value: product.cycleLife },
                  { label: "Warranty", value: product.warranty },
                ].map((spec) => (
                  <div key={spec.label} className="rounded-lg bg-[#f9f9fb] p-3">
                    <div className="text-[12px] text-[#9ea0a4]">{spec.label}</div>
                    <div className="mt-0.5 text-[14px] font-semibold text-[#141617]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#inquiry"
                  className="inline-flex items-center justify-center rounded-full bg-[#f18336] px-7 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
                >
                  Request A Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f9f9fb] py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="mb-8 font-heading text-[28px] font-bold text-[#141617]">
            Technical Specifications
          </h2>
          <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <table className="w-full">
              <tbody>
                {product.specs.map((spec, index) => (
                  <tr key={spec.label} className={index % 2 === 0 ? "bg-white" : "bg-[#f9f9fb]"}>
                    <td className="px-6 py-3.5 text-[14px] font-medium text-[#141617] md:px-8">
                      {spec.label}
                    </td>
                    <td className="px-6 py-3.5 text-[14px] text-[#46494a] md:px-8">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="mb-8 font-heading text-[28px] font-bold text-[#141617]">
            Key Features
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3 rounded-lg border border-gray-100 p-4">
                <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-[14px] text-[#46494a]">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f9f9fb] py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="mb-8 font-heading text-[28px] font-bold text-[#141617]">
            Applications
          </h2>
          <div className="flex flex-wrap gap-3">
            {product.applications.map((application) => (
              <span
                key={application}
                className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#141617] shadow-sm"
              >
                {application}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProductInquirySection productName={product.name} />

      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <h2 className="mb-8 font-heading text-[28px] font-bold text-[#141617]">
            Related Products
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group block rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="font-heading text-[16px] font-semibold text-[#141617] transition-colors group-hover:text-[#f18336]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[13px] text-[#9ea0a4]">
                  {item.voltage} | {item.capacity}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
