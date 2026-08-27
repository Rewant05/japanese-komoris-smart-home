"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "邸宅一覧", href: "/residences" },
  { name: "テクノロジー", href: "/technology" },
  { name: "哲学", href: "/philosophy" },
  { name: "企業情報", href: "/about" },
  { name: "ジャーナル", href: "/journal" },
  { name: "お問い合わせ", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const isLightText = isHome && !scrolled && !isOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled || isOpen
            ? "bg-background/90 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
        style={scrolled || isOpen ? { backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" } : undefined}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="z-50 flex items-center gap-2 group">
            <span
              className={`font-serif text-2xl tracking-widest transition-colors duration-300 ${
                isLightText ? "text-white" : "text-foreground"
              }`}
            >
              コウモリ
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-sans tracking-widest transition-colors relative group ${
                  isLightText ? "text-white hover:text-white/80" : "text-foreground hover:text-wood"
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${
                  isLightText ? "bg-white" : "bg-wood"
                }`} />
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden z-50 p-2 -mr-2 focus:outline-none transition-colors ${
              isLightText ? "text-white" : "text-foreground"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="メニューを切り替える"
          >
            {isOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay - CSS transition instead of framer-motion */}
      <div
        className={`fixed inset-0 z-40 bg-background flex flex-col justify-center items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <div
              key={link.name}
              className={`transition-all duration-500 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
              style={{ transitionDelay: isOpen ? `${200 + i * 100}ms` : "0ms" }}
            >
              <Link
                href={link.href}
                className="text-2xl font-serif tracking-widest hover:text-wood transition-colors"
              >
                {link.name}
              </Link>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
