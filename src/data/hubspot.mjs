// HubSpot-Anbindung (Kurs Woche 3, Tag 3 · 09.12.2026, BRIEF.md Abschnitt „Conversion“).
// Portal-ID und Formular-IDs sind keine Geheimnisse, sie stehen ohnehin im Code der Seite.
// Solange eine ID leer ist, schickt das Formular nichts und geht nur auf /danke (wie vorher).

export const hubspot = {
  portalId: '149955551', // HubSpot-Konto-ID (seit 09.12.2026)
  region: 'eu1', // Rechenzentrum EU
  formulare: {
    gratisCheck: 'a36a0556-cc61-4ecb-9d77-ef9712acafbe', // Formular „Gratis-Check“ (formId)
    kontakt: '1bf7b729-1d8a-4624-b093-26f4e68145a8', // Formular „Kontakt“ (formId)
  },
  termin: 'https://meetings-eu1.hubspot.com/martina-nicotra', // Terminbuchung „Calmpass Testwoche-Start“ (HubSpot Free erlaubt nur eine Seite, Adresse nicht änderbar)
};

// Interne Namen der Eigenschaften in HubSpot (Kontakt). Standard: firstname, email, message.
// Eigene: reiseziel, abflugdatum, reisetyp, anliegen (in HubSpot angelegt am 09.12.2026, Optionswerte = Text wie auf der Website).
