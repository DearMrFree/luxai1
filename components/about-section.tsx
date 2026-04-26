import { Star, Shield, Leaf, Award } from "lucide-react";

const qualities = [
  {
    icon: Star,
    title: "Uncompromising Quality",
    description: "Every team member is background-checked, professionally trained, and committed to excellence.",
  },
  {
    icon: Shield,
    title: "Personalized Service",
    description: "Dedicated project managers ensure seamless communication and tailored solutions for your needs.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "Eco-conscious operations with recycling programs and environmentally responsible disposal.",
  },
  {
    icon: Award,
    title: "Industry Recognition",
    description: "Multiple awards for service excellence and customer satisfaction in the Bay Area.",
  },
];

const credentials = [
  "Licensed & Bonded",
  "$2M Liability Insurance",
  "BBB A+ Rating",
  "AMSA ProMover Certified",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[var(--secondary)]/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
              Our Story
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-[var(--foreground)]">
              Built on Trust, Driven by Excellence
            </h2>
            <p className="text-[var(--muted-foreground)] leading-relaxed">
              Since 1996, All In One (AI1) has set the standard for premium home
              services. What began as a commitment to doing things differently
              has grown into the Bay Area&apos;s most trusted name in luxury
              moving, landscaping, and property care.
            </p>
            <div className="flex items-center gap-3 p-4 bg-[var(--card)] border border-[var(--border)] inline-flex">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <div>
                <span className="font-serif text-lg text-[var(--foreground)]">
                  4.9/5
                </span>
                <span className="text-xs text-[var(--muted-foreground)] ml-2">
                  Average rating from 500+ verified reviews
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] bg-[var(--primary)]/10 border border-[var(--border)] flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 border-2 border-[var(--primary)]/30 flex items-center justify-center">
                  <div className="w-12 h-12 border border-[var(--primary)]/30" />
                </div>
                <p className="font-serif text-3xl text-[var(--primary)]">
                  AI1
                </p>
                <p className="text-xs tracking-[0.3em] text-[var(--muted-foreground)] uppercase mt-2">
                  Since 1996
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-center mb-12">
            <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
              What Sets Us Apart
            </span>
            <h3 className="font-serif text-3xl mt-4 text-[var(--foreground)]">
              A Different Standard of Service
            </h3>
            <p className="text-[var(--muted-foreground)] mt-4 max-w-xl mx-auto">
              We believe luxury isn&apos;t just about what we do—it&apos;s about how we
              do it. Every interaction, every detail, every moment is an
              opportunity to exceed expectations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualities.map((q) => (
              <div
                key={q.title}
                className="p-6 bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/30 transition-colors"
              >
                <q.icon
                  size={24}
                  className="text-[var(--primary)] mb-4"
                />
                <h4 className="font-serif text-lg text-[var(--foreground)] mb-2">
                  {q.title}
                </h4>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {q.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            {credentials.map((cred) => (
              <span
                key={cred}
                className="px-4 py-2 text-xs tracking-wider text-[var(--primary)] border border-[var(--primary)]/20 uppercase"
              >
                {cred}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
