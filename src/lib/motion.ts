import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Quebra um título .display em letras mascaradas e passa o degradê para cada letra.
 * Letras dentro de <em> ficam carmim; o resto, metálico.
 * O elemento deve ter a classe .split-heading.
 */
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

/**
 * Pontuação final colada a um elemento (ex.: <em>já usa</em>.) vira uma "palavra" à parte ao quebrar
 * o título e podia cair sozinha na linha de baixo. Aqui o elemento e a pontuação entram juntos num
 * trecho sem quebra, antes de o SplitText rodar.
 */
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
