"use client";

import { useEffect } from "react";
import "./reveal.css";

const titles = '[role="heading"]:is([aria-level="1"],[aria-level="2"])';
const reveals = [
  "#hero-copy > div:nth-child(n+3)",
  "#hero-preview",
  "#standards > div > div",
  "#problems [data-part=Article]",
  "#features [data-part=Article]",
  "#features > div > div:last-child > div > div:first-child",
  "#frameworks [data-part=Article]",
  "#chain > div > div:last-child",
  "#chain [role=heading] ~ div",
  "#security [role=heading] ~ div",
  "#security > div > div:nth-child(2)",
  "#frameworks [role=heading] + div",
  "#problems [aria-level='2'] + div",
  "#features [aria-level='2'] + div",
  "#calltoaction [role=heading] ~ *",
  "#footer > div > div",
].join(",");

// Hide only the unfinished suffix. The accessible text and line breaks stay intact.
function typeTitle(heading: HTMLElement, hidden: Highlight) {
  const lines = Array.from(heading.querySelectorAll("p")).flatMap((p) => {
    const node = p.firstChild;
    if (!(node instanceof Text) || !node.length) return [];
    const suffix = new Range();
    suffix.selectNodeContents(node);
    hidden.add(suffix);
    return [{ node, p, suffix }];
  });
  const hero = heading.getAttribute("aria-level") === "1";
  const duration = hero ? 42 : 24;
  const pause = hero ? 180 : 90;
  const glyph = new Range();
  let frame = 0,
    previous = -1;
  const start = performance.now();
  function clear() {
    cancelAnimationFrame(frame);
    for (const { p, suffix } of lines) {
      hidden.delete(suffix);
      p.removeAttribute("data-typing");
      p.style.removeProperty("--caret-x");
      p.style.removeProperty("--caret-y");
    }
  }
  function tick(now: number) {
    let elapsed = now - start;
    for (const { node, p, suffix } of lines) {
      const count = Math.min(
        node.length,
        Math.max(0, Math.floor(elapsed / duration)),
      );
      suffix.setStart(node, count);
      if (elapsed < node.length * duration + pause) {
        if (count !== previous || !p.hasAttribute("data-typing")) {
          previous = count;
          glyph.setStart(node, Math.max(0, count - 1));
          glyph.setEnd(node, Math.max(1, count));
          const box = p.getBoundingClientRect(),
            letter = glyph.getBoundingClientRect();
          const x = count ? letter.right : letter.left;
          p.style.setProperty(
            "--caret-x",
            ((x - box.left) / box.width) * 100 + "%",
          );
          p.style.setProperty(
            "--caret-y",
            ((letter.top + letter.height / 2 - box.top) / box.height) * 100 +
              "%",
          );
          p.toggleAttribute("data-typing", true);
        }
        frame = requestAnimationFrame(tick);
        return;
      }
      p.removeAttribute("data-typing");
      elapsed -= node.length * duration + pause;
    }
    clear();
  }
  tick(start);
  return clear;
}

export default function LandingMotion() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>(
      'main[data-screen="home"]',
    );
    if (!home || !window.IntersectionObserver) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<HTMLElement, () => void>();
    const hidden = typeof Highlight !== "undefined" ? new Highlight() : null;
    if (hidden) CSS.highlights.set("evy-untyped", hidden);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          observer.unobserve(target);
          target.removeAttribute("data-pending");
          if (reduced.matches) continue;
          if (hidden && target.matches(titles)) {
            active.set(target, typeTitle(target, hidden));
          } else {
            const delay = Number(target.dataset.delay || 0);
            const animation = target.animate(
              [
                { opacity: 0, translate: "0 20px" },
                { opacity: 1, translate: "0 0" },
              ],
              {
                duration: 640,
                delay,
                easing: "cubic-bezier(.2,.75,.25,1)",
                fill: "backwards",
              },
            );
            active.set(target, () => animation.cancel());
          }
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    const targets = Array.from(
      home.querySelectorAll<HTMLElement>(titles + "," + reveals),
    );
    function finish() {
      observer.disconnect();
      for (const el of targets) {
        el.removeAttribute("data-pending");
        active.get(el)?.();
      }
      active.clear();
    }
    function focus(e: FocusEvent) {
      if (!(e.target instanceof HTMLElement)) return;
      for (const el of targets)
        if (el.contains(e.target)) {
          observer.unobserve(el);
          el.removeAttribute("data-pending");
          active.get(el)?.();
        }
    }
    if (!reduced.matches) {
      const groups = new Map<Element, number>();
      for (const el of targets) {
        if (el.getBoundingClientRect().bottom < 0) continue;
        const parent = el.parentElement!;
        const index = groups.get(parent) ?? 0;
        groups.set(parent, index + 1);
        el.dataset.delay = String(
          el.closest("#hero-copy")
            ? 390 + index * 120
            : Math.min(index, 4) * 90,
        );
        el.setAttribute("data-pending", "");
        observer.observe(el);
      }
    }
    home.setAttribute("data-motion-ready", "");
    home.addEventListener("focusin", focus);
    reduced.addEventListener("change", finish);
    return () => {
      finish();
      if (hidden) CSS.highlights.delete("evy-untyped");
      home.removeEventListener("focusin", focus);
      reduced.removeEventListener("change", finish);
    };
  }, []);
  return null;
}
