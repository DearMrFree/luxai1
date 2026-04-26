"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { buildQuoteWhatsAppUrl } from "@/lib/whatsapp";

const serviceOptions = [
  { id: "residential-moving", name: "White-Glove Relocation", price: "$200+" },
  { id: "fine-art", name: "Fine Art & Valuables Handling", price: "$350+" },
  { id: "landscaping", name: "Estate Landscaping", price: "$500+" },
  { id: "property-concierge", name: "Property Concierge", price: "$750+" },
  { id: "pressure-washing", name: "Surface & Exterior Restoration", price: "$135/hr" },
  { id: "gutter-care", name: "Gutter & Roof Care", price: "$400+" },
];

const propertyTypes = [
  { id: "residential", label: "Residential Home" },
  { id: "condo", label: "Condo / Apartment" },
  { id: "commercial", label: "Commercial Property" },
  { id: "estate", label: "Estate / Luxury Home" },
];

const urgencyOptions = [
  { id: "flexible", label: "Flexible (Save 10%)", note: "No rush — schedule at mutual convenience" },
  { id: "standard", label: "Standard", note: "Within 1-2 weeks" },
  { id: "priority", label: "Priority (+15%)", note: "Within 3-5 business days" },
  { id: "emergency", label: "Emergency (+30%)", note: "24-48 hours" },
];

type Step = 0 | 1 | 2 | 3;

