// Only enhance the static landing content. Without the observer it stays readable.
export function observeReveals(root: HTMLElement) {
  if (!("IntersectionObserver" in window)) return;

  const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.replace("waiting", "entered");
    }
  });

  for (const target of targets) {
    target.classList.add("waiting");
    observer.observe(target);
  }
  return () => {
    observer.disconnect();
    for (const target of targets) target.classList.remove("waiting", "entered");
  };
}
