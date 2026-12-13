"use client";
import type { MouseEvent } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Projects from "../components/Projects";
import Welcome from "../components/Welcome";

const sectionAnchors = new Set(["#home", "#sobre", "#projetos", "#contato"]);

let stopMenuScroll: (() => void) | undefined;

function animateMenuScroll(target: HTMLElement) {
  const root = document.scrollingElement ?? document.documentElement;
  const start = window.scrollY;
  const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
  const end = Math.max(
    0,
    Math.min(start + target.getBoundingClientRect().top - margin, root.scrollHeight - root.clientHeight),
  );
  if (Math.abs(end - start) < 1) return;

  const duration = Math.min(620, Math.max(320, Math.abs(end - start) * 0.45));
  const startTime = performance.now();
  let frame = 0;
  const cancel = () => {
    window.cancelAnimationFrame(frame);
    for (const type of ["wheel", "touchstart", "pointerdown", "popstate", "pagehide"]) {
      window.removeEventListener(type, cancel);
    }
    window.removeEventListener("keydown", cancelOnKey);
    stopMenuScroll = undefined;
  };
  const cancelOnKey = (event: KeyboardEvent) => {
    if (["Escape", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
      cancel();
    }
  };
  const tick = (now: number) => {
    const p = Math.min(1, Math.max(0, (now - startTime) / duration));
    const eased = p * p * (3 - 2 * p);
    window.scrollTo({ top: start + (end - start) * eased, behavior: "instant" });
    if (p === 1) cancel();
    else frame = window.requestAnimationFrame(tick);
  };

  stopMenuScroll = cancel;
  for (const type of ["wheel", "touchstart", "pointerdown", "popstate", "pagehide"]) {
    window.addEventListener(type, cancel, { passive: true });
  }
  window.addEventListener("keydown", cancelOnKey);
  frame = window.requestAnimationFrame(tick);
}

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
  stopMenuScroll?.();
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);

  // Move keyboard focus without triggering another scroll.
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.focus({ preventScroll: true });

  // The visual menu scroll is driven by the page, not browser smooth-scroll settings.
  // Preserve reduced motion for keyboard/assistive activation and outside the menu.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (link.closest("#header") && (!reduce || event.detail > 0)) {
    animateMenuScroll(target);
  } else {
    target.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
  }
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
