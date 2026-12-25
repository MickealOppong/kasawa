
const categories = [
  {
    title: "Meble",
    description: "Sofy, stoły, krzesła i wyposażenie wnętrz — znajdź rzeczy, które pasują do Twojego domu.",
    image: "/images/kasoa-furniture.jpg",
    alt: "Dwie osoby niosące zieloną sofę",
    url: "https://www.kasoa.pl/shop?category=home_garden_21&page=1#shop-products",
  },
  {
    title: "AGD",
    description: "Sprzęt kuchenny i domowy do codziennego użytku.",
    image: "/images/kasoa-agd.jpg",
    alt: "Kuchnia z lodówką, kuchenką i ekspresem do kawy",
    url: "https://www.kasoa.pl/shop?category=all_0&page=1#shop-products",
  },
  {
    title: "Moda",
    description: "Ubrania, buty i dodatki, również z drugiego obiegu.",
    image: "/images/kasoa-fashion.jpg",
    alt: "Brązowe skórzane buty i złożone swetry",
    url: "https://www.kasoa.pl/shop?category=all_0&page=1#shop-products",
  },
  {
    title: "Torby i plecaki",
    description: "Plecaki i torby na co dzień, do szkoły i w podróż.",
    image: "/images/kasoa-bags.jpg",
    alt: "Kolorowe plecaki zawieszone obok siebie",
    url: "https://www.kasoa.pl/shop?category=all_0&page=1#shop-products",
  },
];

const benefits = [
  {
    number: "01",
    title: "Odkrywaj produkty",
    description: "Przeglądaj oferty z najważniejszych kategorii i wielu innych działów.",
  },
  {
    number: "02",
    title: "Kupuj i sprzedawaj",
    description: "Kasoa łączy kupujących i prywatnych sprzedawców, ułatwiając prezentowanie ofert i realizację zakupów.",
  },
  {
    number: "03",
    title: "Daj rzeczom drugie życie",
    description: "Wybieraj produkty z drugiego obiegu i pozwól przedmiotom znaleźć kolejnego właściciela.",
  },
];

export function AboutSection() {
  return (
    <section className="section section-white" id="kasoa">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">Obecna działalność KASAWA</span>
          <h2>kasoa.pl — marketplace zarządzany przez KASAWA.</h2>
          <p>
            Kasoa.pl to internetowa platforma marketplace, która łączy kupujących
            i prywatnych sprzedawców, umożliwiając odkrywanie, kupowanie i sprzedawanie
            nowych oraz używanych produktów. Przeglądaj najważniejsze kategorie,
            odkrywaj różnorodne oferty i szukaj produktów dostępnych w Twojej okolicy.
          </p>
        </div>

        <div
          id="kategorie"
          className="kasoa-category-gallery kasoa-category-gallery-four"
          aria-label="Najważniejsze kategorie produktów na Kasoa.pl"
        >
          {categories.map((category) => (
            <article className="kasoa-category-card" key={category.title}>
              <img src={category.image} alt={category.alt} loading="lazy" />
              <div className="kasoa-category-copy">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <a href={category.url} target="_blank" rel="noreferrer">
                  Przeglądaj kategorię ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="feature-grid">
          {benefits.map((benefit) => (
            <article className="feature-card" key={benefit.number}>
              <div className="feature-icon">{benefit.number}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
