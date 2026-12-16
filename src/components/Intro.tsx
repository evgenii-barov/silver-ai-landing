import conversation from "../assets/people/conversation.webp";
import conversationSmall from "../assets/people/conversation-720.webp";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { playOpening } from "../opening";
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

function Navigation({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label="Разделы сайта"
      className={
        mobile
          ? "wrap grid grid-cols-2 justify-items-center gap-y-0.5 border-t border-(--line) py-1.5 sm:grid-cols-4 lg:hidden"
          : "hidden gap-[0.1875rem] lg:flex"
      }
    >
      {links.map(([id, text]) => (
        <a key={id} href={`#${id}`} className="nav-link w-30 lg:max-xl:w-28">
          {text}
        </a>
      ))}
    </nav>
  );
}

export function Header() {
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
        <div className="flex items-center gap-3">
          <IdeaButton className="hidden xl:flex" />
          <ApplyLink className="min-h-11 w-49.5 max-md:text-[0.9375rem] justify-self-end bg-(--tint) px-2 text-(--brand) lg:hover:text-white max-[370px]:w-auto max-[370px]:text-sm max-[370px]:shrink-0 lg:min-h-12 lg:w-auto lg:px-4 xl:px-6 lg:bg-(--brand) lg:text-white lg:hover:bg-(--navy)" />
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
                ? "С Silver AI можно поболтать, вспомнить любимую песню или позвать родных на помощь."
                : "Silver AI — голосовой помощник для старших. Чтобы позвать вас, близкому достаточно сказать «Помоги мне»."}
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
      <Navigation mobile />
      <IdeaButton className="mx-auto my-4 flex xl:hidden" />
    </>
  );
}

export function Conversation({ forSelf }: StoryProps) {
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
              : "Пока вы заняты, близкий может поговорить с колонкой, вспомнить счастливый день или подпеть любимой песне."}
          </p>
          <blockquote
            data-reveal="detail"
            className="mt-4 rounded-[0.875rem] bg-white px-4 pt-2.5 pb-4 lg:mt-6 lg:p-6"
          >
            <p className="eyebrow leading-6">Пример разговора</p>
            <p className="mt-0.5 text-[1.0625rem]/6 font-bold">
              {forSelf ? "«Я впервые увидела море в Сочи»." : "«Давай вспомним тот день»."}
            </p>
            <p className="mt-1 text-(--body)">
              {forSelf ? "Silver AI: «А с кем вы тогда поехали?»" : "Silver AI: «С чего всё началось?»"}
            </p>
          </blockquote>
        </div>
        <figure data-reveal="media" className="md:order-first">
          <img
            src={conversation}
            srcSet={`${conversationSmall} 720w, ${conversation} 1536w`}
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
      </div>
    </section>
  );
}
