
export function OperatorSection() {
  return (
    <section className="section operator-section" id="o-firmie">
      <div className="site-container operator-grid">
        <div>
          <span className="eyebrow">Profil spółki</span>
          <h2>KASAWA — zarządzamy usługami, które ułatwiają handel.</h2>
          <p className="operator-statement">
            KASAWA sp. z o.o. to polska spółka, której celem jest
            ułatwianie kupowania i sprzedawania. Zarządzamy usługami,
            które pomagają ograniczać bariery w handlu, zmniejszać
            koszty i sprawiać, że codzienne transakcje stają się
            bardziej dostępne i wygodne.
          </p>
        </div>

        <div>
          <p className="body-copy">
            Obecnie główną działalnością KASAWA jest Kasoa.pl —
            marketplace łączący kupujących z prywatnymi sprzedawcami.
            Zarządzamy platformą i zapewniamy rozwiązania wspierające
            przebieg transakcji, w tym wygodne płatności oraz możliwość
            wyboru dostawy kurierskiej lub odbioru osobistego.
          </p>

          <p className="body-copy">
            Naszym celem jest ograniczanie niepotrzebnych przeszkód
            w kupowaniu i sprzedawaniu. Dlatego stawiamy na rozwiązania,
            które zwiększają dostępność zakupów, dają użytkownikom
            większą elastyczność i pomagają obniżać koszty transakcji.
          </p>

          <p className="body-copy">
            Kasoa.pl jest obecnie główną usługą prowadzoną przez
            KASAWA sp. z o.o. W przyszłości spółka może zarządzać
            również innymi usługami i przedsięwzięciami.
          </p>

          <dl className="company-facts">
            <div>
              <dt>Spółka</dt>
              <dd>KASAWA sp. z o.o.</dd>
            </div>
            <div>
              <dt>Profil działalności</dt>
              <dd>Zarządzanie i prowadzenie usług</dd>
            </div>
            <div>
              <dt>Obecna działalność</dt>
              <dd>Marketplace kasoa.pl</dd>
            </div>
            <div>
              <dt>Platforma</dt>
              <dd>
                <a
                  href="https://kasoa.pl"
                  target="_blank"
                  rel="noreferrer"
                >
                  kasoa.pl ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
