export function applicationText(form) {
  const name = form.get("name");
  const contact = form.get("contact");
  if (
    typeof name !== "string" || !name.trim() || name.length > 100 ||
    typeof contact !== "string" || contact.length > 254 ||
    /[\u0000-\u001f\u007f\u2028\u2029]/.test(name + contact)
  ) throw new Error("Invalid application");

  const value = contact.trim();
  const digits = value.replace(/\D/g, "");
  const phone = /^\+?[\d ()-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
  if (!phone && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    throw new Error("Invalid contact");
  }
  return [
    "Silver AI · Заявка на тестирование",
    "",
    "Имя: " + name.trim(),
    "Телефон или почта: " + value,
  ].join("\n");
}

// Keep credentials and destination IDs out of browser responses and error logs.
async function telegram(token, method, payload, signal) {
  const response = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
    method: "POST",
    redirect: "manual",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
  if (response.status >= 300 && response.status < 400) throw new Error("Unexpected redirect");
  return response.json();
}

export async function deliver(text, env) {
  const token = env.BOT_TOKEN?.trim();
  const group = env.GROUP_CHAT_ID?.trim();
  const personal = env.FALLBACK_CHAT_ID?.trim();
  if (!/^\d+:[\w-]+$/.test(token) || !/^-[1-9]\d*$/.test(group) || !/^[1-9]\d*$/.test(personal)) {
    throw new Error("Invalid Telegram configuration");
  }

  const signal = AbortSignal.timeout(11000);
  const send = (chat_id) => telegram(token, "sendMessage", {
    chat_id, text, link_preview_options: { is_disabled: true },
  }, signal);

  // Check on every submission so adding the bot takes effect without a redeploy.
  // A channel can also have a negative ID. Never post applicants' details there.
  const { result: chat } = await telegram(token, "getChat", { chat_id: group }, signal);
  const available = String(chat?.id) === group && ["group", "supergroup"].includes(chat?.type);
  let destination = available ? group : personal;
  let data = await send(destination);
  // Only retry on a definite rejection. A timeout may mean Telegram already sent it.
  if (available && data.ok === false && [400, 403].includes(data.error_code)) {
    destination = personal;
    data = await send(personal);
  }
  if (!data.ok || String(data.result?.chat?.id) !== destination || !data.result.message_id) {
    throw new Error("Telegram did not confirm delivery");
  }
}
