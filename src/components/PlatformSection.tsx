import React from "react";

export function PlatformSection() {
  return (
    <section className="section section-white" id="platforma">
      <div className="site-container">
        <div className="platform-banner">
          <div>
            <span className="eyebrow eyebrow-light">Nasza platforma</span>
            <h2>Odkryj Kasoa.pl</h2>
            <p>
              Meble, elektronika, AGD i wiele innych kategorii. Nowe i używane
              produkty od osób prywatnych — kupuj i sprzedawaj na jednej platformie.
            </p>
          </div>
          <a className="button button-light" href="https://kasoa.pl" target="_blank" rel="noreferrer">
            Przejdź do Kasoa.pl ↗
          </a>
        </div>
      </div>
    </section>
  );
}
