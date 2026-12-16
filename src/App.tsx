import { useLayoutEffect, useRef } from "react";
import { observeReveals } from "./reveal";
import { Features } from "./components/Features";
import { Header, Intro } from "./components/Intro";
import { Audience, Care } from "./components/Care";
import { Testing } from "./components/Testing";
import { Application, Footer } from "./components/Application";

export function App() {
  const main = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (main.current) return observeReveals(main.current);
  }, []);

  return (
    <>
      <Header />
      <main ref={main}>
        <Intro />
        <Features />
        <Care />
        <Audience />
        <Testing />
        <Application />
      </main>
      <Footer />
    </>
  );
}
