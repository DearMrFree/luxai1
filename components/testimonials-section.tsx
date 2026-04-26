"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AI1_DATA } from "@/lib/data";

const corporateLogos = [
  "Stanford University",
  "Google",
  "Meta",
  "Salesforce",
  "VMware",
  "Apple",
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const testimonials = AI1_DATA.testimonials;

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () =>
    setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-[var(--card)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            Trusted by Industry Leaders
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Quote
              size={48}
              className="text-[var(--primary)]/20 mb-6 mx-auto"
            />
            <blockquote className="text-center">
              <p className="font-serif text-xl lg:text-2xl text-[var(--foreground)] leading-relaxed italic">
                &ldquo;{testimonials[active].quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-serif text-lg">
                  {testimonials[active].initials}
                </div>
                <div className="text-left">
                  <p className="font-medium text-[var(--foreground)]">
                    {testimonials[active].name}
                  </p>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    {testimonials[active].title}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {testimonials[active].location}
                  </p>
                </div>
              </div>
            </blockquote>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 border border-[var(--border)] flex items-center justify-center hover:bg-[var(--muted)] transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm text-[var(--muted-foreground)]">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
              <button
                onClick={next}
                className="w-10 h-10 border border-[var(--border)] flex items-center justify-center hover:bg-[var(--muted)] transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Corporate logos */}
        <div className="mt-16 pt-12 border-t border-[var(--border)]">
          <p className="text-center text-xs tracking-widest text-[var(--muted-foreground)] uppercase mb-8">
            Serving executives and teams from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {corporateLogos.map((logo) => (
              <span
                key={logo}
                className="text-sm font-medium text-[var(--muted-foreground)]/60 tracking-wider uppercase"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
