# Gra logiczna: połącz światło

Polskojęzyczna gra logiczna zbudowana w Next.js 16, TypeScript i interaktywnym SVG. Bez kont, zewnętrznych czcionek, reklamowych skryptów i przesyłania wyników na serwer.

## Rozwój lokalny

Wymagany Node.js 24. Wersja jest przypięta w `.nvmrc` i `package.json`.

```bash
npm install
npm run dev
```

## Wdrożenie

Repozytorium jest przygotowane do wdrożenia przez integrację Git z Vercel. Nazwa projektu: `n-pl-50`. Framework: Next.js (wymuszony również w `vercel.json`). Polecenie budowania: `npm run build`. Domena kanoniczna w metadanych i mapie witryny: `https://vuznexalqi.online`.

Po podłączeniu domeny w panelu Vercel należy ustawić jej rekordy DNS zgodnie z wartościami pokazanymi przez Vercel. Sama konfiguracja aplikacji nie zmienia DNS.

Gra zapisuje postęp wyłącznie w pamięci lokalnej przeglądarki. Nie używa analityki ani śledzenia reklamowego. Jeśli takie narzędzia zostaną dodane, należy zaktualizować politykę prywatności i wdrożyć odpowiedni mechanizm zgody.
