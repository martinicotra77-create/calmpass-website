// Schickt Calmpass-Formulare an HubSpot (Forms API v3, ohne Login) und leitet danach auf das action-Ziel weiter.
// Formular: data-hubspot="gratisCheck" | "kontakt". Felder: data-hs="<interner Name der Eigenschaft>".
// Die Felder haben bewusst kein name: Ohne JavaScript landet so nichts in der Adresszeile.
import { hubspot } from '../data/hubspot.mjs';

type Formular = keyof typeof hubspot.formulare;

// Abflugdatum als Mitternacht UTC in Millisekunden (so erwartet HubSpot Datumswerte).
const alsDatum = (wert: string) => String(Date.parse(`${wert}T00:00:00Z`));

// Mehr als 6 Wochen bis zum Abflug = Frühplaner, sonst Last-Minute (BRIEF.md, Punkt 11).
const reisetyp = (wert: string) => {
  const tage = (Date.parse(`${wert}T00:00:00Z`) - Date.now()) / 86_400_000;
  return tage > 42 ? 'Frühplaner' : 'Last-Minute';
};

document.querySelectorAll<HTMLFormElement>('form[data-hubspot]').forEach((form) => {
  const formId = hubspot.formulare[form.dataset.hubspot as Formular];
  const fehler = form.querySelector<HTMLElement>('[data-hs-fehler]');

  form.addEventListener('submit', async (e) => {
    if (!hubspot.portalId || !formId) return; // noch nicht verbunden: wie vorher direkt auf /danke
    e.preventDefault();
    const knopf = form.querySelector<HTMLButtonElement>('[type="submit"]');
    if (knopf) knopf.disabled = true;
    if (fehler) fehler.hidden = true;

    const felder: { objectTypeId: string; name: string; value: string }[] = [];
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-hs]').forEach((f) => {
      if (!f.value) return;
      const name = f.dataset.hs!;
      felder.push({ objectTypeId: '0-1', name, value: name === 'abflugdatum' ? alsDatum(f.value) : f.value });
      if (name === 'abflugdatum') felder.push({ objectTypeId: '0-1', name: 'reisetyp', value: reisetyp(f.value) });
    });

    const host = hubspot.region === 'eu1' ? 'api-eu1.hsforms.com' : 'api.hsforms.com';
    try {
      const antwort = await fetch(`https://${host}/submissions/v3/integration/submit/${hubspot.portalId}/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: felder, context: { pageUri: location.href, pageName: document.title } }),
      });
      if (!antwort.ok) throw new Error(`HubSpot ${antwort.status}: ${await antwort.text()}`);
      // wie ein normales Absenden: Felder mit name (z. B. quelle=kontakt) kommen in die Adresse
      const ziel = new URL(form.action);
      new FormData(form).forEach((wert, name) => ziel.searchParams.set(name, String(wert)));
      location.href = ziel.href;
    } catch (err) {
      console.error(err);
      if (fehler) fehler.hidden = false;
      if (knopf) knopf.disabled = false;
    }
  });
});
