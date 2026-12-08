// Geprüfte Einreise-Angaben pro Startland für die Länderseiten /reiseziele/[land] (seit 08.12.2026).
// Quelle: Reise- und Sicherheitshinweise des Auswärtigen Amts (AA), Reiter „Einreise und Zoll“ und „Gesundheit“.
// Regeln (calmpass-mvp-und-recht): nur Pflichten, keine medizinischen Empfehlungen; nur offizielle Antragsseiten,
// nie Vermittler; Quelle und Abrufdatum bei jedem Punkt; maßgeblich ist immer die offizielle Stelle.
// Felder: quelle (AA-URL), aaStand (Datum auf der AA-Seite), abgerufen, punkte (für den Baustein Zeitachse).
// Fehlt ein Land hier, zeigt die Seite die allgemeine Zeitachse mit „Angaben in Prüfung“.

/** @typedef {{ zeit: string; titel: string; text: string; chip?: string; art?: 'ok' | 'warn' | 'info'; link?: { href: string; text: string } }} Punkt */
// Bausteine für wiederkehrende Punkte
const KEIN_PERSO = ' Der Personalausweis reicht nicht.';
/** @param {string} text @returns {Punkt} */
const pass = (text) => ({ zeit: 'Jetzt', titel: 'Reisepass prüfen', text: text + KEIN_PERSO, chip: 'Pflicht', art: 'warn' });
/** @param {string} text @returns {Punkt} */
const impf = (text) => ({ zeit: 'Etwa 6–8 Wochen vorher', titel: 'Reisemedizinische Beratung', text: text + ' Welche Impfungen du persönlich brauchst, klärst du in einer reisemedizinischen Beratung.', chip: 'Beratung', art: 'info' });
const keinePflicht = 'Bei direkter Einreise aus Deutschland sind keine Impfungen vorgeschrieben.';
const offiziell = (href, text = 'Zur offiziellen Antragsseite') => ({ href, text });

