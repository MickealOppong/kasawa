import React from "react";

export function OperatorSection() {
  return (
    <section className="section" id="rola">
      <div className="site-container operator-grid">
        <div>
          <span className="eyebrow">Rola operatora</span>
          <h2>Operator platformy. Nie właściciel ofert.</h2>
          <p className="operator-statement">
            Kasoa.pl jest miejscem zawierania transakcji pomiędzy użytkownikami.
            KASAWA odpowiada za prowadzenie i rozwój platformy oraz
            udostępnianie jej funkcjonalności.
          </p>
        </div>

        <div>
          <p className="body-copy">
            Produkty prezentowane na Kasoa.pl są oferowane przez użytkowników
            platformy. KASAWA sp. z o.o. nie staje się automatycznie sprzedawcą
            tych produktów przez sam fakt udostępnienia platformy. Szczegółowy
            podział praw, obowiązków i zasad korzystania z serwisu określają
            właściwe regulaminy i warunki transakcji.
          </p>
          <dl className="company-facts">
            <div><dt>Spółka</dt><dd>KASAWA sp. z o.o.</dd></div>
            <div><dt>Rola</dt><dd>Operator platformy Kasoa.pl</dd></div>
            <div>
              <dt>Serwis</dt>
              <dd><a href="https://kasoa.pl" target="_blank" rel="noreferrer">kasoa.pl ↗</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
