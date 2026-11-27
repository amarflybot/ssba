export const centreIds = [
  "dhanori",
  "kharadi",
  "wagholi-awhalwadi",
  "mundhwa",
  "wagholi-ivy-estate",
  "wagholi-bakori",
  "not-sure",
];
export const programmeIds = [
  "beginner",
  "intermediate",
  "advanced",
  "weekend",
  "not-sure",
];
export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  centre: string;
  programme: string;
  preference: string;
  message: string;
  type: string;
  consent: true;
};
export function validateEnquiry(
  input: unknown,
): { ok: true; data: Enquiry } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { ok: false, errors: { form: "Please send a valid enquiry." } };
  const b = input as Record<string, unknown>;
  const str = (key: string) =>
    typeof b[key] === "string" ? (b[key] as string).trim() : "";
  const name = str("name");
  const phone = str("phone").replace(/[\s()-]/g, "");
  const email = str("email");
  const centre = str("centre");
  const programme = str("programme");
  const preference = str("preference");
  const message = str("message");
  const type = str("type");
  if (name.length < 2 || name.length > 80 || /[<>\x00-\x1f]/.test(name))
    errors.name = "Please enter your name (2–80 characters).";
  if (!/^\+?[1-9]\d{9,14}$/.test(phone))
    errors.phone =
      "Enter a valid phone number, including country code if outside India.";
  if (email && (email.length > 254 || !/^\S+@\S+\.\S+$/.test(email)))
    errors.email = "Please enter a valid email address.";
  if (!centreIds.includes(centre))
    errors.centre = "Choose a centre, or select “Help me choose”.";
  if (!programmeIds.includes(programme))
    errors.programme = "Choose a programme, or select “Not sure yet”.";
  if (
    !["weekday-morning", "weekday-evening", "weekend", "flexible"].includes(
      preference,
    )
  )
    errors.preference = "Choose a preferred time.";
  if (message.length > 1500)
    errors.message = "Please keep your message within 1,500 characters.";
  if (!["trial", "general", "career", "partnership"].includes(type))
    errors.form = "Please select a valid enquiry type.";
  if (b.consent !== true)
    errors.consent =
      "Please agree that SSBA may contact you about this enquiry.";
  if (str("website"))
    errors.form =
      "Your enquiry could not be accepted. Please call the academy.";
  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      name,
      phone,
      email,
      centre,
      programme,
      preference,
      message,
      type,
      consent: true,
    },
  };
}
