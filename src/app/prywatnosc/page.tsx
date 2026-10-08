import type { Metadata } from "next";

export const metadata: Metadata = { title: "Prywatność", description: "Informacje o danych i lokalnym zapisie postępu w grze logicznej online.", alternates: { canonical: "/prywatnosc" } };

export default function PrivacyPage() {
  return <article className="content-page"><div className="container content-wrap"><span className="eyebrow">INFORMACJE O DANYCH</span><h1>Twoja <em>prywatność.</em></h1><p className="content-lead">Do korzystania z gry nie potrzebujesz konta ani formularza. Poniżej wyjaśniamy, jakie informacje są używane podczas rozgrywki.</p><div className="content-rule" />
    <h2>Postęp gry</h2><p>Przeglądarka zapisuje na Twoim urządzeniu numery ukończonych poziomów. Dzięki temu widzisz, które plansze zostały już rozwiązane. Informacje te nie są przesyłane do nas ani do innych osób.</p>
    <h2>Dane podczas odwiedzin</h2><p>Witryna nie zawiera formularzy, kont użytkowników ani własnych narzędzi analitycznych. Podczas wyświetlania strony dostawca hostingu może przetwarzać standardowe dane techniczne potrzebne do dostarczenia witryny i ochrony usługi, takie jak adres IP i informacje o żądaniu.</p>
    <h2>Reklama i pomiary</h2><p>Obecna wersja strony nie uruchamia pikseli reklamowych, reklam ani narzędzi do personalizacji. Jeżeli w przyszłości zostaną dodane, niniejsza informacja zostanie zaktualizowana przed ich uruchomieniem, wraz z odpowiednim mechanizmem zgody, gdy będzie wymagany.</p>
    <h2>Usunięcie danych</h2><p>Możesz usunąć zapisane wyniki przez wyczyszczenie danych tej witryny w ustawieniach przeglądarki. Możesz również korzystać z gry w trybie prywatnym, jeśli nie chcesz zachowywać postępu po zamknięciu okna.</p>
    <h2>Zmiany informacji</h2><p>Treść tej strony może zostać zmieniona, jeśli zmieni się sposób działania gry lub zakres przetwarzanych danych. Ostatnia aktualizacja: 8 października 2026 r.</p>
  </div></article>;
}
