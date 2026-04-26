import { put, list } from "@vercel/blob";

export interface Lead {
  id: string;
  type: "contact" | "quote";
  status: "new" | "contacted" | "in-progress" | "closed" | "won";
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  services?: string[];
  timeline?: string;
  details?: string;
  propertyType?: string;
  urgency?: string;
  total?: number;
  address?: string;
  breakdown?: { service: string; price: number }[];
  notes?: string;
}

export async function storeLead(lead: Lead): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.log("[Leads] No blob storage configured — lead stored in logs only:", JSON.stringify(lead));
    return false;
  }

  try {
    const blob = new Blob([JSON.stringify(lead)], { type: "application/json" });
    await put(`leads/${lead.id}.json`, blob, {
      access: "public",
      addRandomSuffix: false,
    });
    return true;
  } catch (error) {
    console.error("[Leads] Failed to store lead:", error);
    return false;
  }
}

export async function getLeads(limit = 100): Promise<Lead[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return [];

  try {
    const { blobs } = await list({ prefix: "leads/", limit });
    const leads: Lead[] = [];

    for (const blob of blobs) {
      try {
        const res = await fetch(blob.url);
        if (res.ok) {
          const lead = await res.json() as Lead;
          leads.push(lead);
        }
      } catch {
        continue;
      }
    }

    leads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return leads;
  } catch (error) {
    console.error("[Leads] Failed to fetch leads:", error);
    return [];
  }
}

export async function getLead(id: string): Promise<Lead | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;

  try {
    const { blobs } = await list({ prefix: `leads/${id}.json`, limit: 1 });
    if (blobs.length === 0) return null;

    const res = await fetch(blobs[0].url);
    if (!res.ok) return null;
    return await res.json() as Lead;
  } catch (error) {
    console.error("[Leads] Failed to fetch lead:", error);
    return null;
  }
}

export async function updateLeadStatus(id: string, status: Lead["status"], notes?: string): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;

  try {
    const lead = await getLead(id);
    if (!lead) return false;

    lead.status = status;
    if (notes !== undefined) lead.notes = notes;

    const blob = new Blob([JSON.stringify(lead)], { type: "application/json" });
    await put(`leads/${id}.json`, blob, {
      access: "public",
      addRandomSuffix: false,
    });
    return true;
  } catch (error) {
    console.error("[Leads] Failed to update lead:", error);
    return false;
  }
}

export async function getLeadStats(): Promise<{
  total: number;
  new: number;
  contacted: number;
  inProgress: number;
  closed: number;
  won: number;
  contacts: number;
  quotes: number;
}> {
  const leads = await getLeads(500);

  return {
    total: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    inProgress: leads.filter((l) => l.status === "in-progress").length,
    closed: leads.filter((l) => l.status === "closed").length,
    won: leads.filter((l) => l.status === "won").length,
    contacts: leads.filter((l) => l.type === "contact").length,
    quotes: leads.filter((l) => l.type === "quote").length,
  };
}
