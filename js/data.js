const SCALE = [
  { value: 1, label: 'Entspricht nicht meinen Erwartungen' },
  { value: 2, label: 'Entspricht meinen Erwartungen' },
  { value: 3, label: 'Übertrifft meine Erwartungen' }
];

const WAHLKREISE = [
  'Wahlkreis 1 (Silke Gebel)',
  'Wahlkreis 2 (Katja Zimmermann)',
  'Wahlkreis 3 (Jian Omar)',
  'Wahlkreis 4 (Taylan Kurt)',
  'Wahlkreis 5 (Alexandra Bendzko)',
  'Wahlkreis 6 (Tuba Bozkurt)',
  'Wahlkreis 7 (Tarek Massalme)'
];

const RANKING_TOPICS = [
  { id: 'top-aktionen', title: 'Wahlkampfaktionen', desc: 'Haustürwahlkampf, Stände, Nachbarschaftsfeste u. a.' },
  { id: 'top-print', title: 'Wahlkampfformate – Print (Offline)', desc: 'Plakate, Flyer, Steckkarte, Kopf- und Themenplakate' },
  { id: 'top-digital', title: 'Wahlkampfformate – Digital (Online)', desc: 'Social Media, Werbung in Pressemedien, Späti-Werbung' },
  { id: 'top-merch', title: 'Merchandising', desc: 'Kampagnen-, generisches und Direktkandidat:innen-Material' },
  { id: 'top-orga', title: 'Wahlkampforganisation', desc: 'Aktionstool, Budget, Mobilisierung & Kommunikation' }
];

