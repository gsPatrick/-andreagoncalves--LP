"use client";

/* Base: recipes/reveal-word-blur. Duas mudanças:
   1. sem JS o texto já nasce visível (a recipe original nasce com opacity 0);
   2. só opacity e transform, sem filter. */
import { useEffect, useRef, useState } from "react";
import styles from "./WordReveal.module.css";

export default function WordReveal({ text, as: Tag = "span", className = "", stagger = 55 }) {
  const ref = useRef(null);
  const [state, setState] = useState("static");
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setState("hidden");
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          obs.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${styles[state]} ${className}`}>
      {words.map((w, i) => (
        <span key={i}>
          <span className={styles.word} style={{ transitionDelay: state === "shown" ? `${Math.min(i, 8) * stagger}ms` : "0ms" }}>{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
