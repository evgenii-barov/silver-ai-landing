// The heading can start immediately. Give the product shot time to decode
// before lifting the blue background, without waiting for below-fold images.
export function playOpening(photo: HTMLImageElement) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (window.scrollY > 0) return;
  if (location.hash && location.hash !== "#top") {
    // The browser may have looked for the fragment before React mounted it.
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
    return;
  }
  if (motion.matches) return;

  const root = document.documentElement;
  const controller = new AbortController();
  const { signal } = controller;
  root.dataset.opening = "enter";

  function finish() {
    controller.abort();
    window.clearTimeout(leadIn);
    window.clearTimeout(deadline);
    window.clearTimeout(fallback);
    delete root.dataset.opening;
  }
  function reveal() {
    if (!signal.aborted) root.dataset.opening = "reveal";
  }
  let decoded = false;
  let started = false;
  const leadIn = window.setTimeout(() => {
    started = true;
    if (decoded) reveal();
  }, 750);
  const deadline = window.setTimeout(reveal, 1200);
  const fallback = window.setTimeout(finish, 2600);
  photo.decode().catch(() => undefined).then(() => {
    decoded = true;
    if (started) reveal();
  });

  for (const event of ["pointerdown", "keydown", "scroll", "pagehide"]) {
    window.addEventListener(event, finish, { passive: true, signal });
  }
  motion.addEventListener("change", finish, { signal });
  root.addEventListener(
    "animationend",
    (event) => {
      if (event.animationName === "unveil") finish();
    },
    { signal },
  );
  return finish;
}
