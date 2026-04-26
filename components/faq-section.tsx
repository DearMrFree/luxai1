"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AI1_DATA } from "@/lib/data";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
              FAQ
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
              Common Questions
            </h2>
            <p className="text-[var(--muted-foreground)] mt-4">
              Everything you need to know about our services. Can&apos;t find the
              answer you&apos;re looking for? Our concierge team is here to help.
            </p>
            <div className="mt-8 p-6 bg-[var(--card)] border border-[var(--border)]">
              <p className="text-sm text-[var(--muted-foreground)] mb-3">
                Need more help?
              </p>
              <p className="text-xs text-[var(--muted-foreground)]">
                Our team is available 7 days a week to answer your questions.
              </p>
              <a
                href="tel:4088728340"
                className="inline-block mt-4 text-[var(--primary)] text-sm font-medium hover:underline"
              >
                (408) 872-8340
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-2">
            {AI1_DATA.faq.map((item, index) => (
              <div key={index} className="border border-[var(--border)]">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-[var(--foreground)] pr-8">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[var(--muted-foreground)] transition-transform shrink-0 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5">
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
