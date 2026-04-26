"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageCircle } from "lucide-react";
import { buildContactWhatsAppUrl } from "@/lib/whatsapp";

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "(408) 872-8340",
    sub: "Mon-Sat, 7AM - 7PM PST",
    href: "tel:4088728340",
  },
  {
    icon: Mail,
    label: "Email",
    value: "luxservicesbayarea@gmail.com",
    sub: "We respond within 2 hours",
    href: "mailto:luxservicesbayarea@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "531 Lasuen Mall #20051",
    sub: "Stanford, CA 94305",
    href: null,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Same-Day Quotes",
    sub: "For most service requests",
    href: null,
  },
];

const serviceOptions = [
  "Residential Moving",
  "Corporate Relocation",
  "Landscaping Design",
  "Landscape Maintenance",
  "Hauling & Removal",
  "Gutter Maintenance",
  "Pressure Washing",
  "Property Concierge",
  "Multiple Services",
];

export function ContactSection() {
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    timeline: "",
    details: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit");
      }

      const whatsappUrl = buildContactWhatsAppUrl(formState);
      window.open(whatsappUrl, "_blank");

      setStatus("success");
      setFormState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        timeline: "",
        details: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left - Contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
                Contact
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl mt-4 text-[var(--foreground)]">
                Let&apos;s Discuss Your Project
              </h2>
              <p className="text-[var(--muted-foreground)] mt-4">
                Whether you&apos;re planning an executive relocation, estate
                transformation, or require ongoing property care, our team is
                ready to craft a solution tailored to your needs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="p-4 border border-[var(--border)] hover:border-[var(--primary)]/30 transition-colors"
                >
                  <item.icon
                    size={18}
                    className="text-[var(--primary)] mb-3"
                  />
                  <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors block mt-1"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[var(--foreground)] mt-1">
                      {item.value}
                    </p>
                  )}
                  <p className="text-xs text-[var(--muted-foreground)] mt-1">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-[var(--card)] border border-[var(--border)]">
              <h4 className="font-serif text-lg text-[var(--foreground)] mb-2">
                Need a detailed proposal?
              </h4>
              <p className="text-sm text-[var(--muted-foreground)] mb-4">
                Use our interactive proposal builder to specify your exact needs
                and get an instant estimate.
              </p>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 text-sm text-[var(--primary)] font-medium hover:underline"
              >
                Start Your Proposal
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              <span className="text-xs px-3 py-1.5 border border-[var(--border)] text-[var(--muted-foreground)]">
                BBB A+ Rated
              </span>
              <span className="text-xs px-3 py-1.5 border border-[var(--border)] text-[var(--muted-foreground)]">
                Licensed & Insured
              </span>
              <span className="text-xs px-3 py-1.5 border border-[var(--border)] text-[var(--muted-foreground)]">
                AMSA Certified
              </span>
            </div>
          </div>

          {/* Right - Contact form */}
          <div className="lg:col-span-7">
            <div className="bg-[var(--card)] border border-[var(--border)] p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-[var(--foreground)] mb-2">
                Request a Consultation
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-8">
                Complete the form below and a member of our team will contact
                you within 2 hours.
              </p>

              {status === "success" ? (
                <div className="py-16 text-center space-y-6 animate-[fadeInUp_0.6s_ease-out]">
                  <div className="relative w-20 h-20 mx-auto">
                    <div className="absolute inset-0 bg-[var(--primary)]/10 rounded-full animate-[ping_1.5s_ease-out_1]" />
                    <div className="relative w-20 h-20 bg-[var(--primary)]/10 rounded-full flex items-center justify-center">
                      <svg
                        width="36"
                        height="36"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-[var(--primary)]"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-serif text-3xl text-[var(--foreground)] mb-2">
                      Request Received
                    </h4>
                    <p className="text-[var(--muted-foreground)] max-w-sm mx-auto">
                      A member of our concierge team will contact you within
                      <strong className="text-[var(--foreground)]"> 2 hours</strong>.
                    </p>
                  </div>
                  <p className="text-sm text-[var(--muted-foreground)] mt-2">
                    A WhatsApp message has been opened with your details.
                    Just tap send to connect with us instantly.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <a
                      href={buildContactWhatsAppUrl(formState)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white text-sm font-medium hover:bg-[#1da851] transition-colors"
                    >
                      <MessageCircle size={16} />
                      Open WhatsApp
                    </a>
                    <button
                      onClick={() => setStatus("idle")}
                      className="text-sm text-[var(--primary)] hover:underline"
                    >
                      Submit another request
                    </button>
                  </div>
                  <div className="mt-6 pt-6 border-t border-[var(--border)]">
                    <p className="text-sm text-[var(--muted-foreground)] mb-3">Know someone who could use our services?</p>
                    <Link
                      href="/refer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium hover:bg-[var(--primary)]/20 transition-colors border border-[var(--primary)]/20"
                    >
                      🎁 Refer a Friend &amp; Earn Rewards
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formState.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formState.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                      Company (if applicable)
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                        Service Needed *
                      </label>
                      <select
                        name="service"
                        required
                        value={formState.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                        Preferred Timeline
                      </label>
                      <select
                        name="timeline"
                        value={formState.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors"
                      >
                        <option value="">Select timeline</option>
                        <option value="within-1-week">Within 1 week</option>
                        <option value="1-2-weeks">1-2 weeks</option>
                        <option value="within-a-month">Within a month</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      name="details"
                      rows={4}
                      value={formState.details}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-600">{errorMessage}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full px-8 py-4 bg-[var(--primary)] text-[var(--primary-foreground)] text-sm tracking-wide hover:opacity-90 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {status === "submitting" ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending your request...
                      </>
                    ) : (
                      "Submit Consultation Request"
                    )}
                  </button>

                  <p className="text-xs text-[var(--muted-foreground)] text-center">
                    By submitting, you agree to our{" "}
                    <Link href="/privacy" className="underline">
                      privacy policy
                    </Link>
                    . We never share your information.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
