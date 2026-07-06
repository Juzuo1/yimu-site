import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

const footerColumns = [
  {
    title: "Products",
    links: [
      { label: "Wall Mounted Battery", href: "/products#wall-mounted" },
      { label: "Stackable Battery", href: "/products#stackable" },
      { label: "Rack Mounted Battery", href: "/products#rack-mounted" },
      { label: "All In One ESS", href: "/products#all-in-one" },
      { label: "DC Side Battery", href: "/products#dc-side" },
      { label: "BESS Container", href: "/products#bess" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions" },
      { label: "Cases", href: "/cases" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "News", href: "/blog?category=news" },
      { label: "Download", href: "/download" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#141617] text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Column 1-3: Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 text-[17px] font-semibold tracking-wide">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-gray-400 transition-colors hover:text-[#f18336]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="mb-5 text-[17px] font-semibold tracking-wide">
              Contact Us
            </h3>
            <ul className="space-y-3 text-[14px] text-gray-400">
              <li>
                <span className="font-medium text-gray-300">Email:</span>{" "}
                <a
                  href="mailto:yangjiying5089@gmail.com"
                  className="transition-colors hover:text-[#f18336]"
                >
                  yangjiying5089@gmail.com
                </a>
              </li>
              <li>
                <span className="font-medium text-gray-300">Phone:</span>{" "}
                <a
                  href="tel:+8618254145089"
                  className="transition-colors hover:text-[#f18336]"
                >
                  +86 18254145089
                </a>
              </li>
              <li>
                <span className="font-medium text-gray-300">Address:</span>
                <br />
                Shandong, China
              </li>
            </ul>
            {/* Social Icons */}
            <div className="mt-5 flex gap-3">
              {[
                { icon: FaFacebookF, href: "#", label: "Facebook" },
                { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
                { icon: FaYoutube, href: "#", label: "YouTube" },
                { icon: FaInstagram, href: "#", label: "Instagram" },
                { icon: FaTiktok, href: "#", label: "TikTok" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#212934] text-gray-300 transition-colors hover:bg-[#f18336] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 5: WhatsApp + WeChat */}
          <div>
            <h3 className="mb-5 text-[17px] font-semibold tracking-wide">
              WhatsApp
            </h3>
            <a
              href="https://wa.me/8618254145089?text=Hello%20YIMU%2C%20I%20am%20interested%20in%20your%20energy%20storage%20batteries."
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 flex items-center gap-2 text-[14px] text-gray-400 transition-colors hover:text-[#f18336]"
            >
              <FaWhatsapp className="h-5 w-5 text-green-500" />
              +86 18254145089
            </a>
            <h3 className="mb-2 mt-5 text-[17px] font-semibold tracking-wide">
              WeChat
            </h3>
            <p className="text-[14px] text-gray-400">Scan to add us on WeChat</p>
            <div className="mt-2 flex h-[90px] w-[90px] items-center justify-center rounded-md bg-white text-center text-[11px] text-gray-500">
              QR Code
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-[#212934] pt-6 text-center text-[13px] text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} YIMU Energy. All rights reserved.
            {" | "}
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#f18336]"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
