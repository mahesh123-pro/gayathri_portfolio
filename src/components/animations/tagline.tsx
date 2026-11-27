"use client";
import { useEffect, useRef } from "react";
export function TaglineReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("word-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 1 },
    );
    for (const word of element.querySelectorAll("span")) observer.observe(word);
    return () => observer.disconnect();
  }, []);
  const words =
    "From the first idea to the final deployment. Thoughtfully engineered, every step of the way.".split(
      " ",
    );
  return (
    <p ref={ref} className="tagline-text">
      {words.map((word, index) => (
        <span key={index}>{word} </span>
      ))}
    </p>
  );
}
