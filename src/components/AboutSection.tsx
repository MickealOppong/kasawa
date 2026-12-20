import React from "react";

const services = [
  {
    number: "01",
    title: "Rozwijamy platformę",
    description:
      "Projektujemy i utrzymujemy rozwiązania technologiczne wspierające korzystanie z Kasoa.pl.",
  },
  {
    number: "02",
    title: "Łączymy użytkowników",
    description:
      "Tworzymy miejsce, w którym kupujący mogą odkrywać oferty, a sprzedający prezentować swoje produkty.",
  },
  {
    number: "03",
    title: "Ułatwiamy transakcje",
    description:
      "Udostępniamy funkcje platformy wspierające proces zakupu, płatności i realizacji zamówienia.",
  },
];

export function AboutSection() {
  return (
    <section className="section section-white" id="o-firmie">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">O spółce</span>
          <h2>Technologia, która ułatwia wymianę.</h2>
          <p>
            KASAWA sp. z o.o. jest operatorem platformy Kasoa.pl. Naszym
            zadaniem jest rozwijanie środowiska internetowego, w którym
            użytkownicy mogą prezentować oferty, znajdować produkty i
            realizować transakcje za pośrednictwem dostępnych funkcji platformy.
          </p>
        </div>

        <div className="feature-grid">
          {services.map((service) => (
            <article className="feature-card" key={service.number}>
              <div className="feature-icon">{service.number}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
