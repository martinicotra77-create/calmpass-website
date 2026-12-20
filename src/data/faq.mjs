// Alle FAQ-Fragen an einem Ort (09.12.2026). Die Seiten zeigen nur ihre 3 wichtigsten Fragen (kurz),
// darunter „Alle Fragen ansehen“ → /faq. Die Seite /faq zeigt alle Fragen nach Themen, ohne Doppelte.
// Fragen aus dem SEO-Text kommen weiter aus seo-texte.md (seoTexte[url].fragen).
import { seoTexte } from './seo-texte.mjs';

const mail = 'hallocalmpass@gmail.com';
const seo = (url) => seoTexte[url]?.fragen ?? [];

export const start = [
  { frage: 'Wo finde ich die aktuellen Einreisebestimmungen für meine Fernreise?', antwort: 'Beim Auswärtigen Amt und bei den Botschaften deines Reiselands. Calmpass fasst sie für 15 Fernziele zusammen, nach Frist sortiert, mit Link zur Quelle und Prüfdatum.' },
  { frage: 'Was brauche ich für eine Fernreise?', antwort: 'Meist einen Reisepass, je nach Land ein Visum oder eine Einreisegenehmigung und manchmal Impfungen. Was für dein Ziel gilt, steht im <a href="/reiseziele">Länder-Check</a>.' },
  { frage: 'Wie lange muss mein Reisepass noch gültig sein?', antwort: 'Das legt jedes Land selbst fest, oft sind es mehrere Monate über die Rückreise hinaus. Den Wert für dein Ziel findest du mit Quelle im <a href="/reiseziele">Länder-Check</a>.' },
  { frage: 'Stimmen die Infos?', antwort: 'Wir nehmen sie von offiziellen Stellen und schreiben bei jedem Punkt dazu, wann wir sie geprüft haben. Regeln können sich kurzfristig ändern, deshalb gilt am Ende immer die zuständige Stelle.' },
  { frage: 'Googeln ist doch gratis?', antwort: 'Stimmt, und der Länder-Check auch. Calmpass sortiert dazu alles nach Frist, nennt die Quelle und meldet sich, wenn sich etwas ändert.' },
  { frage: 'Noch eine App?', antwort: 'Eine statt 30 Tabs. Sie zeigt dir nur das nächste To-do und meldet sich, wenn etwas fällig wird. Den Rest der Zeit lässt sie dich in Ruhe.' },
  { frage: 'Ich hab doch meine Excel-Liste.', antwort: 'Schön! Die merkt nur leider nicht, wenn sich eine Einreiseregel ändert. Calmpass meldet sich dann, mit Quelle und Prüfdatum.' },
  { frage: 'Was passiert mit meinen Daten?', antwort: 'Deine Dokumente liegen verschlüsselt auf Servern in der EU, und nur du entscheidest, wer sie sieht. Impfdaten speichern wir nur mit deiner ausdrücklichen Einwilligung, die du jederzeit widerrufen kannst.' },
  { frage: 'Ist das ein Abo?', antwort: 'Nein. Du zahlst einmal pro Reise, danach ist Schluss. Wie es genau läuft, steht unter <a href="/angebot">So funktioniert\'s</a>.' },
  { frage: 'Brauche ich ein Visum für Thailand?', antwort: 'Das hängt von deinem Pass, der Aufenthaltsdauer und dem Reisezweck ab, und die Regeln ändern sich. Den aktuellen Stand findest du im <a href="/reiseziele/thailand">Länder-Check Thailand</a>.' },
  { frage: 'Gibt es mein Reiseziel?', antwort: 'Wir starten mit 15 Ländern. Weitere kommen dazu, sobald wir sie genauso sorgfältig geprüft haben.' },
  ...seo('/'),
];

