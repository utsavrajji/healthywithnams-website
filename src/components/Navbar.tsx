"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BookConsultationButton } from "./BookConsultationButton";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/my-transformation-journey", label: "My Journey" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F7F1]/95 backdrop-blur-md border-b border-[#0B3D2E]/10 shadow-sm"
          : "bg-[#F8F7F1]/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <BrandLogo variant="dark" showTagline />

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-95 ${
                  active
                    ? "bg-[#0B3D2E]/8 text-[#0B3D2E]"
                    : "text-[#17251E]/80 hover:text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-[#C8A44D]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <BookConsultationButton label="Book Consultation" variant="primary" size="md" />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="hwn-btn-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0B3D2E]/20 bg-white text-[#0B3D2E] hover:bg-[#0B3D2E]/5 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 transition-transform duration-200 rotate-90" />
          ) : (
            <Menu className="h-5 w-5 transition-transform duration-200" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-t border-[#0B3D2E]/10 bg-[#F8F7F1] px-4 pb-6 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1.5">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 active:scale-[0.98] ${
                      active
                        ? "bg-[#0B3D2E] text-white shadow-md"
                        : "bg-white text-[#17251E] border border-[#0B3D2E]/10 shadow-sm hover:bg-[#0B3D2E]/8"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active ? (
                      <span className="h-2 w-2 rounded-full bg-[#8CF665]" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-[#0B3D2E]/10">
              <BookConsultationButton
                label="Book Free Consultation"
                variant="lime"
                size="lg"
                shakeLoop
                className="w-full"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
