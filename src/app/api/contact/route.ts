import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";
import { site } from "@/lib/site";

// Rate limiting is a Vercel Firewall rule on this path (see README).
export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });
  const { name, email, subject, message, company } = parsed.data;
  if (company) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "unavailable" }, { status: 503 });

  const { error } = await new Resend(key).emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: site.email,
    replyTo: email,
    subject: `Portfolio: ${subject}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  if (error) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
