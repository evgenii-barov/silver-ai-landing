import assert from "node:assert/strict";
import test from "node:test";
import worker from "./worker.mjs";

const env = {
  SITE_ORIGIN: "https://example.org",
  GROUP_CHAT_ID: "-123",
  FALLBACK_CHAT_ID: "456",
  BOT_TOKEN: "1:fake",
  APPLICATIONS: { limit: async () => ({ success: true }) },
};

async function submit(t, replies, { origin = env.SITE_ORIGIN, contact = "test@example.com", config = env } = {}) {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.redirect, "manual");
    const body = JSON.parse(options.body);
    calls.push([url.split("/").pop(), body.chat_id]);
    const response = replies.shift();
    if (response instanceof Error) throw response;
    return Response.json(response);
  });
  const form = new FormData();
  form.set("name", "Тест");
  form.set("contact", contact);
  form.set("chat_id", "789");
  const body = new Response(form);
  const buffer = await body.arrayBuffer();
  const request = new Request("https://worker.example.org/apply", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": body.headers.get("Content-Type"),
      "Content-Length": String(buffer.byteLength),
    },
    body: buffer,
  });
  const result = await worker.fetch(request, config);
  if (origin === env.SITE_ORIGIN) {
    assert.equal(result.headers.get("Access-Control-Allow-Origin"), origin);
    assert.deepEqual(await result.json(), { ok: result.status === 200 });
  }
  return { status: result.status, calls };
}

const group = { ok: true, result: { id: -123, type: "supergroup" } };
const sent = (id) => ({ ok: true, result: { message_id: 1, chat: { id } } });
const getChat = ["getChat", "-123"];
const toGroup = ["sendMessage", "-123"];
const toOwner = ["sendMessage", "456"];

for (const [name, replies, status, calls] of [
  ["group unavailable", [{ ok: false, error_code: 400 }, sent(456)], 200, [getChat, toOwner]],
  ["group active", [group, sent(-123)], 200, [getChat, toGroup]],
  ["cannot post", [group, { ok: false, error_code: 403 }, sent(456)], 200, [getChat, toGroup, toOwner]],
  ["no channel posts", [{ result: { id: -123, type: "channel" } }, sent(456)], 200, [getChat, toOwner]],
  ["no retry on timeout", [group, new Error("timeout")], 502, [getChat, toGroup]],
  ["mismatched receipt", [group, sent(789)], 502, [getChat, toGroup]],
  ["no access to either chat", [{ ok: false }, { ok: false }], 502, [getChat, toOwner]],
]) {
  test(name, async (t) => {
    assert.deepEqual(await submit(t, replies), { status, calls });
  });
}

test("reject unrelated origins", async (t) => {
  assert.deepEqual(await submit(t, [], { origin: "https://other.example" }), { status: 403, calls: [] });
});
test("reject invalid contact", async (t) => {
  assert.deepEqual(await submit(t, [], { contact: "123" }), { status: 400, calls: [] });
});
test("limit repeated requests", async (t) => {
  const config = { ...env, APPLICATIONS: { limit: async () => ({ success: false }) } };
  assert.deepEqual(await submit(t, [], { config }), { status: 429, calls: [] });
});
