import type { Metadata } from "next";

export const metadata: Metadata = { title: "Zasady korzystania", description: "Zasady korzystania z bezpłatnej gry logicznej online.", alternates: { canonical: "/regulamin" } };

export default function TermsPage() {
  return <article className="content-page"><div className="container content-wrap"><span className="eyebrow">ZASADY KORZYSTANIA</span><h1>Graj po <em>swojemu.</em></h1><p className="content-lead">Gra jest dostępna bezpłatnie i bez rejestracji. Te krótkie zasady opisują, czego możesz oczekiwać podczas korzystania z witryny.</p><div className="content-rule" />
    <h2>Dostęp do gry</h2><p>Możesz korzystać ze wszystkich dostępnych poziomów w celach osobistych. Nie ma limitu prób ani opłat za podpowiedzi. Do gry potrzebujesz aktualnej przeglądarki z włączoną obsługą skryptów.</p>
    <h2>Postęp i dostępność</h2><p>Postęp jest przechowywany lokalnie na Twoim urządzeniu. Po zmianie urządzenia, przeglądarki lub wyczyszczeniu danych nie zostanie przeniesiony. Dokładamy starań, aby strona działała poprawnie, lecz krótkie przerwy techniczne mogą się zdarzyć.</p>
    <h2>Treści i działanie</h2><p>Plansze, opisy i wygląd witryny są przeznaczone do korzystania w ramach tej strony. Nie ingeruj w działanie usługi w sposób utrudniający korzystanie innym osobom.</p>
    <h2>Aktualizacje</h2><p>Poziomy, funkcje i te zasady mogą być aktualizowane. Zmiany w zasadach będą publikowane na tej stronie. Ostatnia aktualizacja: 8 października 2026 r.</p>
  </div></article>;
}
