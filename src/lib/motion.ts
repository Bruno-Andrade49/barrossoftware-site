import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function splitHeading(el: HTMLElement) {
  keepPunctuation(el);
  const split = new SplitText(el, {
    type: "lines,words,chars",
    linesClass: "split-line",
    charsClass: "split-char",
    mask: "lines",
  });
  el.querySelectorAll<HTMLElement>(".fill-chrome, .fill-carmim").forEach((node) => {
    if (!node.classList.contains("split-char")) node.classList.remove("fill-chrome", "fill-carmim");
  });
  split.chars.forEach((c) => {
    const char = c as HTMLElement;
    char.classList.add(char.closest("em") ? "fill-carmim" : "fill-chrome");
  });
  return split;
}

function keepPunctuation(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const found: Text[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const prev = n.previousSibling;
    if (prev?.nodeType === 1 && /^[.,!?:;]/.test(n.textContent ?? "")) found.push(n as Text);
  }
  found.forEach((text) => {
    const prev = text.previousSibling as Element;
    const wrap = document.createElement("span");
    wrap.style.whiteSpace = "nowrap";
    text.parentNode?.insertBefore(wrap, prev);
    wrap.append(prev, text);
  });
}
