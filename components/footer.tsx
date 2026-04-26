import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const serviceLinks = [
  { href: "/#services", label: "Moving" },
  { href: "/#services", label: "Landscaping" },
  { href: "/#services", label: "Hauling" },
  { href: "/#services", label: "Gutter Cleaning" },
  { href: "/#services", label: "Pressure Washing" },
  { href: "/#services", label: "Property Concierge" },
];

const companyLinks = [
  { href: "/#about", label: "About Us" },
  { href: "/quote", label: "Get a Quote" },
  { href: "/#contact", label: "Contact" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/accessibility", label: "Accessibility" },
];

const YELP_URL = "https://www.yelp.com/biz/lux-services-bay-area-san-jose";

export function Footer() {
  return (
    <footer className="bg-[var(--foreground)] text-[var(--background)]">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-[var(--background)]/50 flex items-center justify-center">
                <div className="w-5 h-5 border border-[var(--background)]/50" />
              </div>
              <div>
                <span className="font-serif text-lg block leading-tight">
                  All In One
                </span>
                <span className="text-[10px] tracking-[0.2em] opacity-60 uppercase">
                  AI1 Bay Area
                </span>
              </div>
            </Link>
            <p className="text-sm opacity-60 leading-relaxed">
              Where white-glove service meets uncompromising excellence. Serving
              the Bay Area since 1996.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 opacity-60">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 opacity-60">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 opacity-60">
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="tel:4088728340"
                className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                <Phone size={16} />
                (408) 872-8340
              </a>
              <a
                href="mailto:luxservicesbayarea@gmail.com"
                className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                <Mail size={16} />
                luxservicesbayarea@gmail.com
              </a>
              <div className="flex items-start gap-3 text-sm opacity-70">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  531 Lasuen Mall #20051
                  <br />
                  Stanford, CA 94305
                </span>
              </div>
              <a
                href={YELP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-[#FF1A1A] text-white text-xs font-medium rounded hover:bg-[#e01717] transition-colors w-fit"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.271 7.124c-.752-1.476-1.563-2.873-2.428-4.208-.424-.654-1.135-.944-1.827-.748-.731.207-1.264.862-1.335 1.641-.133 1.456.137 3.65.807 6.533.086.368.344.666.695.802.352.136.746.094 1.063-.113l3.71-2.423c.376-.246.577-.653.543-1.1-.033-.446-.296-.818-.696-1.004l-.532.62z" />
                </svg>
                Find Us on Yelp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--background)]/10">
        <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-40">
            &copy; {new Date().getFullYear()} All In One (AI1). All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs opacity-40 hover:opacity-70 transition-opacity"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs opacity-40 hover:opacity-70 transition-opacity"
            >
              Terms
            </Link>
            <Link
              href="/accessibility"
              className="text-xs opacity-40 hover:opacity-70 transition-opacity"
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
