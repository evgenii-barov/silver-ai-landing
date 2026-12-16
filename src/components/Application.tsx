import { type SubmitEvent, useState } from "react";
import { Logo, PhotoPlaceholder } from "./Common";

const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();
const messages = {
  idle: "После разговора вы сами решите, участвовать ли.",
  pending: "Отправляем заявку…",
  success: "Заявка отправлена. Спасибо!",
  unavailable: "Приём заявок пока не подключён. Данные не отправлены.",
  error: "Не удалось отправить заявку. Попробуйте ещё раз позже.",
};

function validContact(value: string) {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digits = value.replace(/\D/g, "");
  return (
    email.test(value) || (/^\+?[\d\s()-]+$/.test(value) && digits.length >= 7 && digits.length <= 15)
  );
}

function ContactForm() {
  const [status, setStatus] = useState<keyof typeof messages>("idle");
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const contact = String(data.get("contact")).trim();
    const input = form.elements.namedItem("contact") as HTMLInputElement;
    if (!validContact(contact)) {
      input.setCustomValidity("Введите номер телефона или адрес электронной почты.");
      input.reportValidity();
      return;
    }
    if (!endpoint?.startsWith("https://")) {
      setStatus("unavailable");
      return;
    }
    data.set("name", String(data.get("name")).trim());
    data.set("contact", contact);
    setStatus("pending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form
      onSubmit={submit}
      method="post"
      onChange={() => setStatus("idle")}
      aria-labelledby="form-title"
      className="rounded-3xl bg-white p-4 shadow-(--panel-shadow) lg:rounded-[32px] lg:px-10 lg:pt-9 lg:pb-[29px]"
    >
      <h3 id="form-title" className="subhead">
        Ваши контакты
      </h3>
      <p className="mt-[7px] max-w-[283px] text-[17px]/[25px] text-(--body)">
        Достаточно телефона или электронной почты.
      </p>
      <fieldset
        disabled={status === "pending"}
        className="mt-2.5 grid max-w-[438px] gap-2 text-[15px]/[22px] font-bold lg:mt-[15px] lg:gap-[15px]"
      >
        <label>
          Ваше имя
          <input
            className="field"
            name="name"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            maxLength={100}
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Телефон или почта
          <input
            className="field"
            name="contact"
            placeholder="Как с вами связаться"
            required
            maxLength={254}
            autoCapitalize="none"
            spellCheck={false}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
        </label>
        <button
          type="submit"
          className="cta mt-0.5 cursor-pointer disabled:cursor-wait disabled:opacity-70 lg:w-[340px] lg:max-w-full"
        >
          Отправить
        </button>
      </fieldset>
      <p role="status" className="caption mt-2 lg:mt-4">
        {messages[status]}
      </p>
    </form>
  );
}

export function Application() {
  return (
    <section id="apply" className="bg-(--mist)">
      <div className="wrap grid items-start gap-6 pt-11 pb-[30px] md:grid-cols-[1fr_47.33%] md:gap-[3%] lg:py-[81px]">
        <div className="lg:pt-[49px]">
          <p className="eyebrow tracking-widest">Заявка на тестирование</p>
          <h2 className="headline mt-[11px] lg:mt-5">Начните с разговора</h2>
          <p className="lead mt-3 max-w-[530px] text-[19px]/[27px] lg:mt-[9px] lg:text-2xl/[33px]">
            Расскажем, как попробовать голосового помощника.
          </p>
          <PhotoPlaceholder className="mt-6 aspect-[342/184] max-w-[530px] rounded-2xl md:aspect-[530/234] md:rounded-[18px]" />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap grid min-h-[138px] grid-cols-[auto_1fr] items-center pt-4 md:min-h-[120px] md:grid-cols-[1fr_auto_1fr] md:pt-0">
      <div className="flex">
        <Logo />
      </div>
      <p className="caption text-right md:col-start-3">Общение и забота</p>
      <a
        className="nav-link col-span-2 w-[120px] justify-self-center md:col-span-1 md:col-start-2 md:row-start-1"
        href="#top"
      >
        К началу
      </a>
    </footer>
  );
}
