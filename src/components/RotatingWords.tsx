import { useEffect, useState } from "react";

const words = ["Prościej.", "Łatwiej.", "Dostępniej."];
const INTERVAL_MS = 2600;

export function RotatingWords() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <em className="rotating-words">
      {/* Screen readers get the whole sentence once, not every change. */}
      <span className="visually-hidden">{words.join(" ")}</span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={i === index ? "rotating-word is-active" : "rotating-word"}
        >
          {word}
        </span>
      ))}
    </em>
  );
}
