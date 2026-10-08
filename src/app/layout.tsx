import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/SiteChrome";
import "./globals.css";

const siteUrl = "https://vuznexalqi.online";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Gra logiczna online – połącz światło", template: "%s | Gra logiczna online" },
  description: "Bezpłatna gra logiczna po polsku. Obracaj fragmenty trasy, połącz światło z celem i rozwiązuj pięć coraz trudniejszych plansz. Bez rejestracji i bez limitu prób.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pl_PL", url: siteUrl, title: "Gra logiczna online – połącz światło", description: "Pięć plansz, jeden prosty cel: poprowadź światło przez labirynt obrotowych ścieżek." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f8f4eb" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl"><body><a className="skip-link" href="#main">Przejdź do treści</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