export const angebot = [
  { frage: 'Gibt es eine App, die mir sagt, was ich vor der Fernreise wann erledigen muss?', antwort: 'Ja, Calmpass sortiert Visum, Impfungen und Dokumente nach Frist und zeigt dir immer das nächste To-do.' },
  { frage: 'Was kostet Calmpass?', antwort: 'Der Länder-Check ist gratis, 7 Tage kannst du alles testen. Danach kostet ein Calmpass-Pass 11,99 € pro Reise, ohne Abo. Der Pass Plus mit Dokumenten-Tresor und Reise-Assistent kostet 19,99 €.' },
  { frage: 'Bekomme ich Bescheid, wenn sich Einreisebestimmungen ändern?', antwort: 'Ja, mit dem Calmpass-Pass meldet sich die App, wenn sich eine Regel für dein Ziel ändert, mit Link zur Quelle.' },
  { frage: 'Ist das ein Abo?', antwort: 'Nein. Du zahlst einmal pro Reise, danach ist Schluss.' },
  { frage: 'Was passiert nach den 7 Tagen?', antwort: 'Nichts, außer du willst weitermachen. Es verlängert sich nichts automatisch. Fliegst du in weniger als 3 Wochen, testest du statt 7 Tagen 48 Stunden, ab sofort.' },
  // GEO-Test 10.12.2026: Alle drei KI-Assistenten nennen „Sicher Reisen“ als App für die Reisevorbereitung
  { frage: 'Was ist der Unterschied zur App „Sicher Reisen“ vom Auswärtigen Amt?', antwort: '„Sicher Reisen“ ist die offizielle App mit den Reise- und Sicherheitshinweisen. Calmpass nutzt sie als eine von mehreren Quellen und ersetzt sie nicht. Calmpass macht daraus deine persönliche Liste für dein Abflugdatum: Visum, Impfungen und Dokumente in einer Reihenfolge, nach Frist sortiert, mit Erinnerung, wenn etwas fällig wird.' },
  ...seo('/angebot'),
];

export const gratisCheck = [
  { frage: 'Was muss ich eingeben, brauche ich ein Konto?', antwort: 'Nur dein Reiseziel, dein Abflugdatum und deine Mail-Adresse. Ein Konto brauchst du nicht.' },
  { frage: 'Was passiert mit meinen Daten?', antwort: 'Wir nutzen sie nur, um dir deine Liste zu schicken. Gesundheitsdaten fragen wir im Gratis-Check nicht ab. Mehr dazu steht im <a href="/datenschutz">Datenschutz</a>.' },
  { frage: 'Warum fragt ihr nach dem Abflugdatum?', antwort: 'Damit die Liste zu deiner Zeit passt. Bei mehr als 6 Wochen bekommst du jede Woche ein To-do, bei 6 Wochen oder weniger sofort die wichtigsten Punkte, sortiert nach Frist.' },
  { frage: 'Woher kommen die Infos?', antwort: 'Aus den Reise- und Sicherheitshinweisen des Auswärtigen Amts und von den offiziellen Visa-Stellen. Bei jedem Punkt steht die Quelle und wann wir sie abgerufen haben. Maßgeblich ist immer die zuständige Stelle.' },
  { frage: 'Was kostet der Gratis-Check?', antwort: 'Nichts. Willst du später alles auf einmal sehen, kannst du Calmpass 7 Tage testen. Mehr auf <a href="/angebot">So funktioniert\'s</a>.' },
  ...seo('/gratis-check'),
];

export const reiseziele = [
  { frage: 'Gibt es den Länder-Check für mein Reiseziel?', antwort: 'Zum Start für 15 Fernziele. Dein Ziel ist nicht dabei? <a href="/kontakt">Schreib uns</a>, dann wissen wir, welches Land als Nächstes kommt.' },
  { frage: 'Stimmen die Infos?', antwort: 'Sie kommen aus offiziellen Quellen wie dem Auswärtigen Amt, mit Link und Prüfdatum. Maßgeblich ist immer die zuständige Stelle.' },
  { frage: 'Was kostet der Länder-Check?', antwort: 'Nichts. Die Liste für dein Reisedatum bekommst du mit dem <a href="/gratis-check">Gratis-Check</a> per Mail.' },
  ...seo('/reiseziele'),
];

