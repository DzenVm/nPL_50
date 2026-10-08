import Link from "next/link";

export function Header() {
  return <header className="site-header"><div className="container header-inner">
    <Link className="site-wordmark" href="/" aria-label="Strona główna">gra logiczna <span>online</span></Link>
    <nav className="main-nav" aria-label="Nawigacja główna"><Link href="/#gra">Graj</Link><Link href="/#jak-grac">Jak grać</Link><Link href="/o-grze">O grze</Link><Link href="/#pytania">Pytania</Link></nav>
    <Link className="header-cta" href="/#gra">Zagraj teraz <span aria-hidden="true">↗</span></Link>
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-main">
    <div><span className="eyebrow">CHWILA DLA GŁOWY</span><h2>Jedna plansza<br />na dobry początek.</h2><p>Bezpłatna gra logiczna, do której możesz wrócić wtedy, kiedy masz ochotę pomyśleć inaczej.</p><Link className="button button-dark" href="/#gra">Przejdź do gry <span aria-hidden="true">↗</span></Link></div>
    <div className="footer-links"><div><strong>Odkrywaj</strong><Link href="/#gra">Gra</Link><Link href="/#jak-grac">Jak grać</Link><Link href="/o-grze">O grze</Link></div><div><strong>Informacje</strong><Link href="/prywatnosc">Prywatność</Link><Link href="/regulamin">Zasady korzystania</Link><Link href="/cookies">Pliki lokalne</Link></div></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Gra logiczna online</span><span>Stworzone z myślą o spokojnej rozgrywce.</span></div></footer>;
}
