"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX, HiChevronDown, HiSearch } from "react-icons/hi";

interface SubMenuItem {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  href: string;
  children?: SubMenuItem[];
}

const menuItems: MenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Wall Mounted Battery", href: "/products#wall-mounted" },
      { label: "Stackable Battery", href: "/products#stackable" },
      { label: "Rack Mounted Battery", href: "/products#rack-mounted" },
      { label: "All In One ESS", href: "/products#all-in-one" },
      { label: "DC Side Battery", href: "/products#dc-side" },
      { label: "BESS Container", href: "/products#bess" },
    ],
  },
  { label: "Solutions", href: "/solutions" },
  { label: "Cases", href: "/cases" },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "News", href: "/blog?category=news" },
      { label: "Download", href: "/download" },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur shadow-md"
          : "bg-white shadow-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center py-3">
          <span className="text-2xl font-bold tracking-tight text-[#141617]">
            YIMU<span className="text-[#f18336]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" ref={dropdownRef}>
          {menuItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => item.children && setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 px-3 py-7 text-[15px] font-medium text-[#212934] transition-colors hover:text-[#f18336]"
              >
                {item.label}
                {item.children && (
                  <HiChevronDown className="h-3.5 w-3.5 opacity-50" />
                )}
              </Link>

              {/* Dropdown */}
              {item.children && activeDropdown === item.label && (
                <div className="absolute left-0 top-full min-w-[220px] rounded-lg border border-gray-100 bg-white py-2 shadow-xl">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-5 py-2.5 text-[14px] text-[#46494a] transition-colors hover:bg-[#fde8d7] hover:text-[#f18336]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Search + CTA */}
          <button className="ml-2 rounded-full p-2 text-[#212934] transition-colors hover:text-[#f18336]">
            <HiSearch className="h-5 w-5" />
          </button>
          <Link
            href="/contact"
            className="ml-3 rounded-full bg-[#f18336] px-6 py-2.5 text-[14px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
          >
            Get A Quote
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="flex items-center lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <HiX className="h-7 w-7 text-[#212934]" />
          ) : (
            <HiMenu className="h-7 w-7 text-[#212934]" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-gray-100 bg-white lg:hidden"
          >
            <nav className="flex flex-col px-4 py-4">
              {menuItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-3 text-[16px] font-medium text-[#212934]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 border-l-2 border-[#fde8d7] pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-2 text-[14px] text-[#46494a]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                className="mt-4 rounded-full bg-[#f18336] px-6 py-3 text-center text-[16px] font-semibold text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get A Quote
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
