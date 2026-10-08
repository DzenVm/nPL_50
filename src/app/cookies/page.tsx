import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pliki lokalne", description: "Jak gra przechowuje informację o ukończonych poziomach w przeglądarce.", alternates: { canonical: "/cookies" } };

export default function CookiesPage() {
  return <article className="content-page"><div className="container content-wrap"><span className="eyebrow">ZAPIS W PRZEGLĄDARCE</span><h1>Pliki i dane <em>lokalne.</em></h1><p className="content-lead">Gra wykorzystuje pamięć lokalną przeglądarki, aby zaznaczać ukończone poziomy. To wygodny zapis na Twoim urządzeniu.</p><div className="content-rule" />
    <h2>Co jest zapisywane?</h2><p>Wyłącznie lista numerów ukończonych plansz. Nie zapisujemy imienia, adresu e-mail ani historii ruchów. Zapis powstaje dopiero po rozwiązaniu poziomu.</p>
    <h2>Czy używamy plików cookie?</h2><p>Sama gra nie ustawia plików cookie do śledzenia ani personalizacji. Dane postępu są przechowywane w mechanizmie localStorage przeglądarki, a nie w reklamowym pliku cookie.</p>
    <h2>Jak to wyłączyć?</h2><p>Możesz zablokować lub wyczyścić dane witryny w ustawieniach przeglądarki. Gra nadal będzie działać, ale informacja o ukończonych poziomach może nie zostać zapamiętana.</p>
    <p>Ostatnia aktualizacja: 8 października 2026 r.</p>
  </div></article>;
}
