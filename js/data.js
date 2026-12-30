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
  { id: 'top-zielgruppe', title: 'Neue Zielgruppen erreichen', desc: 'Die Auswahl der Zielgruppe(n) erfolgt im Workshop.' },
  { id: 'top-draussen', title: 'Formate im öffentlichen Raum', desc: 'Neue Aktionen als  Ergänzung zum  klassischen Wahlkampfstand.' },
  { id: 'top-tbd', title: 'to be done', desc: 'to be done' }
];

const SECTIONS = [
  {
    id: 'orga',
    title: 'Wahlkampforganisation',
    intro: 'Wie bewertest Du die folgenden Aspekte der Wahlkampforganisation auf einer Skala von 1–3?',
    questions: [
      { id: 'q-o-aktionstool', text: 'Aktionstool des Kreisvorstands', subtext: 'Ermöglichte die strukturierte Planung von ca. 1.500 Wahlkampf-Einsätzen.',  link: { label: 'Aktionstool ansehen', url: 'https://aktionen.gruene-mitte.de/' }, group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-7tage', text: '„7 Tage, 7 Wahlkreise“ – Wahlkampftour des Kreisvorstands', subtext: 'Teilnahme an und Bewerbung von verschiedenen Aktionen und Formaten aller sieben Direktkandidierenden.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-sommerfest', text: 'Sommerfest am Strandbad Plötzensee', subtext: 'mit Landesspitzenkandidat Werner Graf und Bezirksspitzenkandidatin Stefanie Remlinger', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-halbzeit', text: 'Sommerliches Get Together', subtext: 'Halbzeit-Treffen in der Kreisgeschäftsstelle mit Bezirksspitzenkandidatin Stefanie Remlinger', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-haustueren', text: 'Tag der offenen Haustüren', subtext: 'Die Mehrheit der Direktkandidierenden bevorzugte es, Mitglieder direkt in ihre Haustüraktionen einzubinden. Am "Tag der offenen Haustüren" organisierte der Kreisvorstand einen gemeinsamen Haustüraktionstag für ganz Berlin-Mitte.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-plakatatieren', text: '(Ab-) Plakatieren', subtext: 'Über 3.000 Plakate - so viele wie noch nie. Der Kreisvorstand übernahm die zentrale Organisation: Plakate bestellen, vorbereiten / fädeln (Freitag), aufhängen (Samstag), abhängen (an verschiedenen Tagen) und die Entsorgung.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-newsletter', text: 'Wahlkampf-Newsletter', subtext: 'Wöchentliche Updates zu Aktionen und Veranstaltungen.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-info-kanal', text: 'Signal Gruppe "GRN Mitte: Aktionen"', subtext: 'Regelmäßige Updates durch den Kreisvorstand.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-chat-kanal', text: 'Signal Gruppe "GRN Mitte: Wahlkampf" (WK-Austausch)', subtext: 'Ermöglichte den Austausch unter aktiven Wahlkämpfer:innen.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-koordination-bvv', text: 'Koordination der künftigen Verordneten der Bezirksverordnetenversammlung', subtext: 'Auftaktveranstaltung, gemeinsamer Kommunikationskanal, etc.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-koordination-ag', text: 'Koordination der Sprecher:innen der Arbeitsgemeinschaften und Stadtteilgruppen', subtext: 'Auftaktveranstaltung, gemeinsamer Kommunikationskanal, etc.', group: 'Mitgliedermobilisierung & Kommunikation – Zentral durch den Kreisvorstand' },
      { id: 'q-o-d-signal', text: 'Signal Gruppe Direktkandidierende:r', perWahlkreis: true, group: 'Mobilisierung & Kommunikation – Dezentral durch Direktkandidierende' },
      { id: 'q-o-d-plakatieren', text: 'Dezentrales (Ab-) Plakatieren', subtext: 'Einzelne Kandidierende ergänzten ihre Plakate im Landesdesign mit Plakatmotiven in abweichenden Designs. Andere bestellten Plakate nach. Das Auf- und Abhängen dieser Plakate wurde dezentral durch die Kandidierenden organisiert.', perWahlkreis: true, group: 'Mobilisierung & Kommunikation – Dezentral durch Direktkandidierende' }
    ],
    wahlkreisSelectorGroup: 'Mobilisierung & Kommunikation – Dezentral durch Direktkandidierende'
  },
  {
    id: 'aktionen',
    title: 'Aktionen und Veranstaltungen',
    intro: 'Wie bewertest Du die folgenden Aktionen und Veranstaltungen auf einer Skala von 1–3?',
    questions: [
      { id: 'q-haustuer-klassisch', text: 'Haustürwahlkampf - klassisch', subtext: 'Ziel: kurze Gespräche; Übergabe Flyer' },
      { id: 'q-haustuer-wiss', text: 'Haustürwahlkampf - wissenschaftlich begleitet (Wahlkreis 7)', subtext: 'Ziel: tiefgreifende Gespräche; Feedback; Übergabe Flyer' },
      { id: 'q-staende-flyer', text: 'Stände' , subtext: 'bspw. mit Beach-Flag, Lastenrad, etc.' },
      { id: 'q-flyer-spaziergaenge', text: 'Flyer-Spaziergänge', subtext: 'Verteilen von Flyern bei Spaziergängen durch Parks und Kieze.' },
      { id: 'q-cleanups', text: 'Clean-Ups' },
      { id: 'q-kneipentouren', text: 'Kneipentouren' },
      { id: 'q-staende-schriner', text: 'Info-Stände mit Stadtrat Christopher Schriner', subtext: 'Gezielter Austausch mit Anwohnenden und Initiativen zu Verkehrsberuhigungsmaßnahmen.' },
      { id: 'q-fahrrad', text: 'Aktion „Danke, dass ihr Fahrrad fahrt“', subtext: 'Organisiert von der AG Mobilität.' },
      { id: 'q-arten', text: 'Aktion „Artenspaziergang Döberitzer Grünzug“', subtext: 'Organisiert von Silke Gebel, Christopher Schriner und der AG Urban Jungle.' },
      { id: 'q-hitze', text: 'Aktion „Hitzeschutz“', subtext: 'Organisiert von der AG Gesundheit.' },
      { id: 'q-nachbarschaftsfeste', text: 'Nachbarschaftsfeste', subtext: 'Zentrales Thema der Bezirkskampagne war "Nachbarschaft". Auf Wunsch der Bezirksbürgermeisterin organisierte der Kreisvorstand an den Wahlkreisgrenzen Arkonaplatz, Martha-Ndumbe-Platz und Ottopark drei Nachbarschaftsfeste mit Waffelstation, Kaffee, Sitzmöglichkeiten und Stehtischen.' },
      { id: 'q-bier', text: 'Bier mit Banaszak', subtext: 'Der Kreisvorstand übernahm die Organisation der Abendveranstaltung im Tipperary Irish Pub.' },
      { id: 'q-sternfahrt', text: 'Croissants. Gespräche. Sternfahrt', subtext: 'Der Kreisvorstand organisierte ein Frühstück mit Anwohnenden in der Kreisgeschäftsstelle (mit Christopher und Tarek als Inputgeber). Anschließend ging es gemeinsam zur Sternfahrt durch Berlin.' },
      { id: 'q-besuche', text: 'Vor-Ort-Termine', subtext: 'Der Kreisvorstand organisierte Besuche bei der Bundeswehr und am Nordhafen (Living & Office).' }
    ],
    otherActions: true
  },
  {
    id: 'formate',
    title: 'Drucksachen und Online-Formate',
    intro: 'Wie bewertest Du die folgenden Drucksachen und Online-Formate auf einer Skala von 1–3?',
    imagePlaceholder: true,
    subsectionIntros: {
      'Bezirkskampagne': 'Auf Wunsch unserer Bezirksbürgermeisterin wurde die Bezirkskampagne individuell auf sie zugeschnitten. Die von ihr eingebrachten Schwerpunkte Nachbarschaft, Zusammenhalt und Chancengerechtigkeit bildeten die Grundlage für die Konzeption der Bezirkskampagne, die eng mit ihr abgestimmt wurde.',
      'Kampagnen der Direktkandidierenden': 'Die Direktkandidierenden hatten freie Hand, sowohl bei der Gestaltung ihrer Kampagnen als auch in der Verwendung ihrer Budgets (ca. 6.100 Euro pro Person). Angezeigt werden nur die Elemente, deren Bilder uns zur Verfügung standen. Es gab weitere Druck- und Online-Sachen.'
    },
    questions: [
      { id: 'q-flyer-remlinger', text: 'Flyer Stefanie Remlinger', subtext: 'Über 10.000 Bezirksflyer wurden im Wahlkampf verteilt.', subsection: 'Bezirkskampagne', images: ['assets/Flyer_Stefanie-1.png', 'assets/Flyer_Stefanie-2.png'] },
      { id: 'q-tp-rem', text: 'Kopf- und Themenplakate' , subsection: 'Bezirkskampagne', images: ['assets/Kopfplakat_Stefanie.png', 'assets/Themenplakat_Stefanie_Chancen.png', 'assets/Themenplakat_Stefanie_Verkehr.png', 'assets/Themenplakat_Stefanie_zuHause.png'] },
      { id: 'q-grossflaechen', text: 'Großflächenplakate', subtext: 'Über 30 Stück in U-Bahnstationen, in den Kiezen und auf Litfaßsäulen.', subsection: 'Bezirkskampagne', images: ['assets/Großfläche_Stefanie.png', 'assets/Litfaßsäule_Stefanie.jpg'] },
      { id: 'q-pressemedien', text: 'Werbung in Zeitungen' , subsection: 'Bezirkskampagne', images: ['assets/Anzeige-TAZ_print_Stefanie.png', 'assets/Anzeige-TAZ_digital_Stefanie.jpg'] },
      { id: 'q-spaeti', text: 'Späti-Werbung' , subsection: 'Bezirkskampagne', image: false },
      { id: 'q-bk-merch', text: 'Merchandising', subtext: 'Die Werbeartikel zur Bezirkskampagne hat der Kreisvorstand um Werbeartikel der Landeskampagne (Samentütchen, Fächer) und im Design des Bundes (Windräder, Fruchtgummis, Sattelschoner, Flaschenöffner) ergänzt', subsection: 'Bezirkskampagne', images: ['assets/Merch_Caps.jpg', 'assets/Merch_Stifte.png', 'assets/Merch_Buttons.png', 'assets/Merch_Papierflugzeuge.jpg'], imagePlaceholder: true },
      { id: 'q-flyer-schriner', text: 'Flyer Christopher Schriner', subtext: 'Für Aktionen mit unserem Stadtrat Christopher Schriner hat der Kreisvorstand zusätzlich einen Flyer im Stil der Bezirkskampagne erstellt.', subsection: 'Bezirkskampagne', images: ['assets/Flyer_Christopher-1.png', 'assets/Flyer_Christopher-2.png'] },
      { id: 'q-social-media', text: 'Social Media', subtext: 'Von Juni bis September hat der Kreisvorstand über 80 Instagram-Posts produziert und veröffentlicht. Es gab regelmäßige Colabs mit Stefanie und Christopher sowie allen Direktkandidierenden. Neue Formate wurden ebenfalls getestet. Schaue auf Instagram für Details.' , link: { label: 'Instagram ansehen', url: 'https://www.instagram.com/gruene.mitte/' } , subsection: 'Bezirkskampagne', image: false },
      { id: 'q-bk-kiezkarte', text: 'Kiez-Karte', subtext: 'Erfolge bündnisgrüner Politik im Bezirk Berlin-Mitte. Die Karte war auf der Wahlkampf-Seite eingebunden.', link: { label: 'Kiezkarte ansehen', url: 'https://kiezkarte.gruene-mitte.de/' }, subsection: 'Bezirkskampagne', image: false },
      { id: 'q-kp-gebel', text: 'Silke Gebel', subtext: 'Kopfplakat', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Kopfplakat_Silke.png' },
      { id: 'q-kp-zimmermann', text: 'Katja Zimmermann', subtext: 'Kopfplakat & Litfaßsäule', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Katja.png', 'assets/Litfaßsäule_Katja.png'] },
      { id: 'q-gf-silke-katja', text: 'Silke Gebel, Katja Zimmermann & Stefanie Remlinger', subtext: 'Gemeinsame Großfläche & Litfaßsäule', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Großfläche_Stefanie-Silke-Katja.png', 'assets/Litfaßsäule_Stefanie-Silke-Katja.png'] },
      { id: 'q-kp-omar', text: 'Jian Omar', subtext: 'Kopfplakat & Großfläche', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Jian.png', 'assets/Großfläche_Jian.png'] },
      { id: 'q-kp-kurt', text: 'Taylan Kurt', subtext: 'Kopfplakat & Großflächen', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Taylan.png', 'assets/Großfläche_Taylan1.png', 'assets/Großfläche_Taylan2.png'] },
      { id: 'q-tp-dk-kurt-omar', text: 'Jian Omar & Taylan Kurt', subtext: 'Gemeinsame Themenplakate',  subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Themenplakat_Taylan-Jian_Miete.png', 'assets/Themenplakat_Taylan-Jian_Müll.png', 'assets/Themenplakat_Taylan-Jian_Tram.png', 'assets/Themenplakat_Taylan-Jian_Verkehr.png'] },
      { id: 'q-kp-bendzko', text: 'Alexandra Bendzko', subtext: 'Kopfplakat, Themenplakate, Großfläche', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Alexandra.png', 'assets/Themenplakat_Alexandra_Demokratie.png', 'assets/Themenplakat_Alexandra_Miete.png', 'assets/Themenplakat_Alexandra_Müll.png', 'assets/Themenplakat_Alexandra_Schulwege.png', 'assets/Großfläche_Alexandra.png'] },
      { id: 'q-kp-bozkurt', text: 'Tuba Bozkurt', subtext: 'Kopfplakat, Großflächen, Litfaßsäule', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Tuba.png', 'assets/Großfläche_Tuba1.png', 'assets/Großfläche_Tuba2.png', 'assets/Großfläche_Tuba3.png', 'assets/Großfläche_Tuba4.png', 'assets/Litfaßsäule_Tuba.png'] },
      { id: 'q-gf-tuba-alexandra', text: 'Alexandra Bendzko & Tuba Bozkurt', subtext: 'Gemeinsame Großfläche', subsection: 'Kampagnen der Direktkandidierenden', image: 'assets/Großfläche_Tuba-Alexandra.png' },
      { id: 'q-kp-massalme', text: 'Tarek Massalme', subtext: 'Kopfplakat, Themenplakate, Großfläche', subsection: 'Kampagnen der Direktkandidierenden', images: ['assets/Kopfplakat_Tarek.png', 'assets/Themenplakat_Tarek_Bäume.png', 'assets/Themenplakat_Tarek_Müll.png', 'assets/Themenplakat_Tarek_Wohnen.png', 'assets/Großfläche_Tarek.png'] },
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
  }
];
