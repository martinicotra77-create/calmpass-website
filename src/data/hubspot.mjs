// HubSpot-Anbindung (Kurs Woche 3, Tag 3 · 09.12.2026, BRIEF.md Abschnitt „Conversion“).
// Portal-ID und Formular-IDs sind keine Geheimnisse, sie stehen ohnehin im Code der Seite.
// Solange eine ID leer ist, schickt das Formular nichts und geht nur auf /danke (wie vorher).

export const hubspot = {
  portalId: '', // HubSpot-Konto-ID (aus dem Embed-Code: portalId)
  region: 'eu1', // Rechenzentrum EU
  formulare: {
    gratisCheck: '', // Formular „Gratis-Check“ (formId)
    kontakt: '', // Formular „Kontakt“ (formId)
  },
  termin: '', // Link der Terminbuchung „Calmpass Testwoche-Start“ (kommt in Schritt 4)
};

// Interne Namen der Eigenschaften in HubSpot (Kontakt). Standard: firstname, email, message.
// Eigene: reiseziel, abflugdatum, reisetyp, anliegen (in HubSpot so anlegen bzw. prüfen).
