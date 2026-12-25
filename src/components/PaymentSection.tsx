
export function PaymentSection() {
  return (
    <section className="section payment-section" id="platnosci">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">Płatności i odbiór na Kasoa.pl</span>
          <h2>Większa elastyczność przy zakupach.</h2>
          <p>
            Wygodne płatności online, możliwość odroczenia płatności
            oraz wybór sposobu odbioru dopasowanego do Twoich potrzeb.
          </p>
        </div>

        <article className="payment-card payment-featured kasoa-bnpl-card">
          <div className="bnpl-copy">
            <span className="payment-label">
              KASOA.PL · KUP TERAZ, ZAPŁAĆ PÓŹNIEJ
            </span>
            <h3>
              Kup teraz.<br />
              <em>Zapłać później.</em>
            </h3>
            <p>
              Znalazłeś coś dla siebie? Skorzystaj z większej swobody
              przy zakupach. Opcja „Kup teraz, zapłać później” jest
              dostępna dla wszystkich zamówień na Kasoa.pl, zapewniając
              dodatkową elastyczność podczas finalizowania zakupów.
            </p>
            <span className="payment-highlight">
              BNPL na Kasoa.pl — elastyczność w każdym zamówieniu.
            </span>
          </div>

          <div className="bnpl-visual" aria-label="Kasoa — Kup teraz, zapłać później">
            <img
              className="bnpl-photo"
              src="/images/kasoa-home-appliances.jpg"
              alt="Garnki, patelnie i blender na sklepowej ekspozycji"
              loading="lazy"
            />
            <div className="bnpl-photo-overlay">
              <span className="bnpl-kasoa">
                kasoa<span>.</span>pl
              </span>
              <strong>
                Kup teraz.<br />
                Zapłać później.
              </strong>
              <span>
                Opcja BNPL dostępna dla wszystkich zamówień.
              </span>
            </div>
          </div>
        </article>

        <div className="payment-grid payment-secondary-row">
          <article className="payment-card">
            <span className="payment-icon">01</span>
            <h3>Płatności online</h3>
            <p>
              Opłać zamówienie online, korzystając z metod płatności
              zintegrowanych z Kasoa.pl.
            </p>
          </article>

          <article className="payment-card">
            <span className="payment-icon">02</span>
            <h3>Prosty checkout</h3>
            <p>
              Podsumowanie zamówienia, wybór sposobu odbioru
              i płatność w jednym uporządkowanym procesie zakupowym.
            </p>
          </article>

          <article className="payment-card">
            <span className="payment-icon">03</span>
            <h3>Wybierz sposób odbioru</h3>
            <p>
              Możesz skorzystać z dostawy kurierskiej pod wskazany
              adres lub — jeśli sprzedawca oferuje taką możliwość —
              odebrać produkt osobiście. Odbiór w swojej okolicy
              pozwala uniknąć kosztów dostawy kurierskiej.
            </p>
          </article>
        </div>

        <p className="payment-disclaimer">
          Opcja „Kup teraz, zapłać później” jest zintegrowaną metodą
          płatności dostępną dla wszystkich zamówień na Kasoa.pl.
          KASAWA sp. z o.o. nie udziela samodzielnie kredytów
          konsumenckich ani nie świadczy we własnym zakresie usług
          finansowania zakupów. Warunki finansowania, harmonogram
          spłat, ewentualne koszty oraz decyzje dotyczące przyznania
          finansowania określa zewnętrzny dostawca usługi.
          Przed skorzystaniem z tej metody płatności zapoznaj się
          z warunkami dostawcy.
        </p>
      </div>
    </section>
  );
}
