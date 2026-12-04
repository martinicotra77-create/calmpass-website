// Einzige Quelle für alle Seiten der Website (Variante B).
// Hier änderst du Titel, URL, Job und Platz einer Seite.
// bereich: "nav" = Hauptnavigation, "cta" = Button oben rechts (Haupt-CTA),
//          "unterseite" = nicht im Menü, aber verlinkt und bei Google (z. B. Länderseiten),
//          "footer" = Footer, "versteckt" = nicht verlinkt, noindex, nicht in sitemap.xml

export const websiteJob =
  'Meine Website bringt junge Berufstätige, die vor einer Fernreise stehen, dazu, Calmpass als verlässliche Quelle zu sehen und den Länder-Check für ihr Ziel zu lesen, damit sie ihre Reise ohne Stress planen und alles unter Kontrolle haben.';

// Die 15 MVP-Startländer. Jedes Land bekommt eine eigene Länder-Check-Seite.
export const laender = [
  { name: 'Thailand', slug: 'thailand' },
  { name: 'Japan', slug: 'japan' },
  { name: 'USA', slug: 'usa' },
  { name: 'Malediven', slug: 'malediven' },
  { name: 'Mexiko', slug: 'mexiko' },
  { name: 'Kenia', slug: 'kenia' },
  { name: 'Dominikanische Republik', slug: 'dominikanische-republik' },
  { name: 'Sri Lanka', slug: 'sri-lanka' },
  { name: 'Vietnam', slug: 'vietnam' },
  { name: 'Indonesien (Bali)', slug: 'indonesien' },
  { name: 'Tansania (Sansibar)', slug: 'tansania' },
  { name: 'Südafrika', slug: 'suedafrika' },
  { name: 'Australien', slug: 'australien' },
  { name: 'Indien', slug: 'indien' },
  { name: 'Peru', slug: 'peru' },
];

export const pages = [
  { titel: 'Home', url: '/', bereich: 'nav',
    job: 'Erklärt in Sekunden, was Calmpass ist, und führt zum Länder-Check.' },
  { titel: "So funktioniert's", url: '/angebot', bereich: 'nav',
    job: 'Zeigt, wie die App beim Planen hilft: Timeline, Erinnerungen, Änderungs-Alarm, Dokumenten-Tresor, Gruppenreisen, Preis.' },
  { titel: 'Über uns', url: '/ueber-uns', bereich: 'nav',
    job: 'Schafft Vertrauen: wer dahintersteht und woher die Infos kommen.' },
  { titel: 'Kontakt', url: '/kontakt', bereich: 'nav',
    job: 'Macht Fragen leicht: Formular, Mail, Antwortzeit.' },
  { titel: 'Länder-Check', url: '/reiseziele', bereich: 'cta',
    job: 'Haupt-CTA: Reiseziel wählen und sehen, was du wann brauchst.' },

  { titel: 'Länder-Check [Land]', url: '/reiseziele/[land]', bereich: 'unterseite',
    job: 'Eine Seite pro Startland: Visum, Impfungen, Dokumente auf einer Zeitachse, mit Quelle und Stand-Datum.' },
  { titel: 'Gratis-Check', url: '/gratis-check', bereich: 'unterseite',
    job: 'Nächster Schritt nach dem Länder-Check: persönliche Liste für dein Reisedatum per Mail.' },

  { titel: 'Impressum', url: '/impressum', bereich: 'footer',
    job: 'Pflichtangaben nach § 5 DDG.' },
  { titel: 'Datenschutz', url: '/datenschutz', bereich: 'footer',
    job: 'Datenschutzerklärung nach DSGVO, auch für das Formular.' },
  { titel: 'AGB', url: '/agb', bereich: 'footer',
    job: 'Regeln für Testwoche und Calmpass-Pass (nötig, sobald verkauft wird).' },

  { titel: 'Danke', url: '/danke', bereich: 'versteckt',
    job: 'Bestätigt den Gratis-Check und nennt den nächsten Schritt.' },
  { titel: 'Landingpage Frühplaner', url: '/lp/fruehplaner', bereich: 'versteckt',
    job: 'Für Mara aus Ads und Newsletter: jede Woche nur das nächste To-do.' },
  { titel: 'Landingpage Last-Minute', url: '/lp/last-minute', bereich: 'versteckt',
    job: 'Für Tim aus Ads: sofort wissen, was zwingend ist und ob die Zeit reicht.' },
  { titel: 'Stil-Board', url: '/bausteine', bereich: 'versteckt',
    job: 'Zeigt alle Bausteine aus DESIGN.md Punkt 8 (Kurs Tag 4), nur zum Arbeiten.' },
  { titel: '404', url: '/404', bereich: 'versteckt',
    job: 'Fängt tote Links ab und führt zurück zu Home und Länder-Check.' },
];

export const nav = pages.filter((p) => p.bereich === 'nav');
// Zusätzlich im Menü und im Footer (Wunsch 04.12.2026): Reiseziele, Gratis-Check und beide Landingpages.
// Die Landingpages bleiben noindex, sind aber jetzt verlinkt.
export const menueExtra = [
  { titel: 'Reiseziele', url: '/reiseziele' },
  { titel: 'Gratis-Check', url: '/gratis-check' },
  { titel: 'Last-Minute', url: '/lp/last-minute' },
  { titel: 'Frühplaner', url: '/lp/fruehplaner' },
];
// Haupt-CTA. Fehlt er, bricht der Build mit klarer Meldung ab (und TypeScript weiß: cta ist immer da).
const ctaSeite = pages.find((p) => p.bereich === 'cta');
if (!ctaSeite) throw new Error('pages.mjs: Es fehlt eine Seite mit bereich "cta".');
export const cta = ctaSeite;
export const footer = pages.filter((p) => p.bereich === 'footer');
export const versteckt = pages.filter((p) => p.bereich === 'versteckt');
export const byUrl = (url) => pages.find((p) => p.url === url);
