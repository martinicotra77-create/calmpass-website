// Consent-Banner (Leitfaden Launch, Schritt 3 · 11.12.2026) mit CookieConsent v3 von orestbida.
// Kategorien: Notwendig (immer an), Statistik (GA4), Marketing (HubSpot-Terminkalender, später Werbe-Pixel).
// Google Consent Mode v2, Basis-Modus: Standard „denied“ steht im <head> (Site.astro). gtag.js lädt ERST,
// wenn Statistik erlaubt ist. Vorher geht kein Request an Google raus. Marketing-Signale bleiben denied.
// Formular (HubSpot-API ohne Tracking) funktioniert immer. Terminkalender: ohne Marketing-Zustimmung
// zeigt TerminKalender.astro einen Button, der die Buchungsseite im neuen Tab öffnet.
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import '../styles/einwilligung.css';
import * as CookieConsent from 'vanilla-cookieconsent';

type Fenster = Window & { dataLayer: unknown[]; gtag: (...a: unknown[]) => void; calmpassGa4?: string };
const w = window as unknown as Fenster;
const id = w.calmpassGa4 || '';
let gaGeladen = false;

function statistik(an: boolean) {
  if (!id) return;
  if (an) {
    w.gtag('consent', 'update', { analytics_storage: 'granted' });
    if (!gaGeladen) {
      gaGeladen = true;
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.appendChild(s);
      w.gtag('js', new Date());
      w.gtag('config', id);
    }
  } else if (gaGeladen) {
    // Zustimmung zurückgenommen: ab sofort nichts mehr speichern, beim nächsten Laden kommt gtag.js nicht mehr
    w.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
}

// Ereignis an GA4, nur mit Statistik-Zustimmung (sonst passiert nichts)
export function ereignis(name: string, daten: Record<string, unknown> = {}) {
  if (id && CookieConsent.acceptedCategory('analytics')) w.gtag('event', name, daten);
}

function anwenden() {
  statistik(CookieConsent.acceptedCategory('analytics'));
  document.dispatchEvent(new CustomEvent('calmpass:einwilligung', {
    detail: { marketing: CookieConsent.acceptedCategory('marketing') },
  }));
}

// Link zur Datenschutzerklärung aus dem Footer übernehmen (dort steht der Pfad schon mit GitHub-Pages-Präfix)
const datenschutz = document.querySelector<HTMLAnchorElement>('a[href$="/datenschutz"]')?.getAttribute('href') || '/datenschutz';

CookieConsent.run({
  cookie: { name: 'calmpass_einwilligung', expiresAfterDays: 182 },
  guiOptions: {
    consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true, flipButtons: false },
    preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
  },
  categories: {
    necessary: { enabled: true, readOnly: true },
    analytics: { enabled: false },
    marketing: { enabled: false },
  },
  onConsent: anwenden,
  onChange: anwenden,
  language: {
    default: 'de',
    translations: {
      de: {
        consentModal: {
          title: 'Darf Calmpass mitzählen?',
          description: `Wir möchten verstehen, welche Seiten helfen, und mit deiner Zustimmung Google Analytics nutzen. Den Terminkalender von HubSpot zeigen wir direkt hier nur, wenn du Marketing erlaubst. Formular und Terminbuchung funktionieren auch, wenn du ablehnst. Mehr in der <a href="${datenschutz}">Datenschutzerklärung</a>.`,
          acceptAllBtn: 'Alle akzeptieren',
          acceptNecessaryBtn: 'Ablehnen',
          showPreferencesBtn: 'Einstellungen',
        },
        preferencesModal: {
          title: 'Cookie-Einstellungen',
          acceptAllBtn: 'Alle akzeptieren',
          acceptNecessaryBtn: 'Ablehnen',
          savePreferencesBtn: 'Auswahl speichern',
          closeIconLabel: 'Schließen',
          sections: [
            { description: 'Du entscheidest, was wir außer dem Nötigen laden. Deine Wahl kannst du jederzeit über „Cookie-Einstellungen“ im Footer ändern.' },
            { title: 'Notwendig', description: 'Speichert nur deine Auswahl in diesem Banner (Cookie „calmpass_einwilligung“, 6 Monate). Immer aktiv.', linkedCategory: 'necessary' },
            { title: 'Statistik', description: 'Google Analytics 4 zählt anonymisiert, welche Seiten besucht werden und ob Anfragen ankommen. Lädt erst nach deinem Ja.', linkedCategory: 'analytics' },
            { title: 'Marketing', description: 'Zeigt den Terminkalender von HubSpot direkt auf der Seite (HubSpot kann dabei Cookies setzen). Ohne Ja öffnest du die Buchung in einem neuen Tab. Werbe-Pixel nutzen wir derzeit nicht.', linkedCategory: 'marketing' },
            { title: 'Mehr erfahren', description: `Alle Details stehen in der <a href="${datenschutz}">Datenschutzerklärung</a>.` },
          ],
        },
      },
    },
  },
});

// Footer-Link „Cookie-Einstellungen“ öffnet die Einstellungen wieder
document.querySelectorAll('[data-cookie-einstellungen]').forEach((knopf) => {
  knopf.addEventListener('click', () => CookieConsent.showPreferences());
});

// Termin gebucht (HubSpot Meetings meldet das per postMessage aus dem eingebetteten Kalender)
window.addEventListener('message', (e) => {
  if (!/hubspot\.com$/.test(new URL(e.origin).hostname)) return;
  const d = e.data as { meetingBookSucceeded?: boolean } | undefined;
  if (d && d.meetingBookSucceeded) ereignis('book_appointment', { page_location: location.href });
});

// Danke-Seite: Formular erfolgreich abgeschickt
if (document.documentElement.dataset.leadSeite === '1') {
  const lead = () => ereignis('generate_lead', { form: document.documentElement.dataset.quelle || 'gratis-check' });
  if (CookieConsent.validConsent()) lead();
  else document.addEventListener('calmpass:einwilligung', lead, { once: true });
}
