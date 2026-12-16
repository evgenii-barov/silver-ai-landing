import devices from "../assets/devices.png";
import { ApplyLink, Logo, PhotoPlaceholder } from "./Common";

const links = [
  ["features", "Возможности"],
  ["signals", "Сигналы"],
  ["audience", "Для кого"],
  ["start", "Как начать"],
];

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
  return (
    <header id="top" className="border-b border-(--line)">
      <div className="wrap flex min-h-[4.6875rem] items-center justify-between lg:grid lg:min-h-20 lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex">
          <Logo />
        </div>
        <Navigation />
        <ApplyLink className="min-h-11 w-49.5 max-md:text-[0.9375rem] justify-self-end bg-(--tint) px-2 text-(--brand) hover:text-white max-[370px]:w-auto max-[370px]:text-sm max-[370px]:shrink-0 lg:min-h-12 lg:w-auto lg:px-4 xl:px-6 lg:bg-(--brand) lg:text-white lg:hover:bg-(--navy)" />
      </div>
    </header>
  );
}

export function Intro() {
  return (
    <>
      <section id="hero" className="hero">
        <div className="wrap hero-content">
          <p className="eyebrow tracking-widest">Silver AI &nbsp;/&nbsp; Технологии заботы</p>
          <h1>
            <span>
              <span>Быть рядом,</span>
            </span>{" "}
            <span>
              <span>даже если вы</span>
            </span>{" "}
            <span>
              <span>далеко.</span>
            </span>
          </h1>
          <p className="hero-intro">
            Голосовой помощник для&nbsp;старших.{" "}
            <span className="sm:block">Для разговоров, поддержки и&nbsp;связи с&nbsp;близкими.</span>
          </p>
          <ApplyLink />
        </div>
        <figure className="hero-visual">
          <img
            src={devices}
            width="1170"
            height="534"
            fetchPriority="high"
            alt="Камера, голосовая колонка и часы Silver AI"
          />
          <figcaption className="caption">Колонка, камера и часы · условное изображение</figcaption>
        </figure>
      </section>
      <Navigation mobile />
      <section id="conversation" className="bg-(--light)">
        <div className="wrap block-pad grid items-center gap-5 md:grid-cols-[1.12fr_1fr] md:gap-x-[6%]">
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
              Вспомнить счастливый день. Подпеть любимой песне. Или поговорить о том, что сейчас волнует.
            </p>
            <blockquote
              data-reveal="detail"
              className="mt-4 rounded-[0.875rem] bg-white px-4 pt-2.5 pb-4 lg:mt-6 lg:p-6"
            >
              <p className="eyebrow leading-6">Пример разговора</p>
              <p className="mt-0.5 text-[1.0625rem]/6 font-bold">«Давай вспомним тот день».</p>
              <p className="mt-1 text-(--body)">Silver AI: «С чего всё началось?»</p>
            </blockquote>
          </div>
          <figure data-reveal="media" className="md:order-first">
            <PhotoPlaceholder className="aspect-[342/257] rounded-[1.125rem] md:aspect-[653/433] md:rounded-3xl" />
            <figcaption className="caption mt-3">Иллюстрация сценария общения</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
