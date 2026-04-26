const steps = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "Connect with our concierge team for a personalized assessment of your needs. We listen carefully to understand your requirements and timeline.",
    note: "Schedule a call or request a callback at your convenience.",
  },
  {
    number: "02",
    title: "Custom Proposal",
    description:
      "Receive a detailed, transparent proposal tailored to your specific needs. No hidden fees, no surprises—just clear pricing and comprehensive service details.",
    note: "Proposals delivered within 24 hours.",
  },
  {
    number: "03",
    title: "Scheduled Service",
    description:
      "Your dedicated project manager coordinates every detail. From arrival time to completion, expect seamless communication throughout the process.",
    note: "Real-time updates via SMS or email.",
  },
  {
    number: "04",
    title: "Exceptional Results",
    description:
      "Experience the AI1 difference. Our post-service walkthrough ensures your complete satisfaction before we consider the job complete.",
    note: "100% satisfaction guarantee.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-[var(--secondary)]/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            How It Works
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            A Seamless Experience
          </h2>
          <p className="text-[var(--muted-foreground)] mt-4">
            From your first inquiry to project completion, every step is
            designed for your convenience and peace of mind.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="text-6xl font-serif text-[var(--primary)]/10 mb-4">
                {step.number}
              </div>
              <h3 className="font-serif text-xl text-[var(--foreground)] mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-3">
                {step.description}
              </p>
              <p className="text-xs text-[var(--primary)] font-medium">
                {step.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
