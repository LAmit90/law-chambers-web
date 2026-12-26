"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";
import { BrandMark } from "@/components/ui/BrandMark";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solidHeader = !isHome || scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solidHeader
          ? "bg-[#F8F7F3]/95 backdrop-blur-md border-b border-[#101D35]/10"
          : "bg-[#101D35]/35 backdrop-blur-[2px] border-b border-[#F8F7F3]/12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3.5 group min-w-0"
          aria-label={`${FIRM_CONFIG.legalName} — Home`}
        >
          <BrandMark variant={solidHeader ? "dark" : "light"} />
          <span className="min-w-0">
            <span
              className={`block font-serif text-lg sm:text-[1.2rem] font-medium leading-tight tracking-[0.02em] truncate transition-colors ${
                solidHeader ? "text-[#101D35]" : "text-[#F8F7F3]"
              }`}
            >
              {FIRM_CONFIG.shortName}
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.2em] mt-0.5 truncate transition-colors ${
                solidHeader ? "text-[#5A5F66]" : "text-[#F8F7F3]/75"
              }`}
            >
              Associates LLP · {FIRM_CONFIG.city}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {FIRM_CONFIG.navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[13px] tracking-[0.04em] transition-colors py-1 ${
                  solidHeader
                    ? active
                      ? "text-[#101D35] font-medium"
                      : "text-[#333333]/80 hover:text-[#101D35]"
                    : active
                      ? "text-[#C5A46D] font-medium"
                      : "text-[#F8F7F3]/85 hover:text-[#F8F7F3]"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C5A46D]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact#enquiry-form"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
              solidHeader
                ? "bg-[#101D35] text-[#F8F7F3] border border-[#101D35] hover:bg-[#18294A] hover:border-[#18294A]"
                : "bg-[#C5A46D] text-[#101D35] border border-[#C5A46D] hover:bg-[#D9C093] hover:border-[#D9C093]"
            }`}
          >
            Book a Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors ${
              solidHeader
                ? "border-[#101D35]/20 text-[#101D35]"
                : "border-[#F8F7F3]/30 text-[#F8F7F3]"
            }`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#F8F7F3] border-b border-[#101D35]/10 px-5 sm:px-8 pt-4 pb-8 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {FIRM_CONFIG.navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-4 border-b border-[#101D35]/10 font-serif text-2xl transition-colors ${
                    active ? "text-[#A6854D]" : "text-[#101D35]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center bg-[#101D35] text-[#F8F7F3] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em]"
            >
              Book a Consultation
            </Link>
            <a
              href={FIRM_CONFIG.phoneHref}
              className="inline-flex items-center justify-center border border-[#101D35]/20 text-[#101D35] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.12em]"
            >
              Call {FIRM_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
