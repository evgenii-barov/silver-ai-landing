import { useEffect, useState } from "react";
import { observeReveals } from "./reveal";
import { Features } from "./components/Features";
import { Conversation, Header, Intro } from "./components/Intro";
import { Audience, Care, Moments } from "./components/Care";
import { Testing } from "./components/Testing";
import { Application, Footer } from "./components/Application";
import { PageScroll } from "./components/PageScroll";

function isPersonalLink() {
  return new URLSearchParams(location.search).get("for") === "self";
}

export function App() {
  const [forSelf, setForSelf] = useState(isPersonalLink);
  function chooseAudience(personal: boolean) {
    const url = new URL(location.href);
    url.searchParams.set("for", personal ? "self" : "family");
    url.hash = "";
    history.replaceState(history.state, "", url);
    setForSelf(personal);
  }
  useEffect(() => {
    const sync = () => setForSelf(isPersonalLink());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const sections = forSelf
    ? { Conversation, Moments, Features, Care, Audience }
    : { Care, Features, Conversation, Audience, Moments };

  return (
    <>
      <Header forSelf={forSelf} />
      <main ref={(root) => (root ? observeReveals(root) : undefined)}>
        <Intro forSelf={forSelf} onChoose={chooseAudience} />
        {Object.entries(sections).map(([id, Section]) => (
          <Section key={id} forSelf={forSelf} />
        ))}
        <Testing forSelf={forSelf} />
        <Application forSelf={forSelf} />
      </main>
      <Footer />
      <PageScroll />
    </>
  );
}
