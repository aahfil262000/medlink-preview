import { Resend } from "resend";

type NotificationArgs = {
  to: string;
  subject: string;
  type: "doctor" | "hospital";
  data: Record<string, unknown>;
};

const HIDDEN_FIELDS = new Set([
  "id",
  "created_at",
  "updated_at",
  "internal_notes",
  "status",
]);

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  return new Resend(key);
}

export async function sendNotificationEmail({
  to,
  subject,
  type,
  data,
}: NotificationArgs) {
  const rows = Object.entries(data)
    .filter(([k]) => !HIDDEN_FIELDS.has(k))
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#8A7F6E;font-size:12px;text-transform:uppercase;letter-spacing:2px;">${k.replace(/_/g, " ")}</td><td style="padding:6px 12px;">${v ?? "—"}</td></tr>`,
    )
    .join("");

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const html = `
    <div style="font-family:Georgia,serif;background:#F5F1EA;padding:40px;color:#1A1612;">
      <h1 style="font-size:32px;font-weight:400;font-style:italic;color:#B8946A;margin:0 0 8px;">
        New ${type} submission
      </h1>
      <p style="color:#8A7F6E;font-size:13px;letter-spacing:2px;text-transform:uppercase;margin:0 0 24px;">
        Medlink GCC
      </p>
      <table style="width:100%;background:white;border:1px solid rgba(31,27,22,0.12);">${rows}</table>
      <p style="margin-top:24px;font-size:13px;color:#8A7F6E;">
        Open the admin dashboard: <a href="${siteUrl}/admin">${siteUrl}/admin</a>
      </p>
    </div>
  `;

  const from =
    process.env.RESEND_FROM_EMAIL ?? "Medlink GCC <onboarding@resend.dev>";

  return getResend().emails.send({
    from,
    to,
    subject,
    html,
  });
}
