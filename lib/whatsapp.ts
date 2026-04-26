const WHATSAPP_NUMBER = "14084010958";

export function buildContactWhatsAppUrl(lead: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  timeline?: string;
  details?: string;
}): string {
  const lines = [
    `Hi AI1! I'd like to request a consultation.`,
    ``,
    `*Name:* ${lead.firstName} ${lead.lastName}`,
    `*Email:* ${lead.email}`,
  ];
  if (lead.phone) lines.push(`*Phone:* ${lead.phone}`);
  if (lead.company) lines.push(`*Company:* ${lead.company}`);
  lines.push(`*Service Needed:* ${lead.service}`);
  if (lead.timeline) lines.push(`*Timeline:* ${lead.timeline}`);
  if (lead.details) {
    lines.push(``);
    lines.push(`*Details:*`);
    lines.push(lead.details);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildQuoteWhatsAppUrl(lead: {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  services: string[];
  propertyType: string;
  urgency: string;
  total: number;
  details?: string;
}): string {
  const lines = [
    `Hi AI1! I'd like to get a quote for the following services:`,
    ``,
    `*Services:* ${lead.services.join(", ")}`,
    `*Property Type:* ${lead.propertyType}`,
    `*Timeline:* ${lead.urgency}`,
    `*Estimated Total:* $${lead.total.toLocaleString()}+`,
    ``,
    `*Name:* ${lead.name}`,
    `*Email:* ${lead.email}`,
  ];
  if (lead.phone) lines.push(`*Phone:* ${lead.phone}`);
  if (lead.address) lines.push(`*Address:* ${lead.address}`);
  if (lead.details) {
    lines.push(``);
    lines.push(`*Additional Details:*`);
    lines.push(lead.details);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
