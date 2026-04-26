"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AI1_DATA } from "@/lib/data";

export function ServicesSection() {
  const [activeService, setActiveService] = useState(0);
  const services = AI1_DATA.services;
  const active = services[activeService];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Services
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            Crafted for Those Who Demand Excellence
          </h2>
          <p className="text-[var(--muted-foreground)] mt-4">
            Comprehensive property and relocation services for discerning
            private clients and world-class organisations.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Service list */}
          <div className="lg:col-span-5 space-y-2">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`w-full text-left p-5 border transition-all duration-300 ${
                  activeService === index
                    ? "border-[var(--primary)] bg-[var(--primary)]/5"
                    : "border-[var(--border)] hover:border-[var(--primary)]/30"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[var(--primary)] font-mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-[var(--foreground)]">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                      {service.category}
                    </p>
                  </div>
                  {activeService === index && (
                    <ArrowRight
                      size={16}
                      className="ml-auto text-[var(--primary)]"
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Active service detail */}
          <div className="lg:col-span-7">
            <div className="bg-[var(--card)] border border-[var(--border)] p-8 lg:p-12 h-full">
              <div className="space-y-6">
                <div>
                  <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
                    {active.category}
                  </span>
                  <h3 className="font-serif text-3xl mt-2 text-[var(--foreground)]">
                    {active.title}
                  </h3>
                </div>
                <p className="text-[var(--muted-foreground)] leading-relaxed">
                  {active.description}
                </p>
                <div>
                  <h4 className="text-sm font-medium text-[var(--foreground)] mb-4 tracking-wide">
                    What&apos;s Included
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {active.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[var(--muted-foreground)]"
                      >
                        <Check
                          size={16}
                          className="text-[var(--primary)] mt-0.5 shrink-0"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/quote"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 transition-opacity text-sm"
                  >
                    Request a Proposal
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center px-8 py-3 border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors text-sm"
                  >
                    Schedule a consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
