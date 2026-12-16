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
          : "hidden gap-[3px] lg:flex"
      }
    >
      {links.map(([id, text]) => (
        <a key={id} href={`#${id}`} className="nav-link w-[120px]">
          {text}
        </a>
      ))}
    </nav>
  );
}

export function Header() {
  return (
    <header id="top" className="border-b border-(--line)">
      <div className="wrap flex min-h-[75px] items-center justify-between lg:grid lg:min-h-[71px] lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex">
          <Logo />
        </div>
        <Navigation />
        <ApplyLink className="min-h-11 w-[198px] justify-self-end bg-(--tint) px-2 text-(--brand) hover:text-white max-[370px]:w-auto max-[370px]:text-[14px] lg:min-h-12 lg:w-[196px] lg:bg-(--brand) lg:text-white lg:hover:bg-(--navy)" />
      </div>
    </header>
  );
}

export function Intro() {
  return (
    <>
      <section id="hero" className="wrap pt-[38px] pb-[25px] text-center md:pt-[26px] md:pb-5">
        <p className="eyebrow tracking-[0.1em]">Silver AI &nbsp;/&nbsp; Технологии заботы</p>
        <h1 className="mt-[22px] text-[clamp(35px,11vw,55px)]/[1.1] font-bold tracking-[-0.05em] md:-mt-1 md:text-[clamp(56px,6.25vw,90px)]">
          Быть рядом,
          <br />
          даже если вы<span className="block sm:inline"> далеко.</span>
        </h1>
        <p className="mx-auto mt-[17px] max-w-[336px] text-[19px]/[27px] tracking-[-0.01em] text-(--body) sm:max-w-[840px] md:mt-[10px] md:text-[clamp(22px,2vw,28.8px)]/[1.39]">
          Голосовой помощник для старших. Для разговоров, поддержки и связи с близкими.
        </p>
        <ApplyLink className="mt-[27px] w-full sm:w-[251px] md:mt-[17px] md:min-h-16" />
        <figure className="mt-[33px] md:mt-[21px]">
          <img
            className="aspect-[342/193] w-full rounded-3xl object-cover md:aspect-[1170/534] md:w-[97.5%] md:rounded-[36px]"
            src={devices}
            width="1170"
            height="534"
            fetchPriority="high"
            alt="Камера, голосовая колонка и часы Silver AI"
          />
          <figcaption className="caption mt-[15px] md:mt-[19px]">
            Колонка, камера и часы · условное изображение
          </figcaption>
        </figure>
      </section>
      <Navigation mobile />
      <section id="conversation" className="bg-(--light)">
        <div className="wrap grid items-center gap-5 py-9 md:grid-cols-[653fr_485fr] md:gap-x-[5.1667%] md:gap-y-6 lg:pt-[52px] lg:pb-[47px]">
          <div className="@container">
            <p className="eyebrow">Голосовой ИИ Silver AI</p>
            <h2 className="mt-[14px] text-[min(10cqw,34px)]/[1.2] font-bold md:mt-6 md:text-[min(10.1cqw,49px)]/[1.15]">
              Иногда хочется
              <br />
              просто поговорить.
            </h2>
            <p className="mt-[17px] max-w-[510px] text-[17px]/[25px] text-(--body) lg:mt-7 lg:text-[clamp(17px,4.1cqw,20px)]/[1.45]">
              Вспомнить счастливый день. Подпеть любимой песне. Или поговорить о том, что сейчас волнует.
            </p>
            <blockquote className="mt-4 rounded-[14px] bg-white px-4 pt-2.5 pb-4 lg:mt-6">
              <p className="eyebrow leading-6">Пример разговора</p>
              <p className="mt-0.5 text-[17px]/6 font-bold">«Давай вспомним тот день».</p>
              <p className="mt-1 text-(--body)">Silver AI: «С чего всё началось?»</p>
            </blockquote>
          </div>
          <PhotoPlaceholder className="aspect-[342/257] rounded-[18px] md:order-first md:aspect-[653/433] md:rounded-3xl" />
          <p className="caption -mt-1.5 md:col-span-2 md:mt-0 md:text-center">
            Иллюстрация сценария общения
          </p>
        </div>
      </section>
    </>
  );
}