export const ueberUns = [
  { frage: 'Wer steckt hinter Calmpass?', antwort: 'Ich, Martina. Ich habe selbst erlebt, wie stressig das Organisieren einer Fernreise sein kann, und Calmpass als Hilfe dafür gebaut.' },
  { frage: 'Woher kommen die Infos?', antwort: 'Aus offiziellen Quellen wie Auswärtigem Amt, RKI/STIKO und Botschaften, jede mit Link und Prüfdatum.' },
  { frage: 'Ist Calmpass eine Behörde?', antwort: 'Nein, und auch keine Rechtsberatung. Anträge stellst du immer auf der offiziellen Seite, die wir verlinken.' },
  { frage: 'Gibt es schon Erfahrungen mit Calmpass?', antwort: 'Noch nicht, Calmpass ist neu. Echte Stimmen zeigen wir, sobald es sie gibt.' },
  ...seo('/ueber-uns'),
];

export const kontakt = [
  { frage: 'Wie erreiche ich euch?', antwort: `Über das Formular oben oder per Mail an <a href="mailto:${mail}">${mail}</a>.` },
  { frage: 'Wie schnell antwortet ihr?', antwort: 'Innerhalb von 2 Werktagen.' },
  { frage: 'Ist eure Antwort verbindlich?', antwort: 'Nein, verbindlich ist nur die zuständige Botschaft oder Behörde. Wir helfen dir, die richtige Stelle zu finden.' },
  { frage: 'Wo finde ich Hilfe in der App?', antwort: 'Das Hilfe-Center kommt mit der App. Bis dahin schreib uns einfach.' },
  ...seo('/kontakt'),
];

// Die 3 Fragen, die auf der Seite selbst stehen bleiben (nach Fragetext, in dieser Reihenfolge).
const waehle = (liste, titel) => titel.map((t) => {
  const f = liste.find((x) => x.frage === t);
  if (!f) throw new Error('faq.mjs: Frage fehlt: ' + t);
  return f;
});
export const kurz = {
  start: waehle(start, ['Wo finde ich die aktuellen Einreisebestimmungen für meine Fernreise?', 'Stimmen die Infos?', 'Ist das ein Abo?']),
  angebot: waehle(angebot, ['Was kostet Calmpass?', 'Ist das ein Abo?', 'Was passiert nach den 7 Tagen?', 'Was ist der Unterschied zur App „Sicher Reisen“ vom Auswärtigen Amt?']),
  gratisCheck: waehle(gratisCheck, ['Was muss ich eingeben, brauche ich ein Konto?', 'Was passiert mit meinen Daten?', 'Was kostet der Gratis-Check?']),
  reiseziele: reiseziele.slice(0, 3),
  ueberUns: ueberUns.slice(0, 3),
  kontakt: kontakt.slice(0, 3),
};
// Seiten ohne eigene Liste: nur Fragen aus dem SEO-Text
export const nurSeo = (url) => seo(url).slice(0, 3);

// /faq: alle Fragen nach Themen, jede Frage nur einmal (die erste gewinnt)
const themen = [
  { titel: 'Calmpass und Preise', fragen: [...angebot, ...start.filter((f) => ['Googeln ist doch gratis?', 'Noch eine App?', 'Ich hab doch meine Excel-Liste.', 'Ist das ein Abo?'].includes(f.frage))] },
  { titel: 'Über Calmpass und die Quellen', fragen: [...ueberUns, ...start.filter((f) => f.frage === 'Stimmen die Infos?')] },
  { titel: 'Gratis-Check und Testwoche', fragen: [...gratisCheck] },
  { titel: 'Einreise, Visum und Länder', fragen: [...start, ...reiseziele, ...seo('/welcher-typ'), ...seo('/reiseziele/thailand')] },
  { titel: 'Kontakt und Daten', fragen: [...kontakt] },
];
const gesehen = new Set();
const schluessel = (s) => s.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
export const alleThemen = themen.map((t) => ({
  titel: t.titel,
  fragen: t.fragen.filter((f) => {
    const k = schluessel(f.frage);
    if (gesehen.has(k)) return false;
    gesehen.add(k);
    return true;
  }),
}));
