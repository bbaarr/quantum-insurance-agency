import { servicePages } from "@/lib/site-content";

/**
 * Contact form delivery. The visitor's browser checks the fields and sends the
 * enquiry straight to Formspree, which emails it to the office. (Sending from
 * the server made Formspree file enquiries as spam.) The form address is public
 * by design — Formspree's own spam filter and honeypot protect it.
 */
export const formspreeEndpoint = "https://formspree.io/f/mdegaebl";

export type EnquiryField = "name" | "phone" | "email" | "service" | "message" | "consent";

export interface EnquiryResult {
  status: "success" | "error";
  message: string;
  /** The field the error is about, so the form can mark it and move focus to it. */
  field?: EnquiryField;
}

const serviceOptions = [...servicePages.map((service) => service.navTitle), "אחר"];

const SEND_FAILED = "לא הצלחנו לשלוח את הפנייה כרגע. אפשר לנסות שוב או ליצור קשר ישירות.";

function readText(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendEnquiry(formData: FormData): Promise<EnquiryResult> {
  const name = readText(formData, "name").replace(/\s+/g, " ");
  const phone = readText(formData, "phone");
  const email = readText(formData, "email");
  const service = readText(formData, "service");
  const message = readText(formData, "message");

  // Honeypot: people never see this field; bots fill it in.
  if (readText(formData, "_gotcha")) {
    return { status: "error", message: "לא הצלחנו לקבל את הפנייה. אפשר לנסות שוב או ליצור קשר ישירות." };
  }

  if (!name || name.length > 120) {
    return { status: "error", field: "name", message: "שם מלא: נא למלא שם של עד 120 תווים." };
  }

  if (!/^[0-9+().\s-]{7,30}$/.test(phone)) {
    return {
      status: "error",
      field: "phone",
      message: "טלפון: נא להזין מספר טלפון של 7 ספרות לפחות, לדוגמה 050-1234567.",
    };
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      field: "email",
      message: "כתובת דוא״ל: נא להזין כתובת תקינה, לדוגמה name@example.com.",
    };
  }

  if (message.length > 1000) {
    return { status: "error", field: "message", message: "הודעה: אפשר לכתוב עד 1,000 תווים." };
  }

  if (service && !serviceOptions.includes(service)) {
    return { status: "error", field: "service", message: "תחום: נא לבחור תחום מהרשימה." };
  }

  if (readText(formData, "consent") !== "yes") {
    return {
      status: "error",
      field: "consent",
      message: "כדי שנוכל לחזור אליכם, יש לאשר יצירת קשר בנוגע לפנייה.",
    };
  }

  try {
    const response = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        "שם": name,
        "טלפון": phone,
        email,
        "תחום": service || "לא צוין",
        "הודעה": message || "לא צורפה הודעה",
        _replyto: email,
        _subject: "פנייה חדשה דרך אתר קוואנטום",
      }),
    });

    if (!response.ok) return { status: "error", message: SEND_FAILED };
    return { status: "success", message: "הפנייה נשלחה למשרד. תודה — נחזור אליכם לפי הפרטים שמסרתם." };
  } catch {
    return { status: "error", message: SEND_FAILED };
  }
}