export default function QuotePage() {
  const [step, setStep] = useState<Step>(0);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [propertyType, setPropertyType] = useState("residential");
  const [urgency, setUrgency] = useState("standard");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    details: "",
  });
  const [result, setResult] = useState<{ message: string; estimate?: { total: number } } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const canProceed = () => {
    if (step === 0) return selectedServices.length > 0;
    if (step === 1) return true;
    if (step === 2) return formData.firstName && formData.email;
    return false;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          services: selectedServices,
          propertyType,
          urgency,
          ...formData,
        }),
      });
      const data = await res.json();
      setResult(data);
      setStep(3);

      if (data.success && data.estimate) {
        const fullName = formData.lastName
          ? `${formData.firstName} ${formData.lastName}`
          : formData.firstName;
        const whatsappUrl = buildQuoteWhatsAppUrl({
          name: fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          services: selectedServices.map(
            (s) =>
              serviceOptions.find((opt) => opt.id === s)?.name || s
          ),
          propertyType,
          urgency,
          total: data.estimate.total,
          details: formData.details,
        });
        window.open(whatsappUrl, "_blank");
      }
    } catch {
      setResult({ message: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <div className="border-b border-[var(--border)]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-[var(--primary)] flex items-center justify-center">
              <div className="w-4 h-4 border border-[var(--primary)]" />
            </div>
            <span className="font-serif text-sm">All In One</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-xs tracking-widest text-[var(--primary)] uppercase">
            Proposal Builder
          </span>
          <h1 className="font-serif text-4xl mt-4 text-[var(--foreground)]">
            Build Your Custom Proposal
          </h1>
          <p className="text-[var(--muted-foreground)] mt-3">
            Select your services, tell us about your property, and receive an instant estimate.
          </p>
        </div>

        {/* Progress */}
        {step < 3 && (
          <div className="flex items-center justify-center gap-2 mb-12">
            {["Services", "Details", "Contact"].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 flex items-center justify-center text-sm ${
                    i <= step
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] text-[var(--muted-foreground)]"
                  }`}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className="text-xs text-[var(--muted-foreground)] hidden sm:block">
                  {label}
                </span>
                {i < 2 && (
                  <div className="w-12 h-px bg-[var(--border)] mx-2" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Step 0: Select services */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-6">
              Select Your Services
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {serviceOptions.map((service) => (
                <button
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`text-left p-5 border transition-all ${
                    selectedServices.includes(service.id)
                      ? "border-[var(--primary)] bg-[var(--primary)]/5"
                      : "border-[var(--border)] hover:border-[var(--primary)]/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[var(--foreground)]">
                        {service.name}
                      </p>
                      <p className="text-sm text-[var(--muted-foreground)] mt-1">
                        {service.price}
                      </p>
                    </div>
                    {selectedServices.includes(service.id) && (
                      <Check size={18} className="text-[var(--primary)]" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Property details */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-[var(--foreground)] mb-6">
                Property Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {propertyTypes.map((pt) => (
                  <button
                    key={pt.id}
                    onClick={() => setPropertyType(pt.id)}
                    className={`text-left p-4 border transition-all ${
                      propertyType === pt.id
                        ? "border-[var(--primary)] bg-[var(--primary)]/5"
                        : "border-[var(--border)] hover:border-[var(--primary)]/30"
                    }`}
                  >
                    <p className="font-medium text-[var(--foreground)]">
                      {pt.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl text-[var(--foreground)] mb-4">
                Timeline
              </h3>
              <div className="space-y-3">
                {urgencyOptions.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setUrgency(u.id)}
                    className={`w-full text-left p-4 border transition-all ${
                      urgency === u.id
                        ? "border-[var(--primary)] bg-[var(--primary)]/5"
                        : "border-[var(--border)] hover:border-[var(--primary)]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-[var(--foreground)]">
                          {u.label}
                        </p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-1">
                          {u.note}
                        </p>
                      </div>
                      {urgency === u.id && (
                        <Check size={18} className="text-[var(--primary)]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Contact info */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-6">
              Your Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      firstName: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm focus:border-[var(--primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                  Last Name
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      lastName: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm focus:border-[var(--primary)] focus:outline-none"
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
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm focus:border-[var(--primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm focus:border-[var(--primary)] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                Property Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    address: e.target.value,
                  }))
                }
                className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm focus:border-[var(--primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">
                Additional Details
              </label>
              <textarea
                rows={4}
                value={formData.details}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: e.target.value,
                  }))
                }
                className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] text-sm focus:border-[var(--primary)] focus:outline-none resize-none"
                placeholder="Tell us about your specific needs..."
              />
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {step === 3 && result && (
          <div className="text-center py-16 space-y-6">
            <div className="w-20 h-20 mx-auto bg-[var(--primary)]/10 flex items-center justify-center">
              <Check size={36} className="text-[var(--primary)]" />
            </div>
            <h2 className="font-serif text-3xl text-[var(--foreground)]">
              Your Estimate Is Ready
            </h2>
            <p className="text-[var(--muted-foreground)] max-w-md mx-auto">
              {result.message}
            </p>
            {result.estimate && (
              <div className="inline-block p-6 bg-[var(--card)] border border-[var(--border)]">
                <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider">
                  Estimated Total
                </p>
                <p className="font-serif text-4xl text-[var(--foreground)] mt-2">
                  ${result.estimate.total.toLocaleString()}+
                </p>
                <p className="text-xs text-[var(--muted-foreground)] mt-2">
                  Final price confirmed after on-site assessment
                </p>
              </div>
            )}
            <p className="text-sm text-[var(--muted-foreground)] mt-2">
              A WhatsApp message has been opened with your quote details.
              Just tap send to connect with us instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href={result.estimate ? buildQuoteWhatsAppUrl({
                  name: formData.lastName ? `${formData.firstName} ${formData.lastName}` : formData.firstName,
                  email: formData.email,
                  phone: formData.phone,
                  address: formData.address,
                  services: selectedServices.map(s => serviceOptions.find(opt => opt.id === s)?.name || s),
                  propertyType,
                  urgency,
                  total: result.estimate.total,
                  details: formData.details,
                }) : '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#25D366] text-white text-sm font-medium hover:bg-[#1da851] transition-colors"
              >
                <MessageCircle size={16} />
                Send via WhatsApp
              </a>
              <Link
                href="/"
                className="px-8 py-3 border border-[var(--border)] text-[var(--foreground)] text-sm hover:bg-[var(--muted)] transition-colors text-center"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        {step < 3 && (
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-[var(--border)]">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => (s - 1) as Step)}
                className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <div />
            )}
            {step < 2 ? (
              <button
                onClick={() => setStep((s) => (s + 1) as Step)}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-8 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] text-sm hover:opacity-90 transition-opacity disabled:opacity-40"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canProceed() || submitting}
                className="flex items-center gap-2 px-8 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] text-sm hover:opacity-90 transition-opacity disabled:opacity-40"
              >
                {submitting ? "Submitting..." : "Get Your Estimate"}
                {!submitting && <ArrowRight size={16} />}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
