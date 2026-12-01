// Einzige Quelle für alle Seiten der Website (Variante B).
// Hier änderst du Titel, URL, Job und Platz einer Seite.
// bereich: "nav" = Hauptnavigation, "cta" = Button oben rechts,
//          "footer" = Footer, "versteckt" = nicht verlinkt, noindex, nicht in sitemap.xml

export const websiteJob =
  'Meine Website bringt junge Berufstätige, die eine Fernreise planen, dazu, den Gratis-Check für ihr Reiseziel zu starten.';

export const pages = [
  { titel: 'Home', url: '/', bereich: 'nav',
    job: 'Erklärt in Sekunden, was Calmpass ist, und führt zum Gratis-Check.' },
  { titel: "So funktioniert's", url: '/angebot', bereich: 'nav',
    job: 'Verkauft das Angebot: was du bekommst, wie es läuft, was es kostet.' },
  { titel: 'Über uns', url: '/ueber-uns', bereich: 'nav',
    job: 'Schafft Vertrauen: wer dahintersteht und woher die Infos kommen.' },
  { titel: 'Kontakt', url: '/kontakt', bereich: 'nav',
    job: 'Macht Fragen leicht: Formular, Mail, Antwortzeit.' },
  { titel: 'Gratis-Check', url: '/gratis-check', bereich: 'cta',
    job: 'Haupt-CTA: Reiseziel und Datum eingeben, Liste „Das brauchst du“ erhalten.' },

  { titel: 'Impressum', url: '/impressum', bereich: 'footer',
    job: 'Pflichtangaben nach § 5 DDG.' },
  { titel: 'Datenschutz', url: '/datenschutz', bereich: 'footer',
    job: 'Datenschutzerklärung nach DSGVO, auch für das Formular.' },
  { titel: 'AGB', url: '/agb', bereich: 'footer',
    job: 'Regeln für Testwoche und Reise-Pass (nötig, sobald verkauft wird).' },

  { titel: 'Danke', url: '/danke', bereich: 'versteckt',
    job: 'Bestätigt den Gratis-Check und nennt den nächsten Schritt.' },
  { titel: 'Landingpage Frühplaner', url: '/lp/fruehplaner', bereich: 'versteckt',
    job: 'Für Mara aus Ads und Newsletter: jede Woche nur das nächste To-do.' },
  { titel: 'Landingpage Last-Minute', url: '/lp/last-minute', bereich: 'versteckt',
    job: 'Für Tim aus Ads: sofort wissen, was zwingend ist und ob die Zeit reicht.' },
  { titel: '404', url: '/404', bereich: 'versteckt',
    job: 'Fängt tote Links ab und führt zurück zu Home und Gratis-Check.' },
];

export const nav = pages.filter((p) => p.bereich === 'nav');
export const cta = pages.find((p) => p.bereich === 'cta');
export const footer = pages.filter((p) => p.bereich === 'footer');
export const versteckt = pages.filter((p) => p.bereich === 'versteckt');
export const byUrl = (url) => pages.find((p) => p.url === url);
