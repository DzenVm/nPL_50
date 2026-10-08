import Link from "next/link";
import Game from "@/components/Game";

const steps = [
  { number: "01", title: "Spójrz na początek", text: "Jasny punkt w lewym górnym rogu wysyła promień. Drugi punkt czeka po przeciwnej stronie planszy." },
  { number: "02", title: "Obracaj odcinki", text: "Każde kliknięcie obraca płytkę o ćwierć obrotu. Dopasuj końce sąsiednich ścieżek." },
  { number: "03", title: "Doprowadź światło", text: "Gdy powstanie ciągłe połączenie, cel rozbłyśnie. Możesz wtedy przejść do kolejnej planszy." },
];

const faqs = [
  { question: "Czy gra jest naprawdę bezpłatna?", answer: "Tak. Wszystkie pięć poziomów jest dostępnych bez opłat, rejestracji i limitu prób." },
  { question: "Czy muszę zakładać konto?", answer: "Nie. Możesz rozpocząć od razu. Informacja o ukończonych poziomach zostaje tylko w pamięci lokalnej Twojej przeglądarki." },
  { question: "Co zrobić, gdy utknę na planszy?", answer: "Użyj przycisku „Pokaż jeden ruch”. Ustawi on jeden fragment właściwej trasy. Możesz korzystać z podpowiedzi tyle razy, ile potrzebujesz." },
  { question: "Czy mogę grać na telefonie?", answer: "Tak. Plansza dopasowuje się do mniejszego ekranu, a płytki można obracać dotykiem." },
  { question: "Jak usunąć zapisany postęp?", answer: "Wyczyść dane tej strony w ustawieniach przeglądarki. Wyniki nie są wysyłane na serwer." },
];

export default function Home() {
  return <>
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-mark" /> GRA LOGICZNA, KTÓRA DAJE ODDECH</span><h1>Znajdź drogę<br />dla <em>światła.</em></h1><p className="hero-lead">Obracaj fragmenty trasy, łącz punkty i odkrywaj kolejne rozwiązania. Pięć autorskich plansz, zero pośpiechu i przyjemność z każdego dobrego ruchu.</p><div className="hero-actions"><Link className="button button-dark" href="#gra">Rozpocznij grę <span aria-hidden="true">↗</span></Link><Link className="text-link" href="#jak-grac">Zobacz, jak to działa <span aria-hidden="true">↓</span></Link></div><div className="hero-proof"><div className="proof-stars" aria-hidden="true">✦ ✦ ✦</div><span>Bez konta <i /> Bez opłat <i /> We własnym tempie</span></div></div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit art-orbit-one" /><div className="art-orbit art-orbit-two" /><div className="art-card"><div className="art-card-top"><span>POŁĄCZ PUNKTY</span><span>01 / 05</span></div><div className="art-grid">{["start", "h", "turn", "empty", "empty", "turn", "v", "empty", "empty", "h", "turn", "empty", "empty", "turn", "h", "goal"].map((cell, index) => <span className={`art-cell art-${cell}`} key={index}>{cell === "start" ? "✦" : cell === "goal" ? "◉" : ""}</span>)}</div><div className="art-card-bottom"><span>MAŁY RUCH</span><span className="art-wave">⌁⌁⌁</span><span>WIELKA SATYSFAKCJA</span></div></div><div className="art-spark art-spark-one">✳</div><div className="art-spark art-spark-two">✦</div></div>
    </div><div className="container hero-bottom"><span>PRZEWIŃ I ZAGRAJ</span><span>↓</span><span>ŁAMIGŁÓWKA NA KAŻDĄ CHWILĘ</span></div></section>

    <section className="intro-band"><div className="container intro-inner"><span className="eyebrow">PROSTY POMYSŁ, WIELE MOŻLIWOŚCI</span><p>Nie musisz znać zasad skomplikowanych gier. Wystarczy zauważyć, <em>gdzie kończy się jedna linia, a zaczyna następna.</em></p><div className="intro-stats"><div><strong>05</strong><span>autorskich poziomów</span></div><div><strong>∞</strong><span>prób i podejść</span></div><div><strong>0</strong><span>formularzy</span></div></div></div></section>

    <section className="game-section"><div className="container"><Game /></div></section>

    <section className="how-section section-pad" id="jak-grac"><div className="container"><div className="section-heading two-col-heading"><div><span className="eyebrow">JAK GRAĆ</span><h2>Trzy kroki.<br /><em>Mnóstwo odkryć.</em></h2></div><p>Gra opiera się na jednej czytelnej zasadzie: światło płynie tylko tam, gdzie dwa odcinki trasy spotykają się na krawędzi pól.</p></div><div className="steps-grid">{steps.map((step) => <article className="step-card" key={step.number}><span className="step-num">{step.number}</span><div className={`step-icon step-icon-${step.number}`} aria-hidden="true"><span>✦</span></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>

    <section className="benefit-section"><div className="container benefit-grid"><div className="benefit-visual" aria-hidden="true"><div className="benefit-circle benefit-circle-one" /><div className="benefit-circle benefit-circle-two" /><div className="benefit-symbol">✳</div><span className="benefit-caption">POMYŚL. OBRÓĆ. POŁĄCZ.</span></div><div className="benefit-copy"><span className="eyebrow">DLACZEGO WARTO ZAGRAĆ</span><h2>Mała przerwa,<br /><em>która wciąga.</em></h2><p>Każda plansza daje konkretny cel i swobodę szukania własnej drogi. Nie ma odliczania ani kar za pomyłki. Możesz eksperymentować, wracać do poprzednich poziomów i rozwiązać je na nowo.</p><ul><li><span>↗</span> Jasny cel od pierwszej sekundy</li><li><span>↗</span> Podpowiedź zawsze pod ręką</li><li><span>↗</span> Rozgrywka na komputerze i telefonie</li></ul><Link className="text-link" href="/o-grze">Poznaj pomysł na grę <span aria-hidden="true">↗</span></Link></div></div></section>

    <section className="faq-section section-pad" id="pytania"><div className="container faq-grid"><div><span className="eyebrow">DOBRZE WIEDZIEĆ</span><h2>Najczęstsze<br /><em>pytania.</em></h2><p>Wszystko, co warto wiedzieć przed pierwszym ruchem.</p><Link className="button button-dark" href="#gra">Zagraj bez rejestracji <span aria-hidden="true">↗</span></Link></div><div className="faq-list">{faqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div></section>
  </>;
}
