import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Progressive enhancement: nothing is hidden until an observer is installed.
export function SiteMotion() {
  const href = useRouterState({ select: (state) => state.location.href });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !window.IntersectionObserver) return;

    const main = document.getElementById("main");
    if (!main) return;
    const frames = new Set<number>();
    const nextFrame = (callback: FrameRequestCallback) => {
      const id = requestAnimationFrame((time) => { frames.delete(id); callback(time); });
      frames.add(id);
    };
    const wordGroups: HTMLElement[] = [];
    const splitWords = (heading: HTMLElement, lineStagger: boolean) => {
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);
      for (const node of nodes) {
        const fragment = document.createDocumentFragment();
        for (const word of (node.textContent ?? "").split(/(\s+)/)) {
          if (!word.trim()) { fragment.append(word); continue; }
          const mask = document.createElement("span");
          mask.className = "motion-word-mask";
          const inner = document.createElement("span");
          inner.className = "motion-word";
          inner.textContent = word;
          mask.append(inner);
          fragment.append(mask);
        }
        node.replaceWith(fragment);
      }
      const words = Array.from(heading.querySelectorAll<HTMLElement>(".motion-word-mask"));
      const tops = [...new Set(words.map((word) => Math.round(word.getBoundingClientRect().top)))].sort((a, b) => a - b);
      words.forEach((word, index) => {
        const line = tops.indexOf(Math.round(word.getBoundingClientRect().top));
        word.style.setProperty("--word-delay", `${lineStagger ? line * 100 : index * 40}ms`);
      });
      heading.classList.add("motion-words-ready");
      wordGroups.push(heading);
    };

    main.querySelectorAll<HTMLElement>("[data-hero-heading], [data-word-heading]").forEach((heading) => {
      splitWords(heading, heading.hasAttribute("data-hero-heading"));
    });

    const targets = Array.from(main.querySelectorAll<HTMLElement>(
      "h1, h2, article, section .grid > .border, section .grid > [class*='bg-teal'], [data-reveal], [data-hero-photo], [data-hero-small], [data-hero-badge], [data-count-to]",
    ));
    const countFrames = new Map<HTMLElement, number>();
    const countUp = (element: HTMLElement) => {
      const end = Number(element.dataset["countTo"]);
      if (!Number.isFinite(end)) return;
      const start = performance.now();
      element.setAttribute("aria-label", String(end));
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 900, 1);
        element.textContent = String(Math.round(end * (1 - (1 - progress) ** 3)));
        if (progress < 1 && !reduced.matches) nextFrame(tick);
        else element.textContent = String(end);
      };
      countFrames.set(element, end);
      element.textContent = "0";
      nextFrame(tick);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.classList.add("motion-seen");
        if (element.hasAttribute("data-count-to")) countUp(element);
        observer.unobserve(element);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((element) => {
      if (element.dataset["motionDone"] === "true") return;
      if (!element.hasAttribute("data-count-to")) {
        if (element.matches("article, [data-reveal]")) {
          const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
          element.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(element) % 4, 3) * 100}ms`);
        }
        element.classList.add("motion-ready");
      }
      observer.observe(element);
    });
    const header = document.querySelector<HTMLElement>("header");
    const progressBar = document.querySelector<HTMLElement>("[data-scroll-progress]");
    const parallax = main.querySelector<HTMLElement>("[data-about-parallax]");
    const track = main.querySelector<HTMLElement>("[data-marquee-track]");
    let lastY = window.scrollY;
    let scrollFrame = false;
    let scrollBoost = 0;
    let distance = 0;
    let lastTime = 0;
    let trackWidth = track ? track.scrollWidth / 2 : 0;
    let trackVisible = false;
    const marqueeObserver = new IntersectionObserver(([entry]) => { trackVisible = entry?.isIntersecting ?? false; });
    if (track) marqueeObserver.observe(track);
    const updateScroll = () => {
      if (reduced.matches) { scrollFrame = false; return; }
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`);
      header?.classList.toggle("motion-header-scrolled", y > 48);
      scrollBoost = Math.min(Math.abs(y - lastY) * 0.3, 28);
      lastY = y;
      if (parallax) {
        const top = parallax.getBoundingClientRect().top;
        const offset = Math.max(-14, Math.min(14, (window.innerHeight * 0.5 - top) * 0.025));
        parallax.style.transform = `translateY(${offset}px)`;
      }
      scrollFrame = false;
    };
    const onScroll = () => {
      if (!scrollFrame) { scrollFrame = true; nextFrame(updateScroll); }
    };
    const onResize = () => { trackWidth = track ? track.scrollWidth / 2 : 0; onScroll(); };
    const animateMarquee = (time: number) => {
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;
      if (track && trackVisible && track.dataset["paused"] !== "true" && trackWidth > 0) {
        distance = (distance + delta * (22 + scrollBoost)) % trackWidth;
        track.style.transform = `translateX(${-distance}px)`;
      }
      scrollBoost *= 0.96;
      if (track && !reduced.matches) nextFrame(animateMarquee);
    };
    updateScroll();
    if (track) nextFrame(animateMarquee);
    main.classList.add("motion-page-enter");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const disable = () => {
      if (!reduced.matches) return;
      observer.disconnect();
      frames.forEach(cancelAnimationFrame);
      targets.forEach((element) => element.classList.remove("motion-ready"));
      countFrames.forEach((end, element) => { element.textContent = String(end); });
      if (parallax) parallax.style.transform = "";
      if (track) track.style.transform = "";
      header?.classList.remove("motion-header-scrolled");
    };
    reduced.addEventListener("change", disable);
    return () => {
      observer.disconnect();
      marqueeObserver.disconnect();
      frames.forEach(cancelAnimationFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", disable);
      targets.forEach((element) => {
        if (element.classList.contains("motion-seen")) element.dataset["motionDone"] = "true";
        element.classList.remove("motion-ready");
      });
      countFrames.forEach((end, element) => { element.textContent = String(end); });
      wordGroups.forEach((heading) => {
        heading.classList.remove("motion-words-ready");
        heading.querySelectorAll(".motion-word-mask").forEach((mask) => mask.replaceWith(document.createTextNode(mask.textContent ?? "")));
        heading.normalize();
      });
      main.classList.remove("motion-page-enter");
      if (parallax) parallax.style.transform = "";
    };
  }, [href]);

  return null;
}