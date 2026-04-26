import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Privacy Policy | All In One (AI1)",
  description: "Privacy policy for All In One (AI1) Bay Area home services.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Legal
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-4">
            Last updated: April 2025
          </p>

          <div className="mt-12 space-y-8 text-[var(--muted-foreground)] leading-relaxed">
            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Information We Collect
              </h2>
              <p>
                We collect information you provide directly to us, such as when
                you request a quote, fill out a form, or contact us. This may
                include your name, email address, phone number, property
                address, and details about services you&apos;re interested in.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                How We Use Your Information
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Respond to your inquiries and provide requested services</li>
                <li>Send you quotes, estimates, and service confirmations</li>
                <li>Communicate with you about your projects</li>
                <li>Improve our services and website experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Information Sharing
              </h2>
              <p>
                We do not sell, trade, or rent your personal information to third
                parties. We may share information with trusted service providers
                who assist us in operating our business, provided they agree to
                keep your information confidential.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Data Security
              </h2>
              <p>
                We implement appropriate security measures to protect your
                personal information against unauthorized access, alteration,
                disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Your Rights
              </h2>
              <p>
                You may request access to, correction of, or deletion of your
                personal information at any time by contacting us at{" "}
                <a
                  href="mailto:luxservicesbayarea@gmail.com"
                  className="text-[var(--primary)] underline"
                >
                  luxservicesbayarea@gmail.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[var(--foreground)] mb-3">
                Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact
                us at (408) 872-8340 or{" "}
                <a
                  href="mailto:luxservicesbayarea@gmail.com"
                  className="text-[var(--primary)] underline"
                >
                  luxservicesbayarea@gmail.com
                </a>
                .
              </p>
              <p className="mt-2">
                All In One (AI1)
                <br />
                531 Lasuen Mall #20051
                <br />
                Stanford, CA 94305
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
