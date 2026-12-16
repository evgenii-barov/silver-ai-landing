import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "./style.css";
import { Features } from "./components/Features";
import { Header, Intro } from "./components/Intro";

import { Audience, Care } from "./components/Care";
import { Testing } from "./components/Testing";
import { Application, Footer } from "./components/Application";

function App() {
  return (
    <>
      <Header />
      <main>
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

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
