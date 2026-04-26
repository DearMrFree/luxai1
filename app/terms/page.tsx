import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Terms of Service | All In One (AI1)",
  description: "Terms of service for All In One (AI1) Bay Area home services.",
};

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Legal
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            Terms of Service
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-4">
            Last updated: April 2025
          </p>

          <div className="mt-12 space-y-8 text-[var(--muted-foreground)] leading-relaxed">
            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                1. Services
              </h2>
              <p>
                All In One (AI1) LLC provides moving, landscaping, hauling,
                gutter maintenance, pressure washing, and related home services
                in the San Francisco Bay Area. All services are subject to
                availability and scheduling.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                2. Estimates & Pricing
              </h2>
              <p>
                Estimates provided through our website are preliminary and
                subject to change based on on-site assessment. Final pricing is
                confirmed in writing before work begins. Estimates are valid for
                14 days unless otherwise stated.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                3. Scheduling & Cancellation
              </h2>
              <p>
                Cancellations made 48 hours before scheduled service receive a
                full refund. Cancellations within 48 hours may incur a 50% fee.
                We reserve the right to reschedule services due to weather, safety
                concerns, or other circumstances beyond our control.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                4. Liability & Insurance
              </h2>
              <p>
                AI1 LLC carries $2 million in general liability insurance and
                workers&apos; compensation coverage. We take reasonable care to
                protect your property. Pre-existing damage, hidden conditions,
                and unmarked hazards are not the responsibility of AI1 LLC.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                5. Payment
              </h2>
              <p>
                Payment is due upon completion of services unless otherwise
                agreed in writing. We accept cash, check, Zelle, ACH, and major
                credit cards. Late payments may result in suspension of services
                and may incur additional fees.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                6. Client Responsibilities
              </h2>
              <p>
                Clients agree to provide reasonable access to the property,
                remove fragile or valuable items from work areas, disclose known
                hazards, and secure pets before service begins.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                7. Contact
              </h2>
              <p>
                For questions about these terms, contact us at (408) 872-8340 or{" "}
                <a
                  href="mailto:luxservicesbayarea@gmail.com"
                  className="text-[var(--primary)] underline"
                >
                  luxservicesbayarea@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
