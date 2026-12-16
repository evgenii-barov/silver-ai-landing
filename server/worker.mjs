import { applicationText, deliver } from "./telegram.mjs";

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/apply") return new Response(null, { status: 404 });
    if (request.headers.get("Origin") !== env.SITE_ORIGIN) {
      return new Response(null, { status: 403 });
    }
    const headers = {
      "Access-Control-Allow-Origin": env.SITE_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
      "Cache-Control": "no-store",
      Vary: "Origin",
    };
    const reply = (status) => Response.json({ ok: status === 200 }, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return reply(405);
    if (!request.headers.get("Content-Type")?.startsWith("multipart/form-data;")) return reply(415);
    const length = Number(request.headers.get("Content-Length"));
    if (!Number.isSafeInteger(length) || length < 1 || length > 4096) return reply(413);

    const key = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!(await env.APPLICATIONS.limit({ key })).success) return reply(429);
    let text;
    try {
      text = applicationText(await request.formData());
    } catch {
      return reply(400);
    }
    try {
      await deliver(text, env);
      return reply(200);
    } catch {
      return reply(502);
    }
  },
};
