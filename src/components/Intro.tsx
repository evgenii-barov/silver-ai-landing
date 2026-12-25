import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { playOpening } from "../opening";
import { peoplePhoto, showPeople } from "../people";
import devices from "../assets/upscaled/devices.webp";
import { ApplyLink, Logo, type StoryProps } from "./Common";

const links = [
  ["features", "Возможности"],
  ["signals", "Сигналы"],
  ["audience", "Для кого"],
  ["start", "Как начать"],
];

function IdeaButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      disabled
      title="Кнопка пока недоступна"
      className={`items-center justify-center gap-2 rounded-full border border-(--line) px-4 py-3 text-sm font-bold text-(--muted) ${className}`}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9Zm0 3h6m-5 2h4" />
      </svg>
      У меня есть идея по проекту
    </button>
  );
}

interface IntroProps extends StoryProps {
  onChoose: (personal: boolean) => void;
}

function AudienceSwitch({ forSelf, onChoose }: IntroProps) {
  return (
    <fieldset className="audience-switch">
      <legend className="sr-only">Для кого вы выбираете Silver AI?</legend>
      {[false, true].map((personal) => (
        <label key={String(personal)}>
          <input
            type="radio"
            className="sr-only"
            name="audience"
            value={personal ? "self" : "family"}
            checked={forSelf === personal}
            onChange={() => onChoose(personal)}
          />
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <circle cx={personal ? 12 : 9} cy="7.5" r="4" />
            <path
              d={
                personal
                  ? "M4 21a8 7 0 0 1 16 0"
                  : "M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 7.5M18 15a6 6 0 0 1 4 6"
              }
            />
          </svg>
          {personal ? "Для себя" : "Для близкого"}
        </label>
      ))}
    </fieldset>
  );
}

function Navigation() {
  return (
    <nav aria-label="Разделы сайта" className="hidden gap-[0.1875rem] lg:flex">
      {links.map(([id, text]) => (
        <a key={id} href={`#${id}`} className="nav-link w-30 lg:max-xl:w-28">
          {text}
        </a>
      ))}
    </nav>
  );
}

function MobileMenu({ forSelf }: StoryProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const conversationLink = ["conversation", "Общение с Silver AI"];
  const signalsLink = ["signals", "Уведомления"];
  const devicesLink = ["devices", "Устройства"];
  const sections = [
    ...(forSelf
      ? [conversationLink, links[0], devicesLink, signalsLink]
      : [signalsLink, links[0], devicesLink, conversationLink]),
    ...links.slice(2),
    ["faq", "Частые вопросы"],
  ];

  useEffect(() => {
    const dialog = menu.current;
    const desktop = matchMedia("(min-width: 64rem)");
    function close() {
      dialog?.close();
    }
    function dismiss(event: MouseEvent) {
      if (event.target === dialog || (event.target instanceof Element && event.target.closest("a"))) {
        close();
      }
    }
    dialog?.addEventListener("click", dismiss);
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    window.addEventListener("pagehide", close);
    // On short screens a jump can skip the CTA without it ever entering the viewport.
    const heroContent = document.querySelector(".hero-content");
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    if (heroContent) observer.observe(heroContent);
    return () => {
      observer.disconnect();
      dialog?.removeEventListener("click", dismiss);
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
      window.removeEventListener("pagehide", close);
    };
  }, []);

  return (
    <div className="mobile-tools lg:hidden">
      {pastHero && (
        <a className="quick-apply" href="#apply">
          Оставить заявку
        </a>
      )}
      <button
        type="button"
        className="menu-toggle"
        aria-label="Открыть меню"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-haspopup="dialog"
        onClick={() => {
          menu.current?.showModal();
          setOpen(true);
        }}
      >
        {!pastHero && <span>Меню</span>}
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M3 8h18M3 16h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <dialog
        className="mobile-menu"
        id="mobile-menu"
        data-lenis-prevent=""
        aria-label="Меню сайта"
        ref={menu}
        onClose={() => setOpen(false)}
      >
        <div className="menu-panel">
          <div className="wrap flex min-h-(--header-height) items-center justify-between">
            <Logo />
            <button
              type="button"
              className="menu-toggle"
              aria-label="Закрыть меню"
              onClick={() => menu.current?.close()}
            >
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="m5 5 14 14M19 5 5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav className="wrap" aria-label="Разделы сайта">
            {sections.map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ))}
          </nav>
          <div className="wrap grid gap-3 pt-5">
            <ApplyLink />
            <IdeaButton className="flex" />
          </div>
        </div>
      </dialog>
    </div>
  );
}

