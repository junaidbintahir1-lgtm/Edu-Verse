import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

/* EduVerse · eduverse_notify_educator
   Emails the owner when a teacher sends a verification request. The browser sends NO teacher details:
   this function reads the signed-in teacher's own request from the database and sends it through Gmail.
   Secrets (Edge Functions → Secrets): GMAIL_USER (the sending Gmail address), GMAIL_APP_PASSWORD (16 letters, no spaces),
   optional NOTIFY_TO (where to send; default is GMAIL_USER). SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are already there. */

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const reply = (status: number, body: unknown = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL"), service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const gUser = Deno.env.get("GMAIL_USER"), gPass = Deno.env.get("GMAIL_APP_PASSWORD");
    if (!url || !service || !gUser || !gPass) return reply(500, { error: "SERVER_NOT_READY" });
    const admin = createClient(url, service);

    const auth = req.headers.get("Authorization") ?? "";
    if (!auth.startsWith("Bearer ")) return reply(401, { error: "AUTH_REQUIRED" });
    const { data: { user }, error: authError } = await admin.auth.getUser(auth.slice(7));
    if (authError || !user) return reply(401, { error: "AUTH_REQUIRED" });

    const { data: t } = await admin.from("teacher_requests").select("*").eq("user_id", user.id).maybeSingle();
    if (!t || t.status !== "pending") return reply(404, { error: "NO_REQUEST" });
    /* one email per submission: skip if this request was already announced */
    if (t.notified_at && new Date(t.notified_at).getTime() >= new Date(t.created_at).getTime()) return reply(200, { sent: false });

    const html = `<h3>New educator request</h3>
<p><b>Account:</b> ${esc(user.email)}</p>
<p><b>School:</b> ${esc(t.school)}<br><b>City:</b> ${esc(t.city)}<br><b>Subjects:</b> ${esc(t.subjects)}<br>
<b>School email:</b> ${esc(t.school_email)}<br><b>School contact:</b> ${esc(t.contact_name)} · ${esc(t.contact)}<br>
<b>Proof code:</b> ${esc(t.code)}</p>
<p>Open your owner page → Educator requests → Approve or Reject.</p>`;

    const client = new SMTPClient({
      connection: { hostname: "smtp.gmail.com", port: 465, tls: true, auth: { username: gUser, password: gPass } },
    });
    try {
      await client.send({
        from: `EduVerse <${gUser}>`,
        to: Deno.env.get("NOTIFY_TO") || gUser,
        subject: `New educator request: ${String(t.school).slice(0, 60)}`,
        content: "A new educator request is waiting. Open your owner page → Educator requests.",
        html,
      });
    } finally {
      try { await client.close(); } catch { /* ignore */ }
    }
    await admin.from("teacher_requests").update({ notified_at: new Date().toISOString() }).eq("user_id", user.id);
    return reply(200, { sent: true });
  } catch (e) {
    console.error("eduverse_notify_educator", e);
    return reply(500, { error: "SERVER_ERROR" });
  }
});
