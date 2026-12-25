
const steps = [
  {
    number: "01",
    title: "Znajdź produkt",
    description: "Przeglądaj oferty i odkrywaj produkty, również dostępne w Twojej okolicy.",
  },
  {
    number: "02",
    title: "Złóż zamówienie",
    description: "Dodaj produkt do koszyka i przejdź przez bezpieczny proces płatności.",
  },
  {
    number: "03",
    title: "Wybierz sposób odbioru",
    description: "Skorzystaj z dostawy kurierskiej lub umów się ze sprzedawcą na odbiór osobisty, jeśli jest dostępny.",
  },
];

export function BusinessModelSection() {
  return (
    <section className="section section-white" id="jak-dziala">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">Zakupy na kasoa.pl</span>
          <h2>Od znalezienia produktu do wygodnego odbioru.</h2>
          <p>
            kasoa łączy oferty prywatnych sprzedawców z bezpiecznym procesem
            zakupowym oraz dwiema możliwościami odbioru: dostawą kurierską
            i odbiorem osobistym.
          </p>
        </div>

        <div className="feature-grid principle-grid">
          {steps.map((step) => (
            <article className="feature-card" key={step.number}>
              <div className="feature-icon">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="collection-highlight">
          <div className="collection-highlight-mark" aria-hidden="true">
            ⌖
          </div>
          <div>
            <span className="eyebrow">Odbiór osobisty</span>
            <h3>Kupuj bliżej. Ogranicz koszty dostawy.</h3>
            <p>
              Znalazłeś produkt w swojej okolicy? Jeśli sprzedawca oferuje
              odbiór osobisty, możesz uzgodnić bezpośrednie przekazanie
              przedmiotu. To wygodna alternatywa dla dostawy kurierskiej,
              która pozwala uniknąć kosztów przesyłki i ułatwia lokalne transakcje.
            </p>
          </div>
        </div>

        <div className="sell-strip">
          <img src="/images/kasoa-shoes.jpg" alt="Używane buty sportowe na stoisku" loading="lazy" />
          <div>
            <strong>Masz coś, co może przydać się komuś innemu?</strong>
            <span>
              Wystaw produkt na kasoa.pl i znajdź mu nowego właściciela.
            </span>
          </div>
          <a
            className="button"
            href="https://kasoa.pl/sell"
            target="_blank"
            rel="noreferrer"
          >
            Sprzedawaj na kasoa ↗
          </a>
        </div>
      </div>
    </section>
  );
}