const SECTIONS = [
  {
    id: 'orga',
    title: 'Wahlkampforganisation',
    intro: 'Wie bewertest Du die folgenden Aspekte der Wahlkampforganisation auf einer Skala von 1–3?',
    questions: [
      { id: 'q-o-aktionstool', text: 'das Aktionstool des Kreisvorstands' },
      { id: 'q-o-7tage', text: '„7 Tage, 7 Wahlkreise“ – Tour des Kreisvorstands', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-sommerfest', text: 'Sommerfest am Strandbad Plötzensee (mit Landesspitzenkandidat Werner Graf und Bezirksspitzenkandidatin Stefanie Remlinger)', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-halbzeit', text: 'Sommerliches Get Together (Halbzeit-Treffen in der Kreisgeschäftsstelle)', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-haustueren', text: 'Tag der offenen Haustüren', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-newsletter', text: 'Wahlkampf-Newsletter', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-info-kanal', text: 'Signal Gruppe: KV Info-Kanal', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-chat-kanal', text: 'Signal Gruppe: KV Chat-Kanal', group: 'Mobilisierung & Kommunikation – Zentral' },
      { id: 'q-o-plakate-anzahl', text: 'Anzahl der Plakate (3.000)', group: 'Mobilisierung & Kommunikation – Plakatieren (zentral)' },
      { id: 'q-o-plakate-faeden', text: 'Fädeln (Freitag)', group: 'Mobilisierung & Kommunikation – Plakatieren (zentral)' },
      { id: 'q-o-plakate-aufhaengen', text: 'Aufhängen (Samstag)', group: 'Mobilisierung & Kommunikation – Plakatieren (zentral)' },
      { id: 'q-o-plakate-abhaengen', text: 'Abhängen (verschiedene Tage)', group: 'Mobilisierung & Kommunikation – Plakatieren (zentral)' },
      { id: 'q-o-d-name', text: 'Name', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-d-plakatieren', text: 'Plakatieren', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-d-wk-name', text: 'Wahlkreis + Name', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-d-zusatz', text: 'Anzahl zusätzlicher Plakate', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-d-faeden', text: 'Fädeln', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-d-aufhaengen', text: 'Aufhängen', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-d-abhaengen', text: 'Abhängen', group: 'Mobilisierung & Kommunikation – Dezentral (Signal-Kanal Direktkandidat:in)' },
      { id: 'q-o-budget-dk', text: 'die Budget-/Mittelvergabe von 6.071,33 € pro Direktkandidat:in', group: 'Budget-/Mittelvergabe' },
      { id: 'q-o-budget-remlinger', text: 'die Budgetverwendung der Kampagne Stefanie Remlinger', group: 'Budget-/Mittelvergabe' }
    ]
  },
  {
    id: 'aktionen',
    title: 'Wahlkampfaktionen',
    intro: 'Wie bewertest Du die folgenden Wahlkampfaktionen auf einer Skala von 1–3?',
    questions: [
      { id: 'q-haustuer-klassisch', text: 'den klassischen Haustürwahlkampf (Ziel: Flyer überreichen)' },
      { id: 'q-haustuer-wiss', text: 'den wissenschaftlich begleiteten Haustürwahlkampf (Ziel: tiefgreifende Haustürgespräche führen)' },
      { id: 'q-staende-flyer', text: 'Stände bzw. Flyer-Aktionen' },
      { id: 'q-flyer-spaziergaenge', text: 'Flyer-Spaziergänge' },
      { id: 'q-staende-schriner', text: 'Stände mit Stadtrat Christopher Schriner zum Thema Mobilität' },
      { id: 'q-fahrrad', text: 'Aktion „Danke, dass ihr Fahrrad fahrt“' },
      { id: 'q-cleanups', text: 'Clean-Ups' },
      { id: 'q-kneipentouren', text: 'Kneipentouren' },
      { id: 'q-nachbarschaftsfeste', text: 'Nachbarschaftsfeste' },
      { id: 'q-ort-1', text: 'Arkonaplatz', group: 'Orte der Nachbarschaftsfeste' },
      { id: 'q-martha-ndumbe', text: 'Martha-Ndumbe-Platz', group: 'Orte der Nachbarschaftsfeste' },
      { id: 'q-ottopark', text: 'Ottopark', group: 'Orte der Nachbarschaftsfeste' }
    ],
    otherActions: true
  },
  {
    id: 'formate',
    title: 'Wahlkampfformate',
    intro: 'Wie bewertest Du die folgenden Wahlkampfformate auf einer Skala von 1–3?',
    imagePlaceholder: true,
    questions: [
      { id: 'q-grossflaechen', text: 'die Großflächenplakate in U-Bahnstationen und auf Litfaßsäulen' , subsection: 'Print' },
      { id: 'q-flyer-remlinger', text: 'Flyer Bezirksbürgermeisterin Stefanie Remlinger' , subsection: 'Print' },
      { id: 'q-flyer-schriner', text: 'Flyer Mobilität Christopher Schriner' , subsection: 'Print' },
      { id: 'q-steckkarte', text: 'Steckkarte / Einleger Hitzeschutz' , subsection: 'Print' },
      { id: 'q-kp-gebel', text: 'Silke Gebel', group: 'Kopf-Plakate' , subsection: 'Print' },
      { id: 'q-kp-omar', text: 'Jian Omar', group: 'Kopf-Plakate' , subsection: 'Print' },
      { id: 'q-kp-kurt', text: 'Taylan Kurt', group: 'Kopf-Plakate' , subsection: 'Print' },
      { id: 'q-kp-bendzko', text: 'Alexandra Bendzko', group: 'Kopf-Plakate' , subsection: 'Print' },
      { id: 'q-kp-bozkurt', text: 'Tuba Bozkurt', group: 'Kopf-Plakate' , subsection: 'Print' },
      { id: 'q-kp-massalme', text: 'Tarek Massalme', group: 'Kopf-Plakate' , subsection: 'Print' },
      { id: 'q-tp-rem-mobilitaet', text: 'Mobilität, die funktioniert', group: 'Themenplakate der Kampagne Stefanie Remlinger' , subsection: 'Print' },
      { id: 'q-tp-rem-kieze', text: 'Kieze, die ein zu Hause sind', group: 'Themenplakate der Kampagne Stefanie Remlinger' , subsection: 'Print' },
      { id: 'q-tp-rem-chancen', text: 'Ein Bezirk, der Chancen schafft', group: 'Themenplakate der Kampagne Stefanie Remlinger' , subsection: 'Print' },
      { id: 'q-tp-dk-gebel', text: 'Silke Gebel', group: 'Themenplakate des/r Direktkandidat:in – Silke Gebel' , subsection: 'Print' },
      { id: 'q-tp-dk-omar', text: 'Jian Omar', group: 'Themenplakate des/r Direktkandidat:in – Jian Omar' , subsection: 'Print' },
      { id: 'q-tp-dk-kurt', text: 'Taylan Kurt', group: 'Themenplakate des/r Direktkandidat:in – Taylan Kurt' , subsection: 'Print' },
      { id: 'q-tp-dk-muell', text: 'Weniger Müll. Sauberer Kiez.', group: 'Themenplakate des/r Direktkandidat:in – Alexandra Bendzko' , subsection: 'Print' },
      { id: 'q-tp-dk-zuhause', text: 'Bezahlbares Zuhause', group: 'Themenplakate des/r Direktkandidat:in – Alexandra Bendzko' , subsection: 'Print' },
      { id: 'q-tp-dk-wege', text: 'Sichere Wege', group: 'Themenplakate des/r Direktkandidat:in – Alexandra Bendzko' , subsection: 'Print' },
      { id: 'q-tp-dk-wedding', text: 'Sauberer Wedding', group: 'Themenplakate des/r Direktkandidat:in – Alexandra Bendzko' , subsection: 'Print' },
      { id: 'q-tp-dk-demokratie', text: 'Demokratie leben', group: 'Themenplakate des/r Direktkandidat:in – Alexandra Bendzko' , subsection: 'Print' },
      { id: 'q-tp-dk-bildung', text: 'Bildung', group: 'Themenplakate des/r Direktkandidat:in – Alexandra Bendzko' , subsection: 'Print' },
      { id: 'q-tp-dk-bozkurt', text: 'Tuba Bozkurt', group: 'Themenplakate des/r Direktkandidat:in – Tuba Bozkurt' , subsection: 'Print' },
      { id: 'q-tp-dk-massalme', text: 'Tarek Massalme', group: 'Themenplakate des/r Direktkandidat:in – Tarek Massalme' , subsection: 'Print' },
      { id: 'q-social-media', text: 'Social Media', link: { label: 'Instagram ansehen', url: 'https://www.instagram.com/gruene.mitte/' } , subsection: 'Digital', image: false },
      { id: 'q-pressemedien', text: 'Werbung in Pressemedien' , subsection: 'Digital', image: false },
      { id: 'q-spaeti', text: 'Späti-Werbung' , subsection: 'Digital', image: false }
    ]
  },
  {
    id: 'merch',
    title: 'Merchandising',
    intro: 'Wie bewertest Du die folgenden Merchandising-Artikel auf einer Skala von 1–3?',
    questions: [
      { id: 'q-m-stifte', text: 'Stifte', group: 'Kampagne Bezirksbürgermeisterin Stefanie Remlinger' },
      { id: 'q-m-flugzeuge', text: 'Papierflugzeuge', group: 'Kampagne Bezirksbürgermeisterin Stefanie Remlinger' },
      { id: 'q-m-caps', text: 'Caps', group: 'Kampagne Bezirksbürgermeisterin Stefanie Remlinger' },
      { id: 'q-m-buttons', text: 'Button / Anstecker', group: 'Kampagne Bezirksbürgermeisterin Stefanie Remlinger' },
      { id: 'q-m-seifenblasen', text: 'Seifenblasen', group: 'Kampagne Bezirksbürgermeisterin Stefanie Remlinger' },
      { id: 'q-m-windraeder', text: 'Windräder', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-sattelschoner', text: 'Sattelschoner', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-flaschenoeffner', text: 'Flaschenöffner', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-gummitierchen', text: 'Gummitierchen', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-faecher', text: 'Fächer', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-kresse', text: 'Samentütchen (Kresse / Sonnenblumen)', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-direkt', text: 'Merchandising der Direktkandidat:innen', group: 'Direktkandidat:in', freetextLabel: 'Welches Material / welche Aktion meinst Du?' }
    ]
  },
];

const DEMO_COMMENTS = [
  {
    qid: 'q-haustuer-klassisch',
    name: 'Anna Beispiel',
    text: 'Der klassische Haustürwahlkampf war super organisiert, die Bezirke waren gut aufgeteilt. Gerne mehr davon!',
    replies: [
      { name: 'Tobias Muster', text: 'Stimme zu – am besten hat mir die Kurzschu­lung am Anfang gefallen.' }
    ]
  },
  {
    qid: 'q-grossflaechen',
    name: 'Jonas Demo',
    text: 'Die Großflächen in den U-Bahnstationen waren sehr präsent. Bei den Litfaßsäulen hätte ich mir mehr Standorte im Wedding gewünscht.',
    replies: []
  },
  {
    qid: 'q-m-kresse',
    name: 'Clara Test',
    text: 'Die Kressesamen waren auf den Festen ein voller Erfolg – viele Gespräche dadurch entstanden.',
    replies: []
  }
];