/** @type {Record<string, { quelle: string; aaStand: string | null; abgerufen: string; punkte: Punkt[] }>} */
export const angaben = {
  thailand: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/thailandsicherheit-201558', aaStand: '26.10.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss bei der Einreise noch mindestens sechs Monate gültig sein.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum bis 30 Tage', text: 'Für einen Urlaub brauchst du kein Visum. Seit dem 15. September 2026 darfst du ohne Visum aber nur noch höchstens 30 Tage bleiben. Ohne Rück- oder Weiterreiseticket brauchst du ein Visum.', chip: 'Visumfrei', art: 'ok' },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet oder warst dort mehr als 12 Stunden im Transit, brauchst du einen Nachweis über die Gelbfieberimpfung (ab neun Monaten).'),
      { zeit: 'Frühestens 3 Tage vorher', titel: 'Digitale Einreisekarte (TDAC)', text: 'Vor der Ankunft füllst du online die kostenlose Thailand Digital Arrival Card aus. Die Karte aus Papier gibt es nicht mehr.', chip: 'Pflicht', art: 'warn', link: offiziell('https://tdac.immigration.go.th/arrival-card/#/home', 'Zur offiziellen TDAC') },
      { zeit: 'Bei der Einreise', titel: 'Bargeld und Rückflug', text: 'Du musst mindestens 20.000 Baht (ca. 550 €) in bar zeigen können, als Familie 40.000 Baht, auch in Euro oder Dollar. Dazu dein Rück- oder Weiterreiseticket.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  japan: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032', aaStand: '07.07.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss für deine ganze Reise gültig sein.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum bis 90 Tage', text: 'Für einen Urlaub bis zu 90 Tagen brauchst du kein Visum.', chip: 'Visumfrei', art: 'ok' },
      impf('Für die Einreise nach Japan sind keine Impfungen vorgeschrieben.'),
      { zeit: 'Vor dem Check-in', titel: 'Visit Japan Web', text: 'Die Anmeldung bei Visit Japan Web ist keine Pflicht mehr. Sie kann die Einreise aber schneller machen.', chip: 'Freiwillig', art: 'info' },
      { zeit: 'Während der Reise', titel: 'Pass immer dabei', text: 'In Japan musst du deinen Reisepass immer bei dir haben. Ohne Ausweis kannst du festgenommen und mehrere Tage festgehalten werden.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  usa: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/usavereinigtestaatensicherheit-201382', aaStand: '24.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Du brauchst einen elektronischen Reisepass mit Chip, gültig bis einschließlich zum Tag der Ausreise. Mit vorläufigem Pass geht es nur mit Visum, ESTA ist damit nicht möglich.'),
      { zeit: 'Mindestens 72 Stunden vorher', titel: 'ESTA beantragen', text: 'Ein Visum brauchst du nicht, aber eine elektronische Reisegenehmigung (ESTA). Sie kostet eine Gebühr und gilt zwei Jahre für beliebig viele Reisen von je höchstens 90 Tagen. Die US-Behörden empfehlen, sie mindestens 72 Stunden vor der Reise zu beantragen.', chip: 'Pflicht', art: 'warn', link: offiziell('https://esta.cbp.dhs.gov/', 'Zum offiziellen ESTA-Antrag') },
      impf(keinePflicht),
      { zeit: 'Vor dem Abflug', titel: 'Erklärung zum Kongo', text: 'Seit dem 3. November 2026 bestätigen alle Reisenden schriftlich, dass sie in den letzten 21 Tagen nicht in der Demokratischen Republik Kongo waren, auch nicht beim Umsteigen. Ohne diese Erklärung nimmt dich die Airline nicht mit.', chip: 'Pflicht', art: 'warn', link: offiziell('https://www.cdc.gov/port-health/legal-authorities/attestation-order.html', 'Mehr bei der US-Gesundheitsbehörde CDC') },
      { zeit: 'Bei der Einreise', titel: 'Rückflug und Adresse', text: 'Du brauchst ein Rück- oder Weiterflugticket. Außerdem gibst du die Adresse an, wo du in den USA wohnst, bei einer Rundreise die erste. Ohne Adresse kann die Einreise verweigert werden.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  malediven: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/maledivensicherheit-220382', aaStand: '03.12.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Normalerweise muss dein Reisepass bei der Einreise noch sechs Monate gültig sein. Wegen einer vorübergehenden Regel reicht zurzeit ein Monat. Plan lieber mit sechs Monaten, die Regel kann sich wieder ändern.'),
      { zeit: 'Bei der Ankunft', titel: 'Visum bei Einreise', text: 'Du brauchst ein Visum. Ein Touristenvisum für bis zu 30 Tage bekommst du bei der Ankunft kostenlos.', chip: 'Bei Ankunft', art: 'ok' },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet oder warst dort mehr als 12 Stunden im Transit, brauchst du einen Nachweis über die Gelbfieberimpfung (ab neun Monaten).'),
      { zeit: 'Innerhalb von 96 Stunden vorher', titel: 'Elektronische Einreiseerklärung', text: 'Vor der Ankunft füllst du online die Einreiseerklärung der maledivischen Grenzbehörde aus und schickst sie ab.', chip: 'Pflicht', art: 'warn', link: offiziell('https://imuga.immigration.gov.mv/traveller', 'Zur offiziellen Einreiseerklärung') },
      { zeit: 'Beim Packen', titel: 'Kein Alkohol, keine E-Zigaretten', text: 'Alkohol darfst du nicht einführen, auch nicht die sonst üblichen zollfreien Mengen. E-Zigaretten sind verboten, auch für Urlauber:innen.', chip: 'Verboten', art: 'warn' },
    ],
  },
  mexiko: {
    quelle: 'https://www.auswaertiges-amt.de/de/service/laender/mexiko-node/mexikosicherheit-213648', aaStand: '23.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss bei der Einreise gültig und in gutem Zustand sein. Für die automatischen Kontrollen (E-Gates) muss er noch mindestens sechs Monate gültig sein.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum', text: 'Für einen Urlaub brauchst du kein Visum. Wie lange du bleiben darfst (1 bis 180 Tage), legt die Grenzkontrolle bei der Einreise fest, nach deinen Angaben.', chip: 'Visumfrei', art: 'ok' },
      impf(keinePflicht),
      { zeit: 'Vor oder während der Reise', titel: 'Tourismussteuer Quintana Roo', text: 'Reist du nach Quintana Roo, zum Beispiel nach Cancún oder Tulum, zahlst du zurzeit 293 Pesos pro Person. Den Beleg lädst du herunter und zeigst ihn bei der Ausreise am Flughafen.', chip: 'Pflicht', art: 'warn', link: offiziell('https://www.visitax.gob.mx/sitio/', 'Zum offiziellen Visitax-Portal') },
      { zeit: 'Bei der Einreise', titel: 'Unterlagen griffbereit', text: 'Die Grenzbehörde empfiehlt, Reisepass, Hotelbestätigung und Rückflugticket von selbst vorzuzeigen.', chip: 'Tipp', art: 'info' },
    ],
  },
  kenia: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/keniasicherheit-208058', aaStand: '19.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss bei der Einreise noch mindestens sechs Monate über dein Reiseende hinaus gültig sein.'),
      { zeit: 'Frühestens 3 Monate, spätestens 72 Stunden vorher', titel: 'eTA beantragen', text: 'Ein Visum brauchst du nicht, aber eine elektronische Einreisegenehmigung (eTA). Beim Antrag schließt du eine kostenpflichtige kenianische Reisekrankenversicherung ab, andere Versicherungen zählen dafür nicht.', chip: 'Pflicht', art: 'warn', link: offiziell('https://www.etakenya.go.ke/en', 'Zur offiziellen eTA-Seite') },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet, brauchst du einen Nachweis über die Gelbfieberimpfung (ab 12 Monaten).'),
      { zeit: 'Bei der Einreise', titel: 'Rück- oder Weiterreiseticket', text: 'Du musst ein Rück- oder Weiterreiseticket vorzeigen können. Am besten griffbereit im Tresor.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  'dominikanische-republik': {
    quelle: 'https://www.auswaertiges-amt.de/de/service/laender/dominikanischerepublik-node/dominikanischerepubliksicherheit-206146', aaStand: '20.08.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss mindestens für die ganze Dauer deines Aufenthalts gültig sein.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum bis 30 Tage', text: 'Für einen Urlaub bis zu 30 Tagen brauchst du kein Visum. Bleibst du länger ohne Verlängerung, zahlst du bei der Ausreise am Flughafen eine Geldbuße.', chip: 'Visumfrei', art: 'ok' },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet, brauchst du einen Nachweis über die Gelbfieberimpfung.'),
      { zeit: 'Vor dem Abflug', titel: 'E-Ticket ausfüllen', text: 'Für Ein- und Ausreise füllst du online das E-Ticket aus. Den QR-Code wollen viele schon beim Check-in am Flughafen sehen.', chip: 'Pflicht', art: 'warn', link: offiziell('https://eticket.migracion.gob.do/', 'Zum offiziellen E-Ticket') },
      { zeit: 'Bei der Einreise', titel: 'Rückflugticket', text: 'Du musst ein gültiges Rückflugticket vorzeigen können.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  'sri-lanka': {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/srilankasicherheit-212254', aaStand: '24.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss bei der Einreise noch mindestens sechs Monate gültig sein.'),
      { zeit: 'Vor der Reise', titel: 'Visum online (ETA)', text: 'Du brauchst ein Visum, das du vor der Reise online über das ETA-Portal beantragst. Es ist gebührenfrei und gilt 30 Tage. Prüf alle Angaben genau: Schon ein Zahlendreher in der Passnummer bedeutet ein neues Visum.', chip: 'Pflicht', art: 'warn', link: offiziell('https://www.eta.gov.lk/', 'Zum offiziellen ETA-Portal') },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet oder warst dort mehr als 12 Stunden im Transit, brauchst du einen Nachweis über die Gelbfieberimpfung (ab neun Monaten).'),
      { zeit: 'Gut zu wissen', titel: 'Nur die offizielle Seite', text: 'Es gibt viele Seiten, die das Visum gegen Aufpreis vermitteln. Über das offizielle ETA-Portal zahlst du keine Vermittlungsgebühr.', chip: 'Tipp', art: 'info' },
    ],
  },
  vietnam: {
    quelle: 'https://www.auswaertiges-amt.de/de/service/laender/vietnam-node/vietnamsicherheit-217274', aaStand: '19.08.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss ab dem Tag der Einreise noch mindestens sechs Monate gültig sein.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum bis 45 Tage', text: 'Für bis zu 45 Tage brauchst du kein Visum. Achtung: Der Tag der Ein- und der Ausreise zählen schon als volle Tage.', chip: 'Visumfrei', art: 'ok' },
      impf(keinePflicht),
      { zeit: 'Vor dem Abflug', titel: 'Online-Formular vor der Ankunft', text: 'Vietnam testet an fast allen internationalen Flughäfen ein Formular, das du vor der Einreise online ausfüllst (Pre-Arrival-System). Laut Auswärtigem Amt ist es ein Testbetrieb und soll die Kontrolle beschleunigen.', chip: 'Freiwillig', art: 'info', link: offiziell('https://prearrival.immigration.gov.vn/', 'Zum offiziellen Formular') },
      { zeit: 'Bei der Einreise', titel: 'Rückflug und Einreisestempel', text: 'Zeig einen Ausdruck deines Rück- oder Weiterflugs, der innerhalb der 45 Tage liegt. Prüf direkt, ob du einen Einreisestempel mit Datum bekommen hast, sonst droht bei der Ausreise ein Bußgeld.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  indonesien: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/indonesiensicherheit-212396', aaStand: '04.12.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss bei Ein- und Ausreise noch mindestens sechs Monate gültig sein. Vorläufige Pässe gelten nicht, Kinderreisepässe nur, wenn sie nie verlängert oder mit neuem Bild versehen wurden.'),
      { zeit: 'Vor der Reise oder bei Ankunft', titel: 'Visum bei Einreise (e-VoA)', text: 'Du brauchst ein Visum bei Einreise für bis zu 30 Tage, die Gebühr beträgt 500.000 IDR. Du kannst es vorab online als e-VoA beantragen und bezahlen. Dafür brauchst du ein Rück- oder Weiterflugticket in ein anderes Land.', chip: 'Pflicht', art: 'warn', link: offiziell('https://evisa.imigrasi.go.id/', 'Zum offiziellen e-Visum-Portal') },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet, brauchst du einen Nachweis über die Gelbfieberimpfung (ab neun Monaten).'),
      { zeit: 'Vor der Reise', titel: 'Tourismusgebühr für Bali', text: 'Für Bali zahlst du 150.000 IDR pro Person (ca. 10 €). Zahlst du vorab online über das offizielle Portal „Love Bali“, wartest du am Flughafen weniger.', chip: 'Pflicht', art: 'warn', link: offiziell('https://lovebali.baliprov.go.id/home', 'Zum Portal Love Bali') },
      { zeit: 'Ab 72 Stunden vorher', titel: 'Digitale Einreisekarte', text: 'An den internationalen Flughäfen brauchst du eine digitale Einreisekarte mit Zollerklärung. Du füllst sie online über „All Indonesia“ aus, Papierformulare gibt es nicht mehr.', chip: 'Pflicht', art: 'warn', link: offiziell('https://allindonesia.imigrasi.go.id/', 'Zur offiziellen Einreisekarte') },
    ],
  },
  tansania: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/tansaniasicherheit-208662', aaStand: '26.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss noch mindestens sechs Monate über deine Reise hinaus gültig sein.'),
      { zeit: 'Mindestens 10 Arbeitstage vorher', titel: 'E-Visum beantragen', text: 'Du brauchst ein Visum. Das Auswärtige Amt empfiehlt, es vorab online als E-Visum zu beantragen und zu bezahlen, die Bearbeitung dauert mindestens zehn Arbeitstage. Ein Visum bei Ankunft (zurzeit 50 USD) gibt es auch, aber ohne Garantie und mit Wartezeit.', chip: 'Pflicht', art: 'warn', link: offiziell('https://visa.immigration.go.tz/', 'Zum offiziellen E-Visum-Portal') },
      impf(keinePflicht + ' Das gilt auch beim Umsteigen in einem Gelbfiebergebiet, wenn du den Flughafen nicht verlässt und unter 12 Stunden bleibst. Kommst du aus einem Gelbfiebergebiet, brauchst du einen Nachweis über die Gelbfieberimpfung (ab einem Jahr).'),
      { zeit: 'Vor der Einreise', titel: 'Einreiseversicherung abschließen', text: 'Du musst eine staatliche Einreiseversicherung abschließen, andere Reiseversicherungen zählen dafür nicht. Landest du direkt auf Sansibar, geht das über das Portal Visit Zanzibar und kostet zurzeit 44 USD pro Person. Schließ sie vorher ab, dann wartest du bei der Ankunft nicht.', chip: 'Pflicht', art: 'warn', link: offiziell('https://visitzanzibar.go.tz/', 'Zum Portal Visit Zanzibar') },
      { zeit: 'Beim Packen', titel: 'Keine Plastiktüten', text: 'Plastiktüten darfst du nicht einführen. Erlaubt sind nur kleine Zipp-Beutel für Kosmetik und Flüssigkeiten im Handgepäck.', chip: 'Gut zu wissen', art: 'info' },
    ],
  },
  suedafrika: {
    quelle: 'https://www.auswaertiges-amt.de/de/service/laender/suedafrika-node/suedafrikasicherheit-208400', aaStand: '13.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss noch mindestens 30 Tage nach der Ausreise gültig sein und mindestens zwei freie Seiten für Stempel haben. Kinderreisepässe gelten nur, wenn sie nie verlängert oder aktualisiert wurden.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum bis 90 Tage', text: 'Für einen Urlaub brauchst du kein Visum. Mit einem gültigen Rückflugticket bekommst du bei der Einreise eine Besuchserlaubnis für deine Reise, höchstens 90 Tage.', chip: 'Visumfrei', art: 'ok' },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet oder warst dort mehr als 12 Stunden im Transit (z. B. in Nairobi oder Addis Abeba), brauchst du einen Nachweis über die Gelbfieberimpfung.'),
      { zeit: 'Innerhalb von 24 Stunden vor Abflug', titel: 'Elektronische Zollerklärung', text: 'Seit Juli 2026 gibst du vor Ein- und Ausreise online eine Zollerklärung ab. Alternativ geht das an Terminals am Flughafen.', chip: 'Pflicht', art: 'warn', link: offiziell('https://www.sars.gov.za/travellerdeclaration/', 'Zur offiziellen Zollerklärung') },
      { zeit: 'Während der Reise', titel: 'Nicht zu lange bleiben', text: 'Bleibst du auch nur wenige Tage länger als erlaubt, folgt eine Einreisesperre von ein bis fünf Jahren. Behalte dein Ausreisedatum im Blick.', chip: 'Wichtig', art: 'warn' },
    ],
  },
  australien: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/australiensicherheit-213920', aaStand: '13.11.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss für deinen ganzen Aufenthalt gültig sein. Steigst du in Asien um, verlangen manche Länder sechs Monate Gültigkeit.'),
      { zeit: 'Vor der Reise', titel: 'eVisitor beantragen', text: 'Du brauchst vor der Reise ein Visum. Das eVisitor beantragst du kostenlos online. Es gilt zwölf Monate, du darfst in der Zeit beliebig oft jeweils bis zu drei Monate bleiben.', chip: 'Pflicht', art: 'warn', link: offiziell('https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651', 'Zum offiziellen eVisitor-Antrag') },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet oder warst dort mehr als 12 Stunden im Transit, brauchst du einen Nachweis über die Gelbfieberimpfung (ab einem Jahr).'),
      { zeit: 'Beim Umsteigen', titel: 'Transit über acht Stunden', text: 'Dauert dein Umstieg an einem australischen Flughafen länger als acht Stunden, brauchst du ein Transitvisum, auch wenn du den Transitbereich nicht verlässt.', chip: 'Gut zu wissen', art: 'info' },
      { zeit: 'Bei der Ankunft', titel: 'Einreisekarte und Lebensmittel', text: 'Auf der Einreisekarte (Incoming Passenger Card) gibst du alle Lebensmittel, Pflanzen und Tierprodukte an. Wer nichts angibt, riskiert hohe Strafen.', chip: 'Pflicht', art: 'warn' },
    ],
  },
  indien: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/indiensicherheit-205998', aaStand: '14.10.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Du brauchst einen Reisepass. Mit einem vorläufigen Reisepass bekommst du kein E-Visum.'),
      { zeit: 'Spätestens 4 Tage vorher', titel: 'E-Visum beantragen', text: 'Du brauchst vor der Reise ein Visum, ein Visum bei Ankunft gibt es nicht. Am einfachsten ist das E-Visum. Den Ausdruck der Genehmigung nimmst du mit.', chip: 'Pflicht', art: 'warn', link: offiziell('https://indianvisaonline.gov.in/evisa/tvoa.html', 'Zum offiziellen E-Visum-Antrag') },
      impf(keinePflicht + ' Kommst du aus einem Gelbfiebergebiet, brauchst du einen Nachweis über die Gelbfieberimpfung (ab neun Monaten).'),
      { zeit: 'Ab 72 Stunden vorher', titel: 'E-Arrival Card', text: 'Vor der Einreise füllst du online das digitale Einreiseformular aus. Es ersetzt die Karte aus Papier.', chip: 'Pflicht', art: 'warn', link: offiziell('https://indianvisaonline.gov.in/earrival/', 'Zur offiziellen E-Arrival Card') },
      { zeit: 'Ab 24 Stunden vorher', titel: 'Gesundheitserklärung', text: 'Zusätzlich füllst du online eine Gesundheitserklärung aus, am besten gleich beim Web-Check-in.', chip: 'Pflicht', art: 'warn', link: offiziell('https://airsuvidha.civilaviation.gov.in/', 'Zur offiziellen Gesundheitserklärung') },
      { zeit: 'Bei der Einreise', titel: 'Einreisestempel prüfen', text: 'Pässe werden nicht immer gestempelt. Achte darauf, dass du einen Stempel bekommst, sonst gibt es bei der Ausreise große Probleme.', chip: 'Wichtig', art: 'warn' },
    ],
  },
  peru: {
    quelle: 'https://www.auswaertiges-amt.de/de/reiseundsicherheit/perusicherheit-211938', aaStand: '02.12.2026', abgerufen: '08.12.2026',
    punkte: [
      pass('Dein Reisepass muss bei der Einreise noch mindestens sechs Monate gültig sein, sonst wirst du an der Grenze zurückgewiesen, auch bei einer kurzen Reise.'),
      { zeit: 'Beim Buchen', titel: 'Kein Visum bis 90 Tage', text: 'Für einen Urlaub bis zu 90 Tagen pro Halbjahr brauchst du kein Visum. Die 90 Tage gibt es aber nicht automatisch: Wie lange du bleiben darfst, richtet sich nach deinen Angaben bei der Einreise. Für jeden Tag zu viel zahlst du bei der Ausreise eine Strafe.', chip: 'Visumfrei', art: 'ok' },
      impf(keinePflicht + ' Reist du von Peru in ein anderes Land weiter, kann dort ein Nachweis über die Gelbfieberimpfung verlangt werden.'),
      { zeit: 'Bei der Einreise', titel: 'Rück- oder Weiterflug', text: 'Manchmal wird bei der Einreise ein Rück- oder Weiterflugticket verlangt, auch wenn das offiziell keine Pflicht ist. Halte es griffbereit.', chip: 'Tipp', art: 'info' },
    ],
  },
};
