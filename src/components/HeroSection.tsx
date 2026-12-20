import React from "react";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="site-container hero-grid">
        <div>
          <span className="eyebrow">Operator platformy Kasoa.pl</span>
          <h1>Tworzymy przestrzeń do prostszego handlu.</h1>
          <p className="lead">
            KASAWA sp. z o.o. rozwija i prowadzi Kasoa.pl — platformę, która
            ułatwia kupowanie i sprzedawanie nowych oraz używanych produktów
            pomiędzy użytkownikami.
          </p>
          <div className="hero-actions">
            <a className="button" href="https://kasoa.pl" target="_blank" rel="noreferrer">
              Odwiedź Kasoa.pl ↗
            </a>
            <a className="button button-secondary" href="#o-firmie">
              Poznaj KASAWA
            </a>
          </div>
          <p className="hero-note">KASAWA sp. z o.o. · Operator platformy internetowej Kasoa.pl</p>
        </div>

        <div className="hero-visual" aria-label="Kasoa łączy kupujących i sprzedających">
          <div className="orbit">
            <div className="orbit-core">
              <strong>kasoa.pl</strong>
              <span>marketplace</span>
            </div>
            <span className="orbit-tag tag-buyer">Kupujący</span>
            <span className="orbit-tag tag-seller">Sprzedający</span>
            <span className="orbit-tag tag-platform">Jedna platforma</span>
          </div>
        </div>
      </div>
    </section>
  );
}
