import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";
import "./styles/press-mentions.css";

const isDirectCrawlableEntry =
  /^\/natale\/?$/.test(window.location.pathname) ||
  (!window.location.hash && (/^\/(?:abbiamo|link)\/?$/.test(window.location.pathname) || /^\/news\/[^/]+\/?$/.test(window.location.pathname)));
const Router = isDirectCrawlableEntry ? BrowserRouter : HashRouter;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
