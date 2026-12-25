// The audience switch preserves the photo preference in the page URL.
export const showPeople = new URLSearchParams(location.search).get("photos") === "on";

type Photo = "conversation" | "family" | "memories" | "music" | "support" | "together";

export function peoplePhoto(name: Photo, width: number) {
  const src = new URL(`./assets/people/${name}.webp`, import.meta.url).href;
  const small = new URL(`./assets/people/${name}-720.webp`, import.meta.url).href;
  return { src, srcSet: `${small} 720w, ${src} ${width}w` };
}
