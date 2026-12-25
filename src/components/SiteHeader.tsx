import { useEffect, useState } from "react";

const links = [
  ["#o-firmie", "O KASAWA"],
  ["#kasoa", "Nasza działalność"],
  ["#kategorie", "Kategorie"],
  ["#jak-dziala", "Jak działa Kasoa"],
  ["#platnosci", "Płatności"],
  ["#kontakt", "Kontakt"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="site-container nav">
        <a className="brand" href="#top" aria-label="KASAWA — strona główna" onClick={() => setOpen(false)}>
          KASAWA
        </a>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Zamknij" : "Menu"}
        </button>
      </div>
      <nav id="menu" className={open ? "menu is-open" : "menu"} aria-label="Nawigacja główna">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href="https://kasoa.pl" target="_blank" rel="noreferrer">kasoa.pl ↗</a>
      </nav>
    </header>
  );
}
