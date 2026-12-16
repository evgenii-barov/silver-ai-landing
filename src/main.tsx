import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "./style.css";
import "./motion.css";
import { App } from "./App";

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
