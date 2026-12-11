// Einzige Quelle für alle Seiten der Website (Variante B).
// Hier änderst du Titel, URL, Job und Platz einer Seite.
// bereich: "nav" = Hauptnavigation, "cta" = Button oben rechts (Haupt-CTA),
//          "unterseite" = nicht im Menü, aber verlinkt und bei Google (z. B. Länderseiten),
//          "footer" = Footer, "versteckt" = nicht verlinkt, noindex, nicht in sitemap.xml
// ohneIndex: true = Seite bleibt verlinkt, bekommt aber noindex und fehlt in der sitemap.xml (Impressum, Datenschutz, 11.12.2026)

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
  { titel: 'Welcher Typ bist du?', url: '/welcher-typ', bereich: 'nav',
    job: 'Hilft dir zu sehen, ob du Frühplaner:in oder Last-Minute bist, und zeigt, wie Calmpass für deinen Typ arbeitet.' },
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

  { titel: 'FAQ', url: '/faq', bereich: 'unterseite', // im Footer unter „Schreib uns“ (Fuss.astro)
    job: 'Alle Fragen an einem Ort, nach Themen und mit Suche (seit 09.12.2026); die Seiten zeigen nur ihre 3 wichtigsten.' },
  { titel: 'Impressum', url: '/impressum', bereich: 'footer', ohneIndex: true,
    job: 'Pflichtangaben nach § 5 DDG.' },
  { titel: 'Datenschutz', url: '/datenschutz', bereich: 'footer', ohneIndex: true,
    job: 'Datenschutzerklärung nach DSGVO, auch für das Formular.' },
  { titel: 'AGB', url: '/agb', bereich: 'footer',
    job: 'Regeln für Gratis-Check, Testwoche und Calmpass-Pass (Vorlage, vor dem Livegang prüfen lassen).' },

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
// Haupt-CTA. Fehlt er, bricht der Build mit klarer Meldung ab (und TypeScript weiß: cta ist immer da).
const ctaSeite = pages.find((p) => p.bereich === 'cta');
if (!ctaSeite) throw new Error('pages.mjs: Es fehlt eine Seite mit bereich "cta".');
export const cta = ctaSeite;
// Reihenfolge im Menü und im Footer (Wunsch 07.12.2026): Home, So funktioniert's, Welcher Typ bist du?, Länder-Check,
// Gratis-Check, Über uns, Kontakt. Die beiden Landingpages stehen nicht mehr im Menü, sie hängen an /welcher-typ.
const menueUrls = ['/angebot', '/welcher-typ', '/reiseziele', '/gratis-check', '/ueber-uns', '/kontakt'];
export const menue = menueUrls.map((url) => {
  const p = pages.find((s) => s.url === url);
  if (!p) throw new Error('pages.mjs: Menü-Seite fehlt: ' + url);
  return p;
});
export const footer = pages.filter((p) => p.bereich === 'footer');
export const versteckt = pages.filter((p) => p.bereich === 'versteckt');
// Alles, was nicht in die sitemap.xml soll: versteckte Seiten und Seiten mit ohneIndex
export const nichtInSitemap = pages.filter((p) => p.bereich === 'versteckt' || p.ohneIndex);
export const byUrl = (url) => pages.find((p) => p.url === url);
