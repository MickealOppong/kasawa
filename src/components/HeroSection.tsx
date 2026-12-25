import { HeroVideo } from "./HeroVideo";
import { RotatingWords } from "./RotatingWords";

export function HeroSection() {
  return (
    <section className="cine" id="top">
      <HeroVideo />
      <div className="site-container cine-copy">
        <h1>
          Kupowanie i sprzedawanie.
          <RotatingWords />
        </h1>
        <p className="lead">
          KASAWA zarządza usługami, które pomagają ograniczać bariery w handlu
          i ułatwiają codzienne transakcje. Naszą obecną działalnością jest
          kasoa.pl — marketplace łączący kupujących i prywatnych sprzedawców.
        </p>
        <div className="hero-actions">
          <a className="button" href="#o-firmie">Poznaj KASAWA</a>
          <a className="button button-secondary" href="https://kasoa.pl" target="_blank" rel="noreferrer">
            Odwiedź kasoa.pl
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
