import { centres, programmes, whatsappLink } from "./content.ts";
import type { Enquiry } from "./validation.ts";

export function enquiryWhatsAppLink(data: Enquiry) {
  const centre =
    centres.find((c) => c.slug === data.centre)?.name ||
    "Help me choose a centre";
  const programme =
    programmes.find((p) => p.id === data.programme)?.name ||
    "Help me choose a programme";
  const preferences: Record<string, string> = {
    flexible: "I'm flexible",
    "weekday-morning": "Weekday mornings",
    "weekday-evening": "Weekday evenings",
    weekend: "Weekends",
  };
  return whatsappLink(
    [
      `Hi SSBA! I'd like to discuss my ${data.type} enquiry.`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      ...(data.email ? [`Email: ${data.email}`] : []),
      `Centre: ${centre}`,
      `Programme: ${programme}`,
      `Preferred time: ${preferences[data.preference]}`,
      ...(data.message ? [`Message: ${data.message}`] : []),
      "I agree that SSBA may contact me about this enquiry.",
    ].join("\n"),
  );
}
