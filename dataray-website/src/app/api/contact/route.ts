import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { sendBusinessNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, organization, topic, message } = parsed.data;

    await sendBusinessNotification({
      subject: `[DataRay Inquiry] ${topic} — ${fullName}`,
      replyTo: email,
      text: [
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Organization: ${organization || "N/A"}`,
        `Topic: ${topic}`,
        "",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { ok: false, message: "Unable to process inquiry right now." },
      { status: 500 }
    );
  }
}
