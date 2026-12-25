export function SiteFooter() {
  return (
    <footer className="site-footer" id="kontakt">
      <div className="site-container footer-inner">
        <div className="footer-company">
          <strong>KASAWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ</strong>
          <span>KASAWA sp. z o.o. — operator platformy marketplace Kasoa.pl.</span>
          <span>ul. Kostromska nr 55 lok. 95, 97-300 Piotrków Trybunalski, Polska</span>
          <span>KRS: 0001269876</span>
          <span>NIP: 7712946929</span>
          <span>REGON: 54582126100000</span>
          <a href="https://kasoa.pl" target="_blank" rel="noreferrer">Kasoa.pl ↗</a>
          <a href="mailto:kasawa.corp@gmail.com">kasawa.corp@gmail.com</a>
          <a href="tel:+48722364131">+48 722 364 131</a>
        </div>

        <span className="footer-copyright">
          © {new Date().getFullYear()} KASAWA sp. z o.o. Wszelkie prawa zastrzeżone.
        </span>
      </div>
    </footer>
  );
}
