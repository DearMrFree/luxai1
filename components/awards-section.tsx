import { AI1_DATA } from "@/lib/data";
import { Award } from "lucide-react";

const featuredIn = ["Forbes", "WSJ", "Bloomberg", "TechCrunch", "Mercury News"];

export function AwardsSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Recognition
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            Award-Winning Excellence
          </h2>
          <p className="text-[var(--muted-foreground)] mt-4">
            Our commitment to exceptional service has been recognized by
            industry leaders and publications across the nation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {AI1_DATA.awards.map((award) => (
            <div
              key={award.title}
              className="p-6 border border-[var(--border)] hover:border-[var(--primary)]/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <Award size={16} className="text-[var(--primary)]" />
                <span className="text-xs text-[var(--primary)] font-medium">
                  {award.year}
                </span>
              </div>
              <h3 className="font-serif text-lg text-[var(--foreground)]">
                {award.title}
              </h3>
              <p className="text-xs text-[var(--muted-foreground)] mt-1">
                {award.org}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs tracking-widest text-[var(--muted-foreground)] uppercase mb-6">
            As Featured In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {featuredIn.map((name) => (
              <span
                key={name}
                className="text-lg font-serif text-[var(--muted-foreground)]/40"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
