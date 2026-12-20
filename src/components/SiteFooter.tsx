import React from "react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div>
          <strong>KASAWA sp. z o.o.</strong>
          <span>Operator platformy Kasoa.pl</span>
        </div>
        <span>© {new Date().getFullYear()} KASAWA sp. z o.o. Wszelkie prawa zastrzeżone.</span>
        <a href="https://kasoa.pl" target="_blank" rel="noreferrer">kasoa.pl ↗</a>
      </div>
    </footer>
  );
}
