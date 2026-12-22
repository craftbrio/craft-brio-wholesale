import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteMotion } from "@/components/site-motion";

vi.mock("@tanstack/react-router", () => ({ useRouterState: () => "/" }));

afterEach(() => { cleanup(); document.body.innerHTML = ""; vi.unstubAllGlobals(); });

function setup(reduced: boolean) {
  document.body.innerHTML = '<main id="main"><h2>A considered collection</h2><article>Design</article><p data-count-to="52">52</p></main>';
  vi.stubGlobal("matchMedia", () => ({ matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
}

describe("Optional once-only site motion", () => {
  it("keeps content and final counts untouched when reduced motion is requested", () => {
    setup(true);
    const observe = vi.fn();
    vi.stubGlobal("IntersectionObserver", class { observe = observe; disconnect = vi.fn(); });
    render(<SiteMotion />);
    expect(observe).not.toHaveBeenCalled();
    expect(document.querySelector("h2")?.classList.contains("motion-ready")).toBe(false);
    expect(document.querySelector("[data-count-to]")?.textContent).toBe("52");
  });

  it("reveals an intersecting heading once and then stops observing it", () => {
    setup(false);
    const unobserve = vi.fn();
    let callback: IntersectionObserverCallback | undefined;
    vi.stubGlobal("IntersectionObserver", class {
      constructor(fn: IntersectionObserverCallback) { callback ??= fn; }
      observe = vi.fn(); unobserve = unobserve; disconnect = vi.fn();
    });
    render(<SiteMotion />);
    const heading = document.querySelector("h2")!;
    expect(heading.classList.contains("motion-ready")).toBe(true);
    callback?.([{
      isIntersecting: true, target: heading, intersectionRatio: 1,
      boundingClientRect: heading.getBoundingClientRect(), intersectionRect: heading.getBoundingClientRect(),
      rootBounds: null, time: 0,
    }], {} as IntersectionObserver);
    expect(heading.classList.contains("motion-seen")).toBe(true);
    expect(unobserve).toHaveBeenCalledWith(heading);
    cleanup();
    expect(heading.classList.contains("motion-ready")).toBe(false);
    expect(heading.getAttribute("data-motion-done")).toBe("true");
  });

  it("leaves all content readable when IntersectionObserver is unavailable", () => {
    setup(false);
    vi.stubGlobal("IntersectionObserver", undefined);
    render(<SiteMotion />);
    expect(document.querySelector(".motion-ready")).toBeNull();
    expect(document.querySelector("[data-count-to]")?.textContent).toBe("52");
  });
});