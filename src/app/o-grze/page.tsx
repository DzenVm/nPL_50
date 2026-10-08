import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "O grze", description: "Poznaj pomysł na spokojną grę logiczną o łączeniu światła i dowiedz się, jak działają poziomy oraz podpowiedzi.", alternates: { canonical: "/o-grze" } };

export default function AboutPage() {
  return <article className="content-page"><div className="container content-wrap"><span className="eyebrow">O GRZE</span><h1>Chwila skupienia.<br /><em>Jasny cel.</em></h1><p className="content-lead">Ta gra powstała z prostego pomysłu: jedna plansza ma dawać satysfakcję z samodzielnego odkrycia rozwiązania, bez presji czasu i zbędnych przeszkód.</p>
    <div className="content-rule" /><h2>Co robisz na planszy?</h2><p>Na każdym polu leży fragment trasy. Kliknięcie lub dotknięcie obraca go o 90 stopni. Światło rusza z lewego górnego rogu i przepływa wyłącznie przez dopasowane końce sąsiednich fragmentów. Twoim zadaniem jest doprowadzić je do punktu końcowego w prawym dolnym rogu.</p>
    <h2>Jak rośnie trudność?</h2><p>Pierwsza plansza pozwala poznać zasady. Kolejne dodają więcej pól, zakrętów i ślepych odnóg. Każda z pięciu tras została ułożona osobno, więc rozwiązanie jednej nie zdradza odpowiedzi na następną.</p>
    <h2>Co, jeśli utkniesz?</h2><p>Przycisk podpowiedzi ustawia jeden fragment właściwej drogi. Możesz też rozpocząć poziom od nowa. Licznik ruchów i czasu pomaga obserwować własne podejścia, ale nie ogranicza gry.</p>
    <h2>Jak działa zapis postępu?</h2><p>Lista ukończonych poziomów jest zapisywana tylko w pamięci lokalnej przeglądarki. Nie trzeba zakładać konta, a wyniki nie trafiają na serwer. Po wyczyszczeniu danych strony postęp znika.</p>
    <div className="content-callout"><strong>Gotowy na pierwszy ruch?</strong><p>Cała gra jest dostępna od razu i bez opłat.</p><Link className="button button-dark" href="/#gra">Przejdź do planszy <span aria-hidden="true">↗</span></Link></div>
  </div></article>;
}
