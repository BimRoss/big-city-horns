// Cloudflare Pages Function — POST /api/contact
// Validates the contact form payload and emails it via Resend.
// Required env vars (set in CF Pages → Settings → Env Variables):
//   RESEND_API_KEY   — Resend API key
//   CONTACT_TO       — destination address (e.g. Thebigcityhorns@gmail.com)
//   CONTACT_FROM     — verified sending address (e.g. inquiries@horns.makeacompany.ai)

interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}

interface Payload {
  name?: string;
  email?: string;
  phone?: string;
  event_date?: string;
  venue?: string;
  guests?: string;
  event_type?: string;
  message?: string;
  company?: string; // honeypot
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]!));

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  // Honeypot — bots fill this; humans never see it.
  if (body.company && body.company.trim() !== "") {
    return new Response("ok", { status: 200 });
  }

  const required = ["name", "email", "event_date", "event_type"] as const;
  for (const k of required) {
    if (!body[k] || String(body[k]).trim() === "") {
      return new Response(`Missing field: ${k}`, { status: 400 });
    }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email!)) {
    return new Response("Invalid email", { status: 400 });
  }

  const rows: [string, string][] = [
    ["Name", body.name!],
    ["Email", body.email!],
    ["Phone", body.phone || "—"],
    ["Event date", body.event_date!],
    ["Event type", body.event_type!],
    ["Venue / city", body.venue || "—"],
    ["Guest count", body.guests || "—"],
    ["Message", body.message || "—"],
  ];

  const html = `
    <div style="font-family:Inter,system-ui,sans-serif;max-width:560px">
      <h2 style="font-family:Georgia,serif;color:#7A1F2B">New booking inquiry — Big City Horns</h2>
      <table style="width:100%;border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#555;width:160px"><strong>${esc(
                k,
              )}</strong></td><td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-wrap">${esc(
                String(v),
              )}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="color:#888;font-size:12px;margin-top:24px">Sent from horns.makeacompany.ai</p>
    </div>
  `;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: body.email,
      subject: `New inquiry: ${body.name} — ${body.event_date}`,
      html,
      text,
    }),
  });

  if (!resendRes.ok) {
    const err = await resendRes.text();
    return new Response(`Email delivery failed: ${err}`, { status: 502 });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
};
