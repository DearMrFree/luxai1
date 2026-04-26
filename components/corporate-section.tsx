"use client";
import Link from "next/link";
import { Building2, Users, Briefcase, Clock } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Office Relocations",
    description: "Seamless transitions for offices of any size with minimal disruption to your operations.",
  },
  {
    icon: Users,
    title: "Executive Moving",
    description: "White-glove relocation services for C-suite executives and their families.",
  },
  {
    icon: Briefcase,
    title: "Corporate Accounts",
    description: "Dedicated account management with preferred pricing and priority scheduling.",
  },
  {
    icon: Clock,
    title: "After-Hours Service",
    description: "Flexible scheduling including evenings and weekends to minimize business impact.",
  },
];

export function CorporateSection() {
  return (
    <section className="py-24 bg-[var(--foreground)] text-[var(--background)]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-xs tracking-widest uppercase opacity-60">
                Corporate Services
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl mt-4">
                Enterprise-Grade Solutions for Discerning Businesses
              </h2>
              <p className="mt-4 opacity-70 leading-relaxed">
                From Fortune 500 headquarters to boutique firms, we deliver
                corporate relocation and property services with the
                professionalism your business demands.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center px-8 py-3 bg-[var(--background)] text-[var(--foreground)] hover:opacity-90 transition-opacity text-sm"
              >
                Request Corporate Quote
              </Link>
              <a
                href="tel:4088728340"
                className="inline-flex items-center justify-center px-8 py-3 border border-[var(--background)]/30 hover:border-[var(--background)]/60 transition-colors text-sm"
              >
                Call (408) 872-8340
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 border border-[var(--background)]/10 hover:border-[var(--background)]/20 transition-colors"
              >
                <feature.icon size={24} className="opacity-60 mb-4" />
                <h3 className="font-serif text-lg mb-2">{feature.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
