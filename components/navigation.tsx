"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Gift } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
  { href: "/refer", label: "Refer & Earn" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[var(--background)]/98 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 border-2 border-[var(--primary)] flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--primary)]">
            <div className="w-5 h-5 border border-[var(--primary)] group-hover:border-[var(--primary-foreground)] transition-colors duration-300" />
          </div>
          <div className="hidden sm:block">
            <span className="font-serif text-lg tracking-wide text-[var(--foreground)] block leading-tight">
              All In One
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[var(--muted-foreground)] uppercase">
              AI1 Bay Area
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:4088728340"
            className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <Phone size={16} className="text-[var(--primary)]" />
            <span>(408) 872-8340</span>
          </a>
          <Link
            href="/refer"
            className="flex items-center gap-1.5 text-sm text-[#c8b970] hover:text-[#d8c980] transition-colors"
          >
            <Gift size={14} />
            Refer
          </Link>
          <Link
            href="/quote"
            className="px-6 py-2.5 bg-[var(--primary)] text-[var(--primary-foreground)] text-sm tracking-wide hover:opacity-90 transition-opacity"
          >
            Get Quote
          </Link>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[var(--background)]/98 backdrop-blur-md border-b border-[var(--border)]">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg py-3 text-[var(--foreground)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 text-center px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] text-sm tracking-wide"
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
