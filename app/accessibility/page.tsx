import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Accessibility | All In One (AI1)",
  description: "Accessibility statement for All In One (AI1) Bay Area home services.",
};

export default function AccessibilityPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Commitment
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            Accessibility Statement
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-4">
            Last updated: April 2025
          </p>

          <div className="mt-12 space-y-8 text-[var(--muted-foreground)] leading-relaxed">
            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Our Commitment
              </h2>
              <p>
                All In One (AI1) is committed to ensuring digital accessibility
                for people with disabilities. We are continually improving the
                user experience for everyone and applying the relevant
                accessibility standards.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Standards
              </h2>
              <p>
                We aim to conform to the Web Content Accessibility Guidelines
                (WCAG) 2.1 Level AA. These guidelines explain how to make web
                content more accessible to people with a wide array of
                disabilities.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Measures We Take
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Semantic HTML structure for screen readers</li>
                <li>Sufficient color contrast ratios throughout the site</li>
                <li>Keyboard navigation support for all interactive elements</li>
                <li>Alt text for meaningful images</li>
                <li>Clear and consistent navigation</li>
                <li>Responsive design for all device sizes</li>
                <li>Form labels and error messages for all inputs</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Feedback
              </h2>
              <p>
                We welcome your feedback on the accessibility of our website.
                Please let us know if you encounter any barriers:
              </p>
              <ul className="mt-3 space-y-1">
                <li>
                  Phone:{" "}
                  <a
                    href="tel:4088728340"
                    className="text-[var(--primary)] underline"
                  >
                    (408) 872-8340
                  </a>
                </li>
                <li>
                  Email:{" "}
                  <a
                    href="mailto:luxservicesbayarea@gmail.com"
                    className="text-[var(--primary)] underline"
                  >
                    luxservicesbayarea@gmail.com
                  </a>
                </li>
              </ul>
              <p className="mt-3">
                We try to respond to accessibility feedback within 2 business
                days.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
