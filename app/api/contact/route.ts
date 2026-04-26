import { NextResponse } from "next/server";
import { storeLead } from "@/lib/leads";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, company, service, timeline, details } = body;

    if (!firstName || !lastName || !email || !service) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const leadId = `c-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    await storeLead({
      id: leadId,
      type: "contact",
      status: "new",
      createdAt: new Date().toISOString(),
      name: `${firstName} ${lastName}`,
      email,
      phone,
      company,
      service,
      timeline,
      details,
    });

    console.log(`[Contact] Lead ${leadId}: ${firstName} ${lastName} <${email}> — ${service}`);

    return NextResponse.json({
      success: true,
      message: "Your consultation request has been received. We will contact you via WhatsApp.",
    });
  } catch (error) {
    console.error("[Contact] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
