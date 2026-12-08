// Preise, eine Quelle für /angebot und beide Landingpages.
// 07.12.2026: neue Stufen aus der Product Ladder (Kurs Woche 3, Tag 1): Pass, Pass Plus, Gruppen-Pass Plus,
// dazu der Partner-Pass als kleiner Zusatz. Preise sind noch Spannen mit „ca.“, feste Preise nach dem Pricing (Mittwoch).
/** @type {{ titel: string; betrag: string; zusatz?: string; chip?: string; chipArt?: 'ok' | 'warn' | 'info'; punkte: { text: string; icon?: string }[] }[]} */
export const preise = [
  { chip: 'Zum Start', titel: 'Gratis-Check und 7 Tage testen', betrag: '0 €', punkte: [
    { text: '<strong>Gratis-Check:</strong> deine wichtigsten To-dos per Mail, ohne Konto' },
    { text: '<strong>7 Tage testen:</strong> alles freigeschaltet, ab sofort oder zu deinem Wunschtermin' },
    { text: 'Endet von allein, du musst nichts kündigen' },
  ] },
  { chip: 'Pro Reise', chipArt: 'ok', titel: 'Calmpass-Pass', betrag: 'ca. 10–12 €', zusatz: 'pro Reise', punkte: [
    { text: '<strong>Recherche-Agent:</strong> Einreiseregeln mit Quelle und Prüfdatum' },
    { text: '<strong>Fristen-Agent:</strong> Fristen, Countdown und Erinnerungen' },
    { text: '<strong>Änderungs-Alarm</strong> für dein Ziel' },
    { text: 'Einmal zahlen, kein Abo' },
  ] },
  { chip: 'Alles dabei', chipArt: 'ok', titel: 'Pass Plus', betrag: 'ca. 19–24 €', zusatz: 'pro Reise', punkte: [
    { text: 'Alles aus dem Calmpass-Pass' },
    { icon: 'tresor', text: '<strong>Dokumenten-Tresor,</strong> auch offline am Gate' },
    { text: '<strong>Reise-Assistent</strong> unterwegs' },
    { text: '<strong>Rückblick</strong> nach der Reise' },
  ] },
  { chip: 'Für die Gruppe', titel: 'Gruppen-Pass Plus', betrag: 'ca. 39–49 €', zusatz: 'bis 6 Personen', punkte: [
    { icon: 'nutzer', text: 'Pass Plus für bis zu 6 Personen' },
    { text: 'Eine Person zahlt, jede:r bekommt eine eigene Liste' },
    { text: 'Einmal zahlen, kein Abo' },
  ] },
];

// Kleiner Zusatz (Order Bump) unter den Preiskarten
export const partnerPass = 'Reist du zu zweit? Mit dem <strong>Partner-Pass</strong> für ca. 5 € zu deinem Pass seht ihr beide dieselbe Liste.';
