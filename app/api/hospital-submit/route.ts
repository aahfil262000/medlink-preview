import { type NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { hospitalSchema } from "@/lib/validators";
import { sendNotificationEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = hospitalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("hospitals")
    .insert([parsed.data])
    .select()
    .single();

  if (error) {
    console.error("Hospital insert error:", error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  if (process.env.ADMIN_NOTIFICATION_EMAIL && process.env.RESEND_API_KEY) {
    void sendNotificationEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL,
      subject: `New hospital: ${data.company_name} (${data.specialty_needed})`,
      type: "hospital",
      data,
    }).catch((err) => console.error("Hospital notify error:", err));
  }

  return NextResponse.json({ ok: true, id: data.id });
}
