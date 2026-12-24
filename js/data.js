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
  { id: 'top-aktionen', title: 'Neue Zielgruppen erreichen', desc: 'Die Auswahl der Zielgruppe(n) erfolgt im Workshop.' },
  { id: 'top-print', title: 'Formate im öffentlichen Raum', desc: 'Neue Aktionen als  Ergänzung zum  klassischen Wahlkampfstand.' },
  { id: 'top-digital', title: 'to be done', desc: 'to be done' }
];

const SECTIONS = [
  {
    id: 'orga',
    title: 'Wahlkampforganisation',
    intro: 'Wie bewertest Du die folgenden Aspekte der Wahlkampforganisation auf einer Skala von 1–3?',
    questions: [
      { id: 'q-o-aktionstool', text: 'Aktionstool des Kreisvorstands', subtextLink: 'https://aktionen.gruene-mitte.de/', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-7tage', text: '„7 Tage, 7 Wahlkreise“ – Wahlkampftour des Kreisvorstands', subtext: 'Verschiedene Aktionen und Formate mit allen Direktkandidierenden.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-sommerfest', text: 'Sommerfest am Strandbad Plötzensee', subtext: 'mit Landesspitzenkandidat Werner Graf und Bezirksspitzenkandidatin Stefanie Remlinger', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-halbzeit', text: 'Sommerliches Get Together', subtext: 'Halbzeit-Treffen in der Kreisgeschäftsstelle', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-haustueren', text: 'Tag der offenen Haustüren', subtext: 'Die Mehrheit der Direktkandidierenden bevorzugte es, Mitglieder direkt in ihre Haustüraktionen einzubinden. Am "Tag der offenen Haustüren" übernahm der Kreisvorstand die zentrale Organisation des Haustürwahlkampfes im ganzen Bezirk.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-plakatatieren', text: '(Ab-) Plakatieren', subtext: '3.500 - so viele Plakate wie noch nie. Der Kreisvorstand übernahm die zentrale Organisation: vorbereiten (Freitag), aufhängen (Samstag) und abhängen (an verschiedenen Tagen) der Plakate.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-newsletter', text: 'Wahlkampf-Newsletter', subtext: 'Wöchentliche Updates zu Aktionen und Veranstaltungen.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-info-kanal', text: 'Signal Gruppe: KV Info-Kanal', subtext: 'Regelmäßige Updates durch den Kreisvorstand.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-chat-kanal', text: 'Signal Gruppe: KV Chat-Kanal', subtext: 'Täglicher Austausch unter aktiven Wahlkämpfer:innen.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-koordination-bvv', text: 'Koordination der künftigen Verordneten der Bezirksverordnetenversammlung', subtext: 'Auftaktveranstaltung, gemeinsamer Kommunikationskanal, etc.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-koordination-ag', text: 'Koordination der Sprecher:innen der Arbeitsgemeinschaften und Stadtteilgruppen', subtext: 'Auftaktveranstaltung, gemeinsamer Kommunikationskanal, etc.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-d-signal', text: 'Signal Gruppe', subtext: '???', perWahlkreis: true, group: 'Mobilisierung & Kommunikation – Dezentral durch Direktkandidierende' },
      { id: 'q-o-d-plakatieren', text: '(Ab-) Plakatieren dezentral', subtext: 'Einzelne Kandidierende ergänzten ihre Plakate im Landesdesign mit Plakatmotiven in abweichenden Designs. Andere bestellten Plakate nach. Das Auf- und Abhängen dieser Plakate wurde dezentral durch die Kandidierenden organisiert.', perWahlkreis: true, group: 'Mobilisierung & Kommunikation – Dezentral durch Direktkandidierende' }
    ],
    wahlkreisSelectorGroup: 'Mobilisierung & Kommunikation – Dezentral durch Direktkandidierende',
    otherActions: true
  },
  {
    id: 'aktionen',
    title: 'Wahlkampfaktionen',
    intro: 'Wie bewertest Du die folgenden Wahlkampfaktionen auf einer Skala von 1–3?',
    questions: [
      { id: 'q-nachbarschaftsfeste', text: 'Nachbarschaftsfeste', subtext: 'Zentrales Thema der Bezirkskampagne war "Nachbarschaft". Auf Wunsch der Bezirksbürgermeisterin organisierte der Kreisvorstand an den Wahlkreisgrenzen Arkonaplatz, Martha-Ndumbe-Platz und Ottopark drei Nachbarschaftsfeste.' },
      { id: 'q-haustuer-klassisch', text: 'Haustürwahlkampf - klassisch', subtext: 'Ziel: kurze Gespräche; Übergabe Flyer' },
      { id: 'q-haustuer-wiss', text: 'Haustürwahlkampf - wissenschaftlich begleitet (Wahlkreis 7)', subtext: 'Ziel: tiefgreifende Gespräche; Feedback; Übergabe Flyer' },
      { id: 'q-staende-flyer', text: 'Stände' , subtext: 'bspw. mit Beach-Flag, Lastenrad, etc.' },
      { id: 'q-flyer-spaziergaenge', text: 'Flyer-Spaziergänge', subtext: 'Verteilen von Flyern bei Spaziergängen durch Parks und Kieze.' },
      { id: 'q-staende-schriner', text: 'Info-Stände mit Stadtrat Christopher Schriner', subtext: 'Gezielter Austausch mit Anwohnenden und Initiativen zu Verkehrsberuhigungsmaßnahmen.' },
      { id: 'q-fahrrad', text: 'Aktion „Danke, dass ihr Fahrrad fahrt“', subtext: 'Organisiert von der AG Mobilität.' },
      { id: 'q-cleanups', text: 'Clean-Ups' },
      { id: 'q-bier', text: 'Bier mit Banaszak', subtext: 'Abendveranstaltung im Tipperary Irish Pub.' },
      { id: 'q-sternfahrt', text: 'Croissants. Gespräche. Sternfahrt', subtext: 'Frühstück mit Anwohnenden. Christopher und Tarek als Inputgeber. Anschließend Teilnahme an der Sternfahrt.' },
      { id: 'q-kneipentouren', text: 'Kneipentouren' },
      { id: 'q-besuche', text: 'Vor-Ort-Termine', subtext: 'Der Kreisvorstand organisierte Besuche bei der Bundeswehr und am Nordhafen (Living & Office).' }
    ],
    otherActions: true
  },
  {
    id: 'formate',
    title: 'Wahlkampfformate',
    intro: 'Wie bewertest Du die folgenden Wahlkampfformate auf einer Skala von 1–3?',
    imagePlaceholder: true,
    subsectionIntros: {
      'Bezirkskampagne': 'Auf Wunsch unserer Bezirksbürgermeisterin wurde die Bezirkskampagne individuell auf sie zugeschnitten. Die von ihr eingebrachten Schwerpunkte Nachbarschaft, Zusammenhalt und Chancengerechtigkeit bildeten die Grundlage für die Konzeption der Bezirkskampagne, die eng mit ihr abgestimmt wurde. Ergänzend wurde für Aktionen mit unserem Stadtrat Christopher Schriner ein passender Flyer im Kampagnenstil erstellt.'
    },
    questions: [
      { id: 'q-flyer-remlinger', text: 'Flyer' , subsection: 'Bezirkskampagne', images: ['assets/Flyer_Stefanie-1.png', 'assets/Flyer_Stefanie-2.png'] },
      { id: 'q-tp-rem', text: 'Kopf- und Themenplakate' , subsection: 'Bezirkskampagne', images: ['assets/Kopfplakat_Stefanie.png', 'assets/Themenplakat_Stefanie_Chancen.png', 'assets/Themenplakat_Stefanie_Verkehr.png', 'assets/Themenplakat_Stefanie_zuHause.png'] },
      { id: 'q-grossflaechen', text: 'Großflächenplakate', subtext: '(U-Bahnstationen und Litfaßsäulen)', subsection: 'Bezirkskampagne', images: ['assets/Großfläche_Stefanie.png', 'assets/Litfaßsäule_Stefanie.jpg'] },
      { id: 'q-pressemedien', text: 'Werbung in Zeitungen' , subsection: 'Bezirkskampagne', images: ['assets/Anzeige-TAZ_print_Stefanie.png', 'assets/Anzeige-TAZ_digital_Stefanie.jpg'] },
      { id: 'q-spaeti', text: 'Späti-Werbung' , subsection: 'Bezirkskampagne', image: false },
      { id: 'q-flyer-schriner', text: 'Flyer Mobilität Christopher' , subsection: 'Bezirkskampagne', images: ['assets/Flyer_Christopher-1.png', 'assets/Flyer_Christopher-2.png'] },
      { id: 'q-social-media', text: 'Social Media', subtext: 'Ab Juni gab es regelmäßige Colabs mit Stefanie und Christopher sowie allen Direktkandidierenden. Neue Formate wurde getestet. Schaue auf Instagram für Details.' , link: { label: 'Instagram ansehen', url: 'https://www.instagram.com/gruene.mitte/' } , subsection: 'Bezirkskampagne', image: false },
      { id: 'q-kp-gebel', text: 'Silke Gebel', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Kopfplakat_Silke.png' },
      { id: 'q-kp-zimmermann', text: 'Katja Zimmermann', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Kopfplakat_Katja.png' },
      { id: 'q-kp-omar', text: 'Jian Omar', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Kopfplakat_Jian.png' },
      { id: 'q-kp-kurt', text: 'Taylan Kurt', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Kopfplakat_Taylan.png' },
      { id: 'q-tp-dk-kurt-omar', text: 'Themenplakate Jian Omar & Taylan Kurt', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Themenplakat_Taylan-Jian_Miete.png', 'assets/Themenplakat_Taylan-Jian_Müll.png', 'assets/Themenplakat_Taylan-Jian_Tram.png', 'assets/Themenplakat_Taylan-Jian_Verkehr.png'] },
      { id: 'q-kp-bendzko', text: 'Alexandra Bendzko', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Alexandra.png', 'assets/Themenplakat_Alexandra_Demokratie.png', 'assets/Themenplakat_Alexandra_Miete.png', 'assets/Themenplakat_Alexandra_Müll.png', 'assets/Themenplakat_Alexandra_Schulwege.png'] },
      { id: 'q-kp-bozkurt', text: 'Tuba Bozkurt', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Kopfplakat_Tuba.png' },
      { id: 'q-kp-massalme', text: 'Tarek Massalme', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Tarek.png', 'assets/Themenplakat_Tarek_Bäume.png', 'assets/Themenplakat_Tarek_Müll.png', 'assets/Themenplakat_Tarek_Wohnen.png'] },
    ]
  },
  {
    id: 'merch',
    title: 'Merchandising',
    intro: 'Wie bewertest Du die folgenden Merchandising-Artikel auf einer Skala von 1–3?',
    questions: [
      { id: 'q-m-stifte', text: 'Stifte', group: 'Bezirkskampagne', image: 'assets/Merch_Stifte.png' },
      { id: 'q-m-caps', text: 'Caps', group: 'Bezirkskampagne', image: 'assets/Merch_Caps.jpg' },
      { id: 'q-m-buttons', text: 'Button / Anstecker', group: 'Bezirkskampagne', image: 'assets/Merch_Buttons.png' },
      { id: 'q-m-flugzeuge', text: 'Papierflugzeuge', subtext: '(für die Nachbarschaftsfeste)', group: 'Bezirkskampagne', image: 'assets/Merch_Papierflugzeuge.jpg' },
      { id: 'q-m-seifenblasen', text: 'Seifenblasen', subtext: '(für die Nachbarschaftsfeste)', group: 'Bezirkskampagne' },
      { id: 'q-m-windraeder', text: 'Windräder', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-sattelschoner', text: 'Sattelschoner', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-flaschenoeffner', text: 'Flaschenöffner', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-gummitierchen', text: 'Gummitierchen', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-faecher', text: 'Fächer', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-kresse', text: 'Samentütchen (Kresse / Sonnenblumen)', group: 'Generisch (Branding Bund & Berliner Wahlkampf)' },
      { id: 'q-m-direkt', text: 'Merchandising der Direktkandidat:innen', subtext: 'Dir ist ein Werbeartikel besonders in Erinnerung geblieben? Dann lass es uns wissen.', group: 'Direktkandidat:in', freetextLabel: 'Welches Material / welche Aktion meinst Du?' }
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
