import logo from "../assets/logo.svg";

export interface StoryProps {
  forSelf: boolean;
}

export function Logo() {
  return (
    <a className="flex min-h-11 shrink-0 items-center" href="#top" aria-label="Silver AI — к началу">
      <img
        src={logo}
        width="128"
        height="30"
        className="w-28 min-[360px]:w-32 sm:w-36"
        alt="Silver AI"
      />
    </a>
  );
}

export function ApplyLink({ className = "" }: { className?: string }) {
  return (
    <a className={`cta ${className}`} href="#apply">
      Хочу протестировать
    </a>
  );
}

interface HeadingProps {
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}

export function Heading({ label, title, intro, dark }: HeadingProps) {
  return (
    <div className="grid justify-items-start gap-3">
      <p data-reveal="rise" className={`eyebrow ${dark ? "text-white" : ""}`}>
        {label}
      </p>
      <h2 data-reveal="title" className="headline text-balance">
        {title}
      </h2>
      {intro && (
        <p
          data-reveal="copy"
          className={`max-w-[58ch] text-[1.0625rem]/[1.45] lg:text-xl/[1.45] ${dark ? "" : "text-(--body)"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
