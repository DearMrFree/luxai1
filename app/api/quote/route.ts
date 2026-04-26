import { NextResponse } from "next/server";
import { storeLead } from "@/lib/leads";

const servicePricing: Record<string, number> = {
  "residential-moving": 200,
  "fine-art": 350,
  landscaping: 500,
  "property-concierge": 750,
  "pressure-washing": 135,
  "gutter-care": 400,
};

const serviceNames: Record<string, string> = {
  "residential-moving": "White-Glove Relocation",
  "fine-art": "Fine Art & Valuables Handling",
  landscaping: "Estate Landscaping",
  "property-concierge": "Property Concierge",
  "pressure-washing": "Surface & Exterior Restoration",
  "gutter-care": "Gutter & Roof Care",
};

const propertyMultipliers: Record<string, number> = {
  residential: 1.0,
  condo: 0.8,
  commercial: 1.5,
  estate: 2.0,
};

const urgencyMultipliers: Record<string, number> = {
  flexible: 0.9,
  standard: 1.0,
  priority: 1.15,
  emergency: 1.3,
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      services,
      propertyType,
      urgency,
      firstName,
      lastName,
      email,
      phone,
      address,
      details,
    } = body;

    if (
      !services ||
      !Array.isArray(services) ||
      services.length === 0 ||
      !firstName ||
      !email
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const propertyMult = propertyMultipliers[propertyType] || 1.0;
    const urgencyMult = urgencyMultipliers[urgency] || 1.0;

    let baseTotal = 0;
    const breakdown = services.map((serviceId: string) => {
      const base = servicePricing[serviceId] || 200;
      const adjusted = Math.round(base * propertyMult * urgencyMult);
      baseTotal += adjusted;
      return {
        service: serviceNames[serviceId] || serviceId,
        basePrice: base,
        adjustedPrice: adjusted,
        price: adjusted,
      };
    });

    const estimate = {
      subtotal: baseTotal,
      total: baseTotal,
      breakdown,
      propertyMultiplier: propertyMult,
      urgencyMultiplier: urgencyMult,
      note: "This is an estimate. Final pricing may vary based on on-site assessment.",
    };

    const fullName = lastName ? `${firstName} ${lastName}` : firstName;
    const leadId = `q-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    await storeLead({
      id: leadId,
      type: "quote",
      status: "new",
      createdAt: new Date().toISOString(),
      name: fullName,
      email,
      phone,
      address,
      details,
      services: services.map((s: string) => serviceNames[s] || s),
      propertyType,
      urgency,
      total: baseTotal,
      breakdown: breakdown.map((b) => ({ service: b.service, price: b.price })),
    });

    console.log(`[Quote] Lead ${leadId}: ${fullName} <${email}> — $${baseTotal}`);

    return NextResponse.json({
      success: true,
      estimate,
      message: `Thank you, ${firstName}. Your estimated quote is $${baseTotal.toLocaleString()}+. A member of our team will contact you within 24 hours to finalize details.`,
    });
  } catch (error) {
    console.error("[Quote] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
