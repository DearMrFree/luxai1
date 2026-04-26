"use client";
import Link from "next/link";
import { ArrowRight, Shield, Clock, Star } from "lucide-react";

const trustBadges = [
  { icon: Shield, text: "Fully Insured" },
  { icon: Star, text: "5-Star Rated" },
  { icon: Clock, text: "Same-Day Service" },
];

const marqueeItems = [
  "Moving",
  "Landscaping",
  "Hauling",
  "Gutter Cleaning",
  "Estate Services",
  "Corporate Relocation",
];

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-[var(--secondary)]/50" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--primary)]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 pt-32 pb-12 relative">
        {/* Trust badges */}
        <div className="flex flex-wrap items-center gap-6 mb-12">
          {trustBadges.map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]"
            >
              <badge.icon size={16} className="text-[var(--primary)]" />
              <span>{badge.text}</span>
            </div>
          ))}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className="fill-amber-400 text-amber-400"
              />
            ))}
            <span className="text-sm text-[var(--muted-foreground)] ml-1">
              500+ Reviews
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left - Main content */}
          <div className="lg:col-span-5 space-y-8">
            <span className="inline-block text-xs tracking-widest text-[var(--primary)] uppercase bg-[var(--primary)]/10 px-4 py-2">
              Est. 1996 | Bay Area
            </span>
            <h1 className="font-serif text-5xl lg:text-7xl leading-tight text-[var(--foreground)]">
              Luxury at Your Doorstep
            </h1>
            <p className="text-[var(--muted-foreground)] text-lg leading-relaxed">
              Where white-glove service meets uncompromising excellence. Trusted
              by Fortune 500 executives and discerning homeowners throughout the
              Bay Area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
              >
                Get Your Proposal
                <ArrowRight size={18} />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 border border-[var(--foreground)]/20 text-[var(--foreground)] hover:bg-[var(--foreground)]/5 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Center - Hero image */}
          <div className="lg:col-span-3">
            <div className="relative aspect-[3/4] overflow-hidden shadow-2xl bg-[var(--muted)]">
              <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/20 to-[var(--primary)]/40 flex items-center justify-center">
                <div className="text-center text-[var(--primary-foreground)]">
                  <div className="w-20 h-20 mx-auto mb-4 border-2 border-[var(--primary-foreground)]/50 flex items-center justify-center">
                    <div className="w-10 h-10 border border-[var(--primary-foreground)]/50" />
                  </div>
                  <p className="font-serif text-2xl">AI1</p>
                  <p className="text-xs tracking-widest uppercase mt-1">
                    Bay Area
                  </p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-[var(--background)]/95 backdrop-blur-sm p-4 border border-[var(--border)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider">
                      Clients
                    </p>
                    <p className="font-serif text-xl text-[var(--foreground)]">
                      2,500+
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider">
                      Since
                    </p>
                    <p className="font-serif text-xl text-[var(--foreground)]">
                      1996
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider">
                      Rating
                    </p>
                    <p className="font-serif text-xl text-[var(--foreground)]">
                      4.9/5
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Promise card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[var(--card)] p-8 border border-[var(--border)] space-y-4">
              <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
                Our Promise
              </span>
              <p className="text-[var(--foreground)] leading-relaxed">
                At All In One (AI1), we deliver an experience that{" "}
                <span className="underline decoration-[var(--primary)]/30 underline-offset-4">
                  transcends ordinary service
                </span>
                . Every detail is orchestrated with precision, every interaction
                handled with care.
              </p>
              <ul className="space-y-3 text-sm text-[var(--muted-foreground)]">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full" />
                  Background-checked professionals
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full" />
                  $2M liability coverage
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full" />
                  100% satisfaction guarantee
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-y border-[var(--border)] py-4 overflow-hidden mt-8">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(3)].map((_, setIndex) => (
            <div key={setIndex} className="flex items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${setIndex}-${item}`}
                  className="mx-8 text-sm tracking-widest uppercase text-[var(--muted-foreground)]"
                >
                  {item}
                  <span className="ml-8 text-[var(--primary)]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
