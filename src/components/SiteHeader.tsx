import React from "react";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container nav">
        <a className="brand" href="#top" aria-label="KASAWA — strona główna">
          <span className="brand-mark">K</span>
          <span>
            KASAWA
            <small>spółka z ograniczoną odpowiedzialnością</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Nawigacja główna">
          <a href="#o-firmie">O firmie</a>
          <a href="#rola">Nasza rola</a>
          <a href="#platforma">Platforma</a>
          <a className="nav-cta" href="https://kasoa.pl" target="_blank" rel="noreferrer">
            Przejdź do Kasoa.pl ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
