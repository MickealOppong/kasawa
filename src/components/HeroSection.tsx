import { HeroVideo } from "./HeroVideo";
import { RotatingWords } from "./RotatingWords";

export function HeroSection() {
  return (
    <section className="cine" id="top">
      <HeroVideo />
      <div className="site-container cine-copy">
        <h1>KASAWA</h1>
        <p className="cine-tagline">
          Kupowanie i sprzedawanie.
          <RotatingWords />
        </p>
        <p className="lead">
          KASAWA sp. z o.o. to polska spółka. Zarządzamy usługami, które
          pomagają ograniczać bariery w handlu i ułatwiają codzienne transakcje.
        </p>
        <div className="hero-actions">
          <a className="button" href="#o-firmie">Poznaj spółkę</a>
          <a className="button button-secondary" href="#kasoa">
            Nasza działalność
          </a>
        </div>
        <p className="hero-note">
          KASAWA sp. z o.o. zarządza platformą Kasoa.pl. Produkty w ofertach
          pochodzą od użytkowników platformy.
        </p>
      </div>
    </section>
  );
}
