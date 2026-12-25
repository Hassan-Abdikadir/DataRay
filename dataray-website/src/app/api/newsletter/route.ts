import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";
import { sendBusinessNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    await sendBusinessNotification({
      subject: `[DataRay Newsletter] New subscriber: ${parsed.data.email}`,
      text: `New newsletter subscription request from: ${parsed.data.email}`,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter API error:", error);
    return NextResponse.json(
      { ok: false, message: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}
