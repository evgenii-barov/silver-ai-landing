import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useLayoutEffect, useRef } from "react";

function enableSmoothWheel() {
  const media = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  let engine: Lenis | undefined;

  function configure() {
    engine?.destroy();
    engine = media.matches
      ? new Lenis({ autoRaf: true, smoothWheel: true, lerp: 0.1, syncTouch: false })
      : undefined;
  }
  // Let pointer dragging, native anchors and keyboard navigation interrupt momentum.
  function interrupt() {
    if (engine?.isScrolling === "smooth") engine.scrollTo(window.scrollY, { immediate: true });
  }
  configure();
  media.addEventListener("change", configure);
  window.addEventListener("pointerdown", interrupt, true);
  window.addEventListener("keydown", interrupt, true);
  window.addEventListener("popstate", interrupt);
  return () => {
    engine?.destroy();
    media.removeEventListener("change", configure);
    window.removeEventListener("pointerdown", interrupt, true);
    window.removeEventListener("keydown", interrupt, true);
    window.removeEventListener("popstate", interrupt);
  };
}

export function PageScroll() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(enableSmoothWheel, []);

  useLayoutEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const sync = () => {
      bar.value = String(window.scrollY);
    };
    const measure = () => {
      const height = document.documentElement.scrollHeight;
      const view = document.documentElement.clientHeight;
      bar.max = String(Math.max(0, height - view));
      bar.style.setProperty("--thumb", `${Math.max(42, (view * view) / height)}px`);
      bar.hidden = height <= view;
      sync();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", sync);
    };
  }, []);

  return (
    <input
      className="page-scrollbar"
      type="range"
      aria-label="Прокрутка страницы"
      aria-orientation="vertical"
      tabIndex={-1}
      ref={ref}
      onPointerUp={(event) => event.currentTarget.blur()}
      onInput={(event) =>
        window.scrollTo({ top: event.currentTarget.valueAsNumber, behavior: "instant" })
      }
    />
  );
}
