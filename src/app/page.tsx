"use client";
import type { MouseEvent } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Projects from "../components/Projects";
import Welcome from "../components/Welcome";

const sectionAnchors = new Set(["#home", "#sobre", "#projetos", "#contato"]);

function navigateToSection(event: MouseEvent<HTMLDivElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    !(event.target instanceof Element)
  ) return;

  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  const hash = link?.getAttribute("href");
  if (!link || !hash || !sectionAnchors.has(hash)) return;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;

  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  event.preventDefault();
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);

  // Move keyboard focus without triggering another scroll.
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.focus({ preventScroll: true });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
}

export default function PortfolioPage() {
  return (
    <div id="home" onClick={navigateToSection}>
      <Header />

      <Welcome />

      <About />

      <Projects />

      <Contact />

      <Footer />
    </div>
  );
}
