import { NextResponse } from "next/server";
import { getLeads, getLeadStats } from "@/lib/leads";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "");

  if (token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get("limit") || "50");

    const [leads, stats] = await Promise.all([
      getLeads(limit),
      getLeadStats(),
    ]);

    return NextResponse.json({ leads, stats });
  } catch (error) {
    console.error("[Admin] Error fetching leads:", error);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}
