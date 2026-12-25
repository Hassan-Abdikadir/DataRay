import { Resend } from "resend";

interface SendNotificationInput {
  subject: string;
  text: string;
  replyTo?: string;
}

export async function sendBusinessNotification({
  subject,
  text,
  replyTo,
}: SendNotificationInput): Promise<{ sent: boolean; mode: "resend" | "log" }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL || "noreply@dataray.so";
  const to = process.env.CONTACT_TO_EMAIL || "info@dataray.so";

  if (!apiKey) {
    console.info("[DataRay Email Fallback]", { to, subject, replyTo });
    return { sent: true, mode: "log" };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from,
    to,
    subject,
    text,
    replyTo,
  });

  return { sent: true, mode: "resend" };
}
