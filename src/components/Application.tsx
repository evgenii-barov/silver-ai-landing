import together from "../assets/people/together.webp";
import togetherSmall from "../assets/people/together-720.webp";
import { type SubmitEvent, useState } from "react";
import { Logo, type StoryProps } from "./Common";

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
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form
      data-reveal="rise"
      onSubmit={submit}
      method="post"
      onChange={() => setStatus("idle")}
      aria-labelledby="form-title"
      className="rounded-3xl bg-white p-4 shadow-(--panel-shadow) lg:rounded-[2rem] lg:p-[3vw]"
    >
      <h3 id="form-title" className="subhead">
        Ваши контакты
      </h3>
      <p className="mt-[0.4375rem] text-[1.0625rem]/[1.5625rem] text-(--body)">
        Достаточно телефона или электронной почты.
      </p>
      <fieldset
        disabled={status === "pending"}
        className="mt-2.5 grid gap-2 text-[0.9375rem]/[1.375rem] font-bold lg:mt-[0.9375rem] lg:gap-[0.9375rem]"
      >
        <label>
          Ваше имя
          <input
            className="field"
            name="name"
            autoComplete="name"
            enterKeyHint="next"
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
            enterKeyHint="send"
            autoCorrect="off"
            spellCheck={false}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
        </label>
        <button
          type="submit"
          className="cta mt-0.5 cursor-pointer disabled:cursor-wait disabled:opacity-70 lg:w-3/4"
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

export function Application({ forSelf }: StoryProps) {
  return (
    <section id="apply" className="bg-(--mist)">
      <div className="wrap block-pad grid items-center gap-6 md:grid-cols-2 md:gap-[6%]">
        <div className="max-md:contents">
          <div>
            <p data-reveal="rise" className="eyebrow tracking-widest">
              Заявка на тестирование
            </p>
            <h2 data-reveal="title" className="headline mt-[0.6875rem] lg:mt-5">
              {forSelf ? "Попробуйте сами" : "Начните с разговора"}
            </h2>
            <p data-reveal="copy" className="lead mt-3">
              {forSelf
                ? "Расскажем, как начать разговор с голосовым помощником."
                : "Расскажем, как попробовать голосового помощника."}
            </p>
          </div>
          <img
            data-reveal="media"
            src={together}
            srcSet={`${togetherSmall} 720w, ${together} 1881w`}
            sizes="(min-width: 768px) 43vw, 91vw"
            width="1881"
            height="836"
            loading="lazy"
            decoding="async"
            alt="Мама и взрослый сын вместе пробуют голосового помощника"
            className="w-full object-cover max-md:order-last md:mt-6 aspect-[342/184] rounded-2xl md:aspect-[530/234] md:rounded-[1.125rem]"
          />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap grid min-h-34.5 grid-cols-[auto_1fr] items-center pt-4 md:min-h-30 md:grid-cols-[1fr_auto_1fr] md:pt-0">
      <div className="flex">
        <Logo />
      </div>
      <p className="caption text-right md:col-start-3">Общение и забота</p>
      <a
        className="nav-link col-span-2 w-30 justify-self-center md:col-span-1 md:col-start-2 md:row-start-1"
        href="#top"
      >
        К началу
      </a>
    </footer>
  );
}
