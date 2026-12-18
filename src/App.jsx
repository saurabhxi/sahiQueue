import React, { useState, useEffect, useCallback } from "react";
import Shell from "./components/Shell";
import HomePage from "./pages/HomePage";
import PreCheckPage from "./pages/PreCheckPage";
import PreviewsPage from "./pages/PreviewsPage";
import StatusPage from "./pages/StatusPage";
import OperatorPage from "./pages/OperatorPage";

function parseHash() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart = ""] = raw.split("?");
  const route = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  return { route, queryParams: new URLSearchParams(queryPart) };
}

export default function App() {
  const [loc, setLoc] = useState(() => parseHash());

  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("sq_theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("sq_lang") === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("sq_theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);

  useEffect(() => {
    try {
      localStorage.setItem("sq_lang", lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const onHash = () => {
      setLoc(parseHash());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((target) => {
    const nextHash = target.startsWith("#") ? target : `#${target}`;
    if (window.location.hash === nextHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = nextHash;
  }, []);

  const renderPage = () => {
    switch (loc.route) {
      case "/check":
        return (
          <PreCheckPage
            navigate={navigate}
            queryParams={loc.queryParams}
            lang={lang}
          />
        );
      case "/previews":
        return <PreviewsPage navigate={navigate} lang={lang} />;
      case "/status":
        return (
          <StatusPage
            navigate={navigate}
            queryParams={loc.queryParams}
            lang={lang}
          />
        );
      case "/operator":
        return <OperatorPage lang={lang} />;
      default:
        return <HomePage navigate={navigate} lang={lang} />;
    }
  };

  return (
    <Shell
      route={loc.route}
      navigate={navigate}
      dark={dark}
      onToggleTheme={() => setDark((d) => !d)}
      lang={lang}
      onToggleLang={() => setLang((l) => (l === "en" ? "hi" : "en"))}
    >
      {renderPage()}
    </Shell>
  );
}
