import { PhotoPlaceholder } from "./Illustration";
import home from "../assets/home.webp";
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

function Navigation({ compact = false }: { compact?: boolean }) {
  return (
    <nav aria-label="Разделы сайта" className={compact ? "grid" : "hidden xl:flex gap-1"}>
      {links.map(([id, text]) => (
        <a
          key={id}
          href={`#${id}`}
          className="nav-link"
          onClick={
            compact
              ? (event) => event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
              : undefined
          }
        >
          {text}
        </a>
      ))}
    </nav>
  );
}

export function Header() {
  return (
    <header className="masthead">
      <div className="wrap flex h-full items-center justify-between">
        <Logo />
        <Navigation />
        <div className="flex items-center gap-2 sm:gap-4">
          <IdeaButton className="hidden xl:flex" />
          <a href="#apply" className="cta">
            <span className="sm:hidden">Попробовать</span>
            <span className="hidden sm:inline">Хочу протестировать</span>
          </a>
          <button
            type="button"
            className="menu-toggle xl:hidden"
            popoverTarget="site-menu"
            aria-label="Меню"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M3 9h18" />
              <path d="M3 15h18" />
            </svg>
          </button>
          <div id="site-menu" popover="auto">
            <Navigation compact />
            <IdeaButton className="flex mt-4 w-full" />
          </div>
        </div>
      </div>
    </header>
  );
}

const devices = [
  ["features", "Колонка", 75, 39],
  ["sounds", "Камера", 49, 65],
  ["location", "Часы", 91, 65],
] as const;

export function Intro({ forSelf, onChoose }: IntroProps) {
  return (
    <section id="hero" className="hero">
      <div className="wrap hero-content">
        <AudienceSwitch forSelf={forSelf} onChoose={onChoose} />
        <div aria-live="polite" aria-atomic="true">
          <h1 key={String(forSelf)}>
            <span>
              <span>
                {forSelf ? (
                  <em>Разговор</em>
                ) : (
                  <>
                    Быть <em>рядом,</em>
                  </>
                )}{" "}
              </span>
            </span>
            <span>
              <span>{forSelf ? "начинается" : "даже если вы"} </span>
            </span>
            <span>
              <span>{forSelf ? "с «Привет»." : "далеко."}</span>
            </span>
          </h1>
          <p className="hero-intro">
            {forSelf
              ? "С Silver AI можно поболтать, вспомнить любимую песню или позвать родных на помощь."
              : "Silver AI — голосовой помощник для старших. Чтобы позвать вас, близкому достаточно сказать «Помоги мне»."}
          </p>
        </div>
        <div className="hero-actions">
          <ApplyLink />
          <a className="explore" href="#devices">
            Об устройствах
            <svg
              width="20"
              height="20"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M12 3v17m-7-7 7 7 7-7" />
            </svg>
          </a>
        </div>
      </div>
      <figure className="hero-visual">
        <img
          src={home}
          width="1672"
          height="941"
          fetchPriority="high"
          alt="Камера, голосовая колонка и часы Silver AI"
        />
        {devices.map(([id, label, x, y]) => (
          <a
            key={id}
            href={`#${id}`}
            className="device-link"
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-label={label}
          >
            <span className="device-name">{label}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M2 10h16M10 2v16" />
            </svg>
          </a>
        ))}
        <figcaption className="sr-only">Колонка, камера и часы · условное изображение</figcaption>
      </figure>
    </section>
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
            просто <em>поговорить.</em>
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
          <PhotoPlaceholder className="aspect-[342/257] rounded-[1.125rem] md:aspect-[653/433] md:rounded-3xl" />
          <figcaption className="caption mt-3">Иллюстрация сценария общения</figcaption>
        </figure>
      </div>
    </section>
  );
}