export function Header({ forSelf }: StoryProps) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header border-b border-(--line)" data-scrolled={scrolled}>
      <div className="wrap flex min-h-(--header-height) items-center justify-between">
        <div className="flex">
          <Logo />
        </div>
        <Navigation />
        <MobileMenu forSelf={forSelf} />
        <div className="hidden items-center gap-3 lg:flex">
          <IdeaButton className="hidden xl:flex" />
          <ApplyLink className="min-h-12 px-4 xl:px-6" />
        </div>
      </div>
    </header>
  );
}

export function Intro({ forSelf, onChoose }: IntroProps) {
  const photo = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    if (photo.current) return playOpening(photo.current);
  }, []);

  return (
    <>
      <section id="hero" className="hero">
        <div className="wrap hero-content">
          <AudienceSwitch forSelf={forSelf} onChoose={onChoose} />
          <div aria-live="polite" aria-atomic="true">
            <h1>
              {(forSelf
                ? ["Разговор", "начинается", "с «Привет»."]
                : ["Быть рядом,", "даже если вы", "далеко."]
              ).map((line) => (
                <span key={line}>
                  <span>{line} </span>
                </span>
              ))}
            </h1>
            <p className="hero-intro">
              {forSelf
                ? "С Silver AI можно поболтать, вспомнить любимую песню или позвать родных на помощь."
                : "Голосовой помощник для старших. Для разговоров, поддержки и связи с близкими."}
            </p>
          </div>
          <ApplyLink />
        </div>
        <figure className="hero-visual">
          <img
            ref={photo}
            src={devices}
            width="1857"
            height="847"
            fetchPriority="high"
            alt="Камера, голосовая колонка и часы Silver AI"
          />
          <figcaption className="caption">Колонка, камера и часы · условное изображение</figcaption>
        </figure>
      </section>
      <IdeaButton className="mx-auto my-4 hidden lg:max-xl:flex" />
    </>
  );
}

export function Conversation({ forSelf }: StoryProps) {
  const example = (
    <blockquote
      data-reveal="detail"
      className={
        showPeople ? "mt-4 rounded-[0.875rem] bg-white px-4 pt-2.5 pb-4 lg:mt-6 lg:p-6" : "voice-example"
      }
    >
      <p className="eyebrow leading-6">Пример разговора</p>
      <p className={showPeople ? "mt-0.5 text-[1.0625rem]/6 font-bold" : "voice-question"}>
        {forSelf ? "«Я впервые увидела море в Сочи»." : "«Давай вспомним тот день»."}
      </p>
      <p className={showPeople ? "mt-1 text-(--body)" : "voice-answer"}>
        {forSelf ? "Silver AI: «А с кем вы тогда поехали?»" : "Silver AI: «С чего всё началось?»"}
      </p>
    </blockquote>
  );
  return (
    <section id="conversation" className="bg-(--light)">
      <div
        className={`wrap block-pad grid items-center gap-5 md:grid-cols-[1.12fr_1fr] md:gap-x-[6%] ${forSelf ? "" : "pt-0"}`}
      >
        <div className="@container">
          <p data-reveal="rise" className="eyebrow">
            Голосовой ИИ Silver AI
          </p>
          <h2 data-reveal="title" className="mt-3.5 headline md:mt-6 md:text-[10cqw]">
            Иногда хочется
            <br />
            просто поговорить.
          </h2>
          <p data-reveal="copy" className="mt-[1.0625rem] copy lg:mt-7">
            {forSelf
              ? "Расскажите, как прошёл день, или вспомните любимую поездку. Колонка ответит и задаст вопрос."
              : "Вспомнить счастливый день. Подпеть любимой песне. Или поговорить о том, что сейчас волнует."}
          </p>
          {showPeople && example}
        </div>
        {showPeople ? (
          <figure data-reveal="media" className="md:order-first">
            <img
              {...peoplePhoto("conversation", 1536)}
              sizes="(min-width: 768px) 46vw, 91vw"
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
              alt="Женщина за утренним кофе увлечённо беседует с колонкой Silver AI"
              className="w-full object-cover object-[60%_center] aspect-[342/257] rounded-[1.125rem] md:aspect-[653/433] md:rounded-3xl"
            />
            <figcaption className="caption mt-3">Иллюстрация сценария общения</figcaption>
          </figure>
        ) : (
          example
        )}
      </div>
    </section>
  );
}
