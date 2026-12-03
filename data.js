// Inhalte Runde 1 – Quelle: Content_Runde1.docx (Stand 27.11.2026)
window.GAME_DATA = {
  henrik: { name: 'Henrik Voss', sub: 'Vorsitzender der Zukunftsjury', head: 'F01_h1.webp', head2: 'F01_h2.webp', pose: 'F01_1.webp', bg: '#DCE9F7', accent: '#004BA0' },
  jokers: [
    { id: 'jason', name: 'Jason', full: 'Jason Vecht', val: 'lq', valName: 'Lebensqualität', head: 'J01_h.webp', half: 'J01_2.webp', bg: '#FFE6D2', color: '#EE7A1C' },
    { id: 'ada', name: 'Ada', full: 'Dr. Ada Kern', val: 'v', valName: 'Vertrauen', head: 'J02_h.webp', half: 'J02_2.webp', bg: '#DCE9F7', color: '#1F6F78' },
    { id: 'nela', name: 'Nela', full: 'Dr. Nela Marven', val: 'n', valName: 'Nachhaltigkeit', head: 'J03_h.webp', half: 'J03_2.webp', bg: '#E3F2DF', color: '#4E8B2E' }
  ],
  tour: [
    { target: 'timer', title: 'Timer', text: 'Zehn Minuten pro Runde. Die Uhr läuft, sobald du hier bist.' },
    { target: 'budget', title: 'Budget', text: 'Dein Geld nur für diese Runde. Was übrig bleibt, verfällt am Rundenende, sparen lohnt sich also nicht. Jede Runde gibt es neues Budget.' },
    { target: 'werte', title: 'Stadtwerte', text: 'Lebensqualität, Vertrauen, Nachhaltigkeit. Sie ändern sich erst in der Auswertung.' },
    { target: 'cards', title: 'Pitch-Karten', text: 'Fünf Ideen. Tipp eine an, um das Gespräch zu starten. Jedes Gespräch gibt es nur einmal.' },
    { target: 'news', title: 'News', text: 'Was in der Stadt los ist. Manchmal steckt da ein Hinweis drin.' },
    { target: 'decide', title: 'Zusage/Absage', text: 'Entscheiden tust du hier auf der Übersicht, bis die Runde endet.' }
  ],
  sortCards: [
    { t: 'Wecker klingelt um 7 Uhr', a: 'regel', h: 'Du hast 7 Uhr eingestellt. Da wird nichts gelernt.', i: 'alarm' },
    { t: 'Handy entsperrt per Gesicht', a: 'ki', h: 'Das Handy hat dein Gesicht aus vielen Bildern gelernt, auch mit Brille oder im Dunkeln.', i: 'face' },
    { t: 'Taschenrechner rechnet 17 × 3', a: 'regel', h: 'Rechnen ist fest programmiert. Immer gleich, immer richtig.', i: 'calc' },
    { t: 'Handy schlägt das nächste Wort vor', a: 'ki', h: 'Gelernt aus Milliarden Sätzen: Was kommt meistens als Nächstes?', i: 'keys' },
    { t: 'Ampel schaltet alle 60 Sekunden um', a: 'regel', h: 'Eine Zeitschaltuhr. Jemand hat 60 Sekunden festgelegt.', i: 'light' },
    { t: 'Navi sagt: Ankunft 14:32', a: 'ki', h: 'Das Navi hat aus vielen Fahrten gelernt, wie voll die Straßen um diese Uhrzeit sind.', i: 'nav' },
    { t: 'Licht geht an, wenn jemand vorbeiläuft', a: 'regel', h: 'Bewegung erkannt, Licht an. Mehr steckt nicht dahinter.', i: 'bulb' },
    { t: 'Streaming-App empfiehlt eine Serie', a: 'ki', h: 'Gelernt aus dem, was Leute mit ähnlichem Geschmack geschaut haben.', i: 'play' }
  ],
  pitches: [
    {
      id: 'p1', fig: 'F02', name: 'Maximilian Glanz', first: 'Maximilian', title: 'AmpelGenius', price: 450000,
      preview: 'Eine KI steuert die Ampel am Hauptplatz und repariert sich selbst.',
      vals: { lq: 0, v: -1, n: -1 }, cardBg: '#FCE3EE', avBg: '#FCE3EE', accent: '#B40055',
      poses: { def: 'F02_1.webp', pos: 'F02_2.webp', neg: 'F02_3.webp' },
      vortrag: [
        'NovaPolis! Ich bin Maximilian Glanz, und ich bringe die Zukunft an den Hauptplatz.',
        'Diese Ampel ist seit Jahren kaputt. Jahre! Die Leute stehen da und wissen nicht, ob sie gehen dürfen.',
        { img: 'E01' },
        'Meine Lösung: KI. AmpelGenius beobachtet mit zwölf Kameras den Verkehr, lernt und steuert die Ampel in Echtzeit.',
        'Und wenn sie ausfällt, erkennt die KI das selbst. Selbstheilende Infrastruktur!',
        '450.000 NovaDollar. Für die Zukunft ein Schnäppchen.'
      ],
      fm: [
        [
          { lv: 'stark', q: 'Warum ist die Ampel eigentlich kaputt?', a: 'Äh. Laut den NovaWerken, also unseren Stadtwerken, ein Wackelkontakt im Steuerkasten. Aber das ist doch nicht der Punkt! Wir denken größer.', s: '-', ins: 'Ursache ist ein Wackelkontakt. Ein neues Kabel würde reichen.' },
          { lv: 'mittel', q: 'Was macht AmpelGenius besser als eine normale Ampel?', a: 'Sie passt die Grünphasen an den Verkehr an. Okay, am Hauptplatz fahren kaum Autos. Aber trotzdem!', s: 'o', ins: 'Passt Grünphasen an, aber am Hauptplatz gibt es kaum Verkehr.' },
          { lv: 'schwach', q: 'Wie bist du auf den Namen gekommen?', a: 'Genius, weil genial. Ampel, weil Ampel.', s: 'o', ins: 'Der Name erklärt sich selbst.' }
        ],
        [
          { lv: 'stark', q: 'Was passiert mit den Aufnahmen der zwölf Kameras?', a: 'Die speichern wir, damit die KI lernt. Wie lange? Für immer. Daten sind Gold!', s: '-', ins: 'Zwölf Kameras filmen den Platz, alles wird unbegrenzt gespeichert.' },
          { lv: 'mittel', q: 'Was passiert, wenn AmpelGenius sich irrt?', a: 'Dann blinkt sie gelb. Wie jetzt eigentlich auch.', s: 'o', ins: 'Bei Fehlern blinkt sie gelb, wie heute schon.' },
          { lv: 'schwach', q: 'Gibt’s die Ampel auch in Beere?', a: 'In jeder Farbe! Außer Rot, Gelb und Grün natürlich.', s: 'o', ins: 'Farbe frei wählbar.' }
        ],
        [
          { lv: 'stark', q: 'Was würde es kosten, einfach das Kabel zu tauschen?', a: 'Keine Ahnung … 200 NovaDollar? Aber dann hast du halt keine KI.', s: '-', ins: 'Kabel tauschen: ca. 200 NovaDollar statt 450.000.' },
          { lv: 'mittel', q: 'Wie lange dauert der Einbau?', a: 'Acht Monate. Der Platz ist so lange natürlich gesperrt.', s: '-', ins: 'Acht Monate Baustelle am Hauptplatz.' },
          { lv: 'schwach', q: 'Gibt es eine App dazu?', a: 'Klar, mit Ampel-Livestream!', s: 'o', ins: 'Es gibt einen Ampel-Livestream.' }
        ]
      ],
      smalltalk: [
        { pre: ['Ich hab übrigens schon 14 KI-Start-ups gegründet.'], opts: ['Wow, 14?', 'Und wie viele laufen noch?'], post: ['Ähm. Dieses hier läuft gleich.'] },
        { pre: ['Weißt du, was mein Motto ist? „Erst KI, dann Fragen.“'], opts: ['Interessantes Motto.'], post: [] }
      ],
      ende: 'Denk dran: Die Zukunft wartet nicht. Die Ampel übrigens auch nicht.',
      joker: {
        jason: { t: 'Die Leute am Hauptplatz wollen einfach eine Ampel, die geht. Acht Monate Baustelle feiert da keiner. Unterm Strich ändert sich für sie wenig.', tend: 'neutral', d: 0 },
        ada: { t: 'Zwölf Kameras, alles für immer gespeichert, und niemand wird gefragt. Das kostet Vertrauen.', tend: 'leicht negativ', d: -1 },
        nela: { t: 'Kameras, Server und Rechenleistung für etwas, das ein Kabel löst. Das ist Verschwendung.', tend: 'leicht negativ', d: -1 }
      },
      ausw: {
        zusage: 'AmpelGenius ist noch im Bau, der Hauptplatz gesperrt. Ein Techniker der Stadtwerke NovaWerke hat nebenbei das Kabel getauscht, die alte Ampel funktioniert wieder.',
        absage: 'Acht Monate Baustelle und zwölf Kameras für ein Problem, das ein Kabel für 200 NovaDollar gelöst hätte.',
        lern: 'Nicht alles braucht KI. Frag zuerst, was das Problem wirklich ist, dann such das passende Werkzeug. Das gilt auch für dich: Für eine Rechenaufgabe ist der Taschenrechner besser als ein Chatbot.'
      },
      stadt: 'Ampel am Hauptplatz mit Kameras und Display', obj: 'O01.webp', objPos: { cx: 495, by: 392, h: 150 }
    },
    {
      id: 'p2', fig: 'F03', name: 'Leo Brandner', first: 'Leo', title: 'Frag-Fred', price: 400000,
      preview: 'Ein Bot beantwortet jede Frage zum Bürgeramt, sofort und rund um die Uhr.',
      vals: { lq: 1, v: -1, n: 0 }, cardBg: '#D9EEF8', avBg: '#D9EEF8', accent: '#008CC8',
      poses: { def: 'F03_1.webp', pos: 'F03_2.webp', neg: 'F03_3.webp' },
      vortrag: [
        'Hey! Leo. Ich hab drei Nächte durchprogrammiert, sorry für die Augenringe.',
        'Kennst du das? Du willst wissen, wann das Bürgeramt offen hat, und hängst 40 Minuten in der Warteschleife.',
        { img: 'E02' },
        'Das ist Fred. Fred beantwortet jede Frage zum Bürgeramt. Sofort, rund um die Uhr.',
        'Und das Beste: Fred hat noch nie „Weiß ich nicht“ gesagt. Kein einziges Mal!',
        'Er läuft auf einem großen Sprachmodell. Das hat quasi das ganze Internet gelesen.'
      ],
      fm: [
        [
          { lv: 'stark', q: 'Woher weiß Fred, wann das Bürgeramt offen hat?', a: 'Aus dem, was das Sprachmodell gelernt hat. Ans System vom Amt sind wir noch nicht angeschlossen. Kommt vielleicht später.', s: '-', ins: 'Fred ist nicht an die Daten des Bürgeramts angeschlossen.' },
          { lv: 'mittel', q: 'Wie viele Fragen hat Fred schon beantwortet?', a: 'Über 10.000 im Test! Die Leute lieben ihn.', s: 'o', ins: '10.000 Fragen im Test. Ob die Antworten stimmten, ist offen.' },
          { lv: 'schwach', q: 'Warum heißt er Fred?', a: 'Weil Fred vertrauenswürdig klingt.', s: 'o', ins: 'Fred klingt vertrauenswürdig.' }
        ],
        [
          { lv: 'stark', q: 'Was macht Fred, wenn er etwas nicht weiß?', a: 'Er antwortet trotzdem. Er nimmt halt die wahrscheinlichste Antwort. Ist doch meistens richtig!', s: '-', ins: 'Fred gibt nie zu, wenn er etwas nicht weiß.' },
          { lv: 'mittel', q: 'Wie oft liegt Fred richtig?', a: 'Gefühlt immer! Gemessen haben wir’s noch nicht.', s: '-', ins: 'Niemand hat geprüft, wie oft Fred richtig liegt.' },
          { lv: 'schwach', q: 'Kann Fred auch andere Sprachen?', a: '47 Stück!', s: 'o', ins: 'Fred spricht 47 Sprachen.' }
        ],
        [
          { lv: 'stark', q: 'Könntest du Fred mit den echten Daten vom Amt verbinden?', a: 'Ginge schon. Dann würde er öfter „Weiß ich nicht“ sagen. Klingt halt weniger cool. Geplant ist es nicht.', s: 'o', ins: 'Mit den Amtsdaten wäre Fred zuverlässiger, geplant ist das aber nicht.' },
          { lv: 'mittel', q: 'Was spart die Stadt dadurch?', a: 'Weniger Anrufe, keine Warteschleife mehr. Locker 40 Minuten pro Person.', s: '+', ins: 'Spart viel Wartezeit an der Hotline.' },
          { lv: 'schwach', q: 'Bekommt Fred einen Avatar?', a: 'Er hat einen Schnurrbart. Digital.', s: 'o', ins: 'Fred hat einen digitalen Schnurrbart.' }
        ]
      ],
      probieren: 'fred',
      smalltalk: [
        { pre: ['Eigentlich wollte ich Fred für meine Hausaufgaben bauen. Dann dachte ich: größer denken!'], opts: ['Und, macht Fred deine Hausaufgaben?'], post: ['Hat er. Mein Lehrer fand die Quellen … kreativ.'] },
        { pre: ['Wenn das klappt, kauf ich mir ein Bubble-Car. Diese kleinen selbstfahrenden Kugelautos, weißt du?'], opts: ['Pass auf den Kreisverkehr auf.'], post: ['Haha. Gehört.'] }
      ],
      ende: 'Fred und ich würden uns echt freuen!',
      joker: {
        jason: { t: 'Keine Warteschleife mehr, das finden die Leute super. Solange die Antworten stimmen.', tend: 'leicht positiv', d: 1 },
        ada: { t: 'Ein Bot, der nie zugibt, wenn er etwas nicht weiß, und Öffnungszeiten erfindet? Wer deswegen vor verschlossener Tür steht, glaubt der Stadt nichts mehr.', tend: 'leicht negativ', d: -1 },
        nela: { t: 'Weniger Wege zum Amt, aber ein großes Sprachmodell für jede Kleinigkeit. Gleicht sich aus.', tend: 'neutral', d: 0 }
      },
      ausw: {
        zusage: 'Fred beantwortet 5.000 Fragen am Tag, die Warteschleife ist weg. Aber am Feiertag standen 300 Leute vor dem geschlossenen Bürgeramt. Fred hatte „geöffnet“ gesagt.',
        absage: 'Weniger Warteschleife, aber Fred hätte Öffnungszeiten erfunden. Am ersten Feiertag hätten Hunderte vor verschlossener Tür gestanden.',
        lern: 'KI klingt immer sicher, auch wenn sie nur rät. Das gilt auch für dich: Wenn eine KI dir etwas behauptet, frag nach der Quelle und prüf sie.'
      },
      stadt: 'Auskunfts-Terminal vor dem Bürgeramt', obj: 'O02.webp', objPos: { cx: 742, by: 398, h: 100 }
    },
    {
      id: 'p3', fig: 'F04', name: 'Ayla Demir', first: 'Ayla', title: 'Tonni, der Mülltrenn-Bot', price: 350000,
      preview: 'Ein Chatbot sagt dir in Sekunden, in welche Tonne dein Müll gehört.',
      vals: { lq: 1, v: 0, n: 1 }, cardBg: '#FFE3CC', avBg: '#FFE6D2', accent: '#EE7A1C',
      poses: { def: 'F04_1.webp', pos: 'F04_2.webp', neg: 'F04_1.webp', win: 'F04_3.webp' },
      vortrag: [
        'Hi! Ich bin Ayla, Azubine bei der Stadtreinigung. Das ist mein erster Pitch überhaupt, also seid nett.',
        'Jeden Tag landen in NovaPolis tonnenweise Sachen in der falschen Tonne. Am Ende sortieren wir das per Hand nach. Glaub mir, das willst du nicht riechen.',
        { img: 'TONNI' },
        'Das ist Tonni. Du beschreibst oder fotografierst deinen Müll, und Tonni sagt dir sofort, wohin damit.',
        'Wir haben Tonni mit der kompletten Abfallsatzung der Stadt gefüttert und mit 5.000 Fotos von unseren Sortierbändern.',
        'Er liegt schon bei 9 von 10 Sachen richtig. Technisch läuft er auf einem gemieteten Sprachmodell vom Tech-Konzern Skyleaf. In drei Monaten wäre er startklar.'
      ],
      fm: [
        [
          { lv: 'stark', q: 'Woher weiß Tonni, was in welche Tonne gehört?', a: 'Aus der Abfallsatzung und unseren Fotos. Wenn du ihn was fragst, schaut er zuerst dort nach und rät nicht einfach drauflos.', s: '+', ins: 'Tonni antwortet auf Grundlage der echten Abfallsatzung.' },
          { lv: 'mittel', q: 'Wer hat Tonni gebaut?', a: 'Wir drei Azubis plus das gemietete Modell. Ach ja, die Fotos, die Leute hochladen, gehen dafür erst mal an Skyleaf, den Tech-Konzern.', s: '-', ins: 'Hochgeladene Müllfotos landen bei Skyleaf.', flag: 'fotos' },
          { lv: 'schwach', q: 'Kann Tonni auch Witze?', a: 'Nur Müllwitze. Die sind aber eh zum Wegwerfen.', s: 'o', ins: 'Tonni hat Humor. Bringt dich beim Prüfen nicht weiter.' }
        ],
        [
          { lv: 'stark', q: 'Was passiert, wenn Tonni sich irrt?', a: 'Wenn er unsicher ist, sagt er das ehrlich und gibt dir die Nummer unserer Hotline. Dann klärt’s ein Mensch.', s: '+', ins: 'Wenn Tonni unsicher ist, gibt er an einen Menschen ab.' },
          { lv: 'mittel', q: 'Und was ist mit der zehnten Sache?', a: 'Das sind meistens komische Sachen wie kaputte Föhns oder Akkus. Da fragt er nach.', s: 'o', ins: 'Bei seltenen Dingen ist Tonni schwächer und fragt nach.' },
          { lv: 'schwach', q: 'Wie sieht die App aus?', a: 'Orange! Wie unsere Jacken.', s: 'o', ins: 'Die App ist orange.' }
        ],
        [
          { lv: 'stark', q: 'Ginge das nicht auch mit einer einfachen Liste?', a: 'Gibt’s schon. Hat 800 Einträge, liest kein Mensch. Tonni versteht auch „kaputter Föhn mit Kabel“ oder ein Foto. Dafür braucht’s KI.', s: '+', ins: 'Hier lohnt sich KI: Tonni versteht freie Fragen und Fotos.' },
          { lv: 'mittel', q: 'Was kostet Tonni im Betrieb?', a: 'Wenig. Das Modell ist klein und braucht kaum Strom.', s: '+', ins: 'Kleines Modell, geringer Stromverbrauch.' },
          { lv: 'schwach', q: 'Bekommt Tonni ein Profil auf Pulse, dem sozialen Netzwerk?', a: 'Klar! #TonniTrennt', s: 'o', ins: 'Tonni bekommt ein Pulse-Profil.' }
        ]
      ],
      probieren: 'tonni',
      smalltalk: [
        { pre: ['Weißt du, wie ich drauf gekommen bin? Meine Oma hat jahrelang ihre Joghurtbecher gespült und in den Biomüll geworfen.'], opts: ['Haha, Klassiker.', 'Ehrlich gesagt mach ich das auch.'], post: ['Siehst du. Genau dafür gibt’s Tonni.'] },
        { pre: ['Wenn Tonni läuft, muss ich weniger nachsortieren. Dann darf ich endlich öfter die große Kehrmaschine fahren.'], opts: ['Klingt nach Traumjob.'], post: [] }
      ],
      ende: 'Danke, dass du zugehört hast! Ich bin echt gespannt.',
      joker: {
        jason: { t: 'Hab’s bei mir im Viertel, dem Merge Quarter, rumgezeigt. Die Leute feiern, dass sie nicht mehr in einer 800-Zeilen-Liste suchen müssen. Kein Riesending, aber es macht den Alltag leichter.', tend: 'leicht positiv', d: 1 },
        ada: { t: 'Die Antworten stützen sich auf die echte Abfallsatzung, das ist ehrlich. Aber dass die Fotos an den Tech-Konzern Skyleaf gehen, erfährt niemand. Gleicht sich aus.', tend: 'neutral', d: 0 },
        nela: { t: 'Weniger Fehlwürfe heißt mehr Recycling. Kleines Modell, wenig Strom. Kein Wunder, aber echt nachhaltig.', tend: 'leicht positiv', d: 1 }
      },
      ausw: {
        zusage: 'Tonni beantwortet 2.000 Fragen am Tag. In der gelben Tonne landet ein Drittel weniger Restmüll. Ayla fährt jetzt jeden Freitag die Kehrmaschine.',
        absage: 'Tonni hätte 2.000 Fragen am Tag beantwortet und die Fehlwürfe um ein Drittel gesenkt.',
        lern: 'Tonni funktioniert, weil er die richtigen Unterlagen hat und Unsicherheit zugibt. Das gilt auch für dich: Gib einer KI eine genaue Frage, Details und passende Unterlagen. Dann wird die Antwort besser.',
        extra: { flag: 'fotos', t: 'Gut, dass du gefragt hast, wer gebaut hat. Daten, die du hochlädst, landen oft bei Firmen, von denen du nichts weißt.' }
      },
      stadt: 'Tonni-Station am Recyclinghof', obj: 'O03.webp', objPos: { cx: 670, by: 628, h: 128 }
    },
    {
      id: 'p4', fig: 'F05', name: 'Gustav Pfaff', first: 'Gustav', title: 'Durchsagen in 12 Sprachen', price: 300000,
      preview: 'Jede Durchsage der Schwebebahn live übersetzt, auf Display und Handy.',
      vals: { lq: 1, v: 1, n: 0 }, cardBg: '#D8EFE9', avBg: '#D8EFE9', accent: '#1F6F78',
      poses: { def: 'F05_1.webp', pos: 'F05_2.webp', neg: 'F05_3.webp' },
      vortrag: [
        'Meine Damen und Herren, verehrte Jury: Hier spricht Gustav Pfaff, Schaffner der Linie 3.',
        'Seit 31 Jahren mache ich Durchsagen. Und jeden Tag sehe ich Fahrgäste, die kein Wort verstehen. Tourist:innen, neue Nachbar:innen, Austauschschüler:innen.',
        { img: 'E04' },
        'Mein Vorschlag: Eine KI übersetzt jede Durchsage live in zwölf Sprachen, auf die Displays und auf Wunsch aufs Handy.',
        'Das Programm hat aus Millionen übersetzter Texte gelernt. Für Alltagssätze ist es nahezu fehlerfrei.',
        'Nächster Halt: Ihre Entscheidung. Bitte prüfen Sie gründlich.'
      ],
      fm: [
        [
          { lv: 'stark', q: 'Was macht die KI mit Wörtern, die selten vorkommen, zum Beispiel Stationsnamen?', a: 'Ausgezeichnete Frage! Die würde sie wild übersetzen. Darum hinterlegen wir alle Stationsnamen fest. Die werden nie übersetzt.', s: '+', ins: 'Seltene Namen sind ein Schwachpunkt, darum sind sie fest hinterlegt.' },
          { lv: 'mittel', q: 'Welche zwölf Sprachen?', a: 'Die zwölf häufigsten in NovaPolis, laut Stadtamt.', s: 'o', ins: 'Die zwölf häufigsten Sprachen der Stadt.' },
          { lv: 'schwach', q: 'Machen Sie die Durchsagen dann noch selbst?', a: 'Selbstverständlich! Die Stimme bleibt meine.', s: 'o', ins: 'Gustav spricht weiterhin selbst.' }
        ],
        [
          { lv: 'stark', q: 'Was passiert, wenn eine Übersetzung falsch ist?', a: 'Für Sicherheitsdurchsagen wie „Bitte aussteigen“ gibt es vorab geprüfte Übersetzungen von Menschen. Die KI übernimmt nur die spontanen Durchsagen.', s: '+', ins: 'Sicherheitsdurchsagen sind von Menschen geprüft, die KI macht nur den Rest.' },
          { lv: 'mittel', q: 'Wie schnell ist die Übersetzung da?', a: 'Zwei Sekunden. Schneller, als ich „Zurückbleiben, bitte“ sagen kann.', s: 'o', ins: 'Übersetzung nach zwei Sekunden.' },
          { lv: 'schwach', q: 'Kann die KI auch singen?', a: 'Ich hoffe inständig, nein.', s: 'o', ins: 'Die KI singt nicht.' }
        ],
        [
          { lv: 'stark', q: 'Wie merkt ihr, ob die Übersetzungen ankommen?', a: 'Auf dem Handy gibt es einen Daumen nach unten. Jede Woche schaut ein Team nach, was nicht verstanden wurde.', s: '+', ins: 'Fahrgäste melden Fehler, ein Team prüft jede Woche.' },
          { lv: 'mittel', q: 'Was kostet das im Jahr?', a: 'Ein Viertel von dem, was wir für Dolmetscher bei Großveranstaltungen ausgeben.', s: 'o', ins: 'Günstiger als Dolmetscher bei Events.' },
          { lv: 'schwach', q: 'Gibt’s das auch in Bubble-Cars?', a: 'Bubble-Cars, diese selbstfahrenden Kugelautos? Die sind kein öffentlicher Nahverkehr. Zum Glück.', s: 'o', ins: 'Nur in der Schwebebahn.' }
        ]
      ],
      smalltalk: [
        { pre: ['Darf ich Ihnen meine Lieblingsdurchsage vortragen?'], opts: ['Bitte!', 'Lieber nicht.'], post: ['„Bitte beachten Sie: Das Bubble-Car auf Gleis 2 ist kein Zug.“ Danke. Ich weiß.'] },
        { pre: ['Meine Frau sagt, ich rede auch zu Hause wie in einer Durchsage.'], opts: ['Stimmt das?'], post: ['Bitte beachten Sie: kein Kommentar.'] }
      ],
      ende: 'Ich bedanke mich für Ihre Aufmerksamkeit. Bitte achten Sie beim Aussteigen auf die Lücke.',
      joker: {
        jason: { t: 'Ich hab mit Austauschschüler:innen in der Linie 3 geredet. Die würden endlich verstehen, warum der Zug steht. Echt hilfreich.', tend: 'leicht positiv', d: 1 },
        ada: { t: 'Feste Stationsnamen, geprüfte Sicherheitsdurchsagen, Knopf für Fehler. So sieht verantwortungsvolle KI aus.', tend: 'leicht positiv', d: 1 },
        nela: { t: 'Für die Umwelt ändert das praktisch nichts. Weder gut noch schlecht.', tend: 'neutral', d: 0 }
      },
      ausw: {
        zusage: 'Auf Linie 3 verstehen alle, warum die Bahn steht. Im sozialen Netzwerk Pulse wurde Gustav zum „Schaffner des Jahres“ gewählt.',
        absage: 'Tausende Fahrgäste hätten die Durchsagen verstanden, und Stationsnamen wären dank fester Liste richtig geblieben.',
        lern: 'KI wählt das Wahrscheinlichste. Bei häufigen Sätzen klappt das super, bei seltenen Wörtern stolpert sie. Das gilt auch für dich: Bei Namen, Fachbegriffen und Zahlen in KI-Antworten immer genau hinschauen.'
      },
      stadt: 'Lautsprechersäule an der Schwebebahn', obj: 'O04.webp', objPos: { cx: 597, by: 470, h: 128 }
    },
    {
      id: 'p5', fig: 'F06', name: 'Nomi Asante', first: 'Nomi', title: 'Kiez-Feed', price: 500000,
      preview: 'Eine App empfiehlt Jugendlichen Freizeitangebote, die zu ihnen passen.',
      vals: { lq: 1, v: 0, n: 0 }, cardBg: '#FFEFC2', avBg: '#FFF0C8', accent: '#C99700',
      poses: { def: 'F06_2.webp', pos: 'F06_1.webp', neg: 'F06_3.webp' },
      vortrag: [
        'Hallo! Ich bin Nomi vom Jugendzentrum im Greenline Belt, unserem grünen Viertel. Und ich hab ein Problem!',
        'In NovaPolis gibt es über 400 Freizeitangebote für Jugendliche. Und weißt du, wie viele die meisten kennen? Drei!',
        { img: 'E05' },
        'Kiez-Feed lernt, was dich interessiert, und schlägt dir Angebote in deiner Nähe vor. Wie dein Streaming-Dienst, nur fürs echte Leben.',
        'Je mehr du klickst, desto besser kennt dich die App.',
        'Alle Angebote kommen direkt von den Vereinen und Zentren, jede Woche aktuell.'
      ],
      fm: [
        [
          { lv: 'stark', q: 'Was sehe ich, wenn ich mich nur für Gaming interessiere?', a: 'Erst mal Gaming. Aber jeder fünfte Vorschlag ist absichtlich etwas anderes, mit dem Button „Überrasch mich“. Sonst siehst du ewig dasselbe.', s: '+', ins: 'Jeder fünfte Vorschlag ist bewusst neu, gegen die Filterblase.' },
          { lv: 'mittel', q: 'Woher kommen die Angebote?', a: 'Direkt von den Vereinen, jede Woche aktualisiert.', s: 'o', ins: 'Angebote kommen aus geprüfter Quelle.' },
          { lv: 'schwach', q: 'Gibt’s auch Angebote für Erwachsene?', a: 'Die haben schon genug Apps!', s: 'o', ins: 'Nur für Jugendliche.' }
        ],
        [
          { lv: 'stark', q: 'Welche Daten sammelt die App über mich?', a: 'Nur, was du in der App anklickst, und dein Viertel. Kein Standort im Hintergrund, kein Login.', s: '+', ins: 'Sammelt nur Klicks in der App und das Viertel.' },
          { lv: 'mittel', q: 'Was passiert, wenn die App etwas Unpassendes empfiehlt?', a: 'Dann wischst du es weg, und sie lernt dazu.', s: 'o', ins: 'Unpassendes wegwischen, die App lernt.' },
          { lv: 'schwach', q: 'Gibt’s Punkte oder Abzeichen?', a: 'Nach fünf neuen Angeboten gibt’s ein Abzeichen und einen Gratis-Smoothie.', s: 'o', ins: 'Abzeichen und Smoothie.' }
        ],
        [
          { lv: 'stark', q: 'Werden auch kleine Vereine vorgeschlagen, oder nur die großen?', a: 'Gute Frage! Sonst würde die App nur zeigen, was viele klicken. Darum kommt in jede Liste mindestens ein kleiner Verein.', s: '+', ins: 'Kleine Vereine werden bewusst eingestreut.' },
          { lv: 'mittel', q: 'Wie viele nutzen die App schon?', a: 'Im Test 300 Jugendliche. Jede:r hat im Schnitt zwei neue Angebote ausprobiert.', s: '+', ins: 'Im Test: zwei neue Angebote pro Person.' },
          { lv: 'schwach', q: 'Gibt’s einen Dark Mode?', a: 'Natürlich!', s: 'o', ins: 'Dark Mode vorhanden.' }
        ]
      ],
      smalltalk: [
        { pre: ['Ich hab übrigens 23 AGs gegründet. Am besten läuft die Mittwochs-AG „AGs gründen“.'], opts: ['Haha, echt?'], post: ['Total. Nächste Woche gründen wir eine AG für Pausen.'] },
        { pre: ['Mein schönster Moment im Jugendzentrum? Wenn jemand sagt: „Hätte nie gedacht, dass mir Töpfern gefällt.“'], opts: ['Töpfern ist unterschätzt.'], post: [] }
      ],
      ende: 'Danke dir! Und komm mal vorbei, Mittwoch ist AG-Tag!',
      joker: {
        jason: { t: 'Ich kenne Leute, die jahrelang nur am Bildschirm hingen und jetzt im Kletterverein sind. Wenn die App das schafft: top.', tend: 'leicht positiv', d: 1 },
        ada: { t: 'Wenig Daten, kein Login, klare Quellen. Kein Problem, aber auch nichts, was Vertrauen besonders stärkt.', tend: 'neutral', d: 0 },
        nela: { t: 'Für die Umwelt neutral. Wenn alle mit dem Rad zum Verein fahren, gern mehr davon.', tend: 'neutral', d: 0 }
      },
      ausw: {
        zusage: '2.000 Jugendliche haben ein neues Angebot ausprobiert. Der Töpferkurs im Jugendzentrum Greenline Belt hat jetzt eine Warteliste.',
        absage: 'Tausende Jugendliche hätten neue Hobbys entdeckt, statt immer dieselben drei zu sehen.',
        lern: 'Empfehlungen zeigen dir vor allem mehr vom Gleichen. Das gilt auch für deinen Feed: Such ab und zu bewusst nach etwas Neuem, sonst bleibst du in deiner Blase.'
      },
      stadt: 'Bunte Info-Säule vor dem Jugendzentrum', obj: 'O05.webp', objPos: { cx: 887, by: 492, h: 132 }
    }
  ],
  news: [
    { id: 'n1', img: 'N05.jpg', h: 'Ampelstörungen: Meistens ist es ein Kabel', sub: 'Stadtwerke NovaWerke legen Pannenstatistik vor', t: 'Acht von zehn Ampelstörungen in NovaPolis liegen an Wackelkontakten oder alten Kabeln. Das zeigt die neue Pannenstatistik der NovaWerke, des Strom- und Wasserversorgers der Stadt. „Die Reparatur dauert meist eine halbe Stunde“, sagt Technikerin Mel Okonjo. Nur die Ampel am Hauptplatz sei „ein Sonderfall, weil sich niemand zuständig fühlt“.' },
    { id: 'n2', h: 'Pulse-Bot schickt Fans zu Xenos Konzert, das es nicht gibt', sub: 'Hunderte warten vor leerer Halle', t: 'Der Service-Chatbot des sozialen Netzwerks Pulse hat am Wochenende Hunderten Fans versichert, Popstar Xeno gebe am Freitag sein „wirklich allerletztes Abschiedskonzert“. Das Konzert war frei erfunden. Pulse erklärt, der Bot habe „aus früheren Abschiedskonzerten Muster abgeleitet“. Xeno selbst postete: „Ehrlich gesagt keine schlechte Idee.“', img: 'N03.jpg' },
    { id: 'n3', h: 'Übersetzungsbrille macht aus Old Strata „Alte Schichten“', sub: 'Tourist:innen irren durch die Stadt', t: 'Die neue Übersetzungsbrille „LinguaLens“ übersetzt alles, auch Straßen- und Stationsnamen. So wurde aus der Station Old Strata in der Altstadt „Alte Schichten“ und aus dem Aussichtsturm Glide Spire „Gleitende Turmspitze“. Der Hersteller will nachbessern: „Seltene Namen kennt die KI einfach zu wenig.“', img: 'N04.jpg' },
    { id: 'n4', img: 'N06.jpg', h: 'Studie: Jugendliche sehen online immer dieselben drei Hobbys', sub: 'Forschungsinstitut Helix Institute untersucht Empfehlungen', t: 'Wer einmal Gaming-Videos schaut, bekommt fast nur noch Gaming empfohlen. Das zeigt eine Studie des Helix Institute, der Uni von NovaPolis, mit 2.000 Jugendlichen. Die meisten kennen weniger als fünf Freizeitangebote in ihrem Viertel. Direktorin Dr. Asha Nuri: „Empfehlungen sind praktisch. Aber sie zeigen dir vor allem mehr von dem, was du schon magst.“' },
    { id: 'eil', eil: true, img: 'N08.jpg', h: 'Skyleaf trainiert eigene KI mit hochgeladenen Fotos', sub: 'Auch Fotos aus Stadt-Apps betroffen', t: 'Der Tech-Konzern Skyleaf hat bestätigt, dass Fotos, die über gemietete Sprachmodelle hochgeladen werden, auch für das Training eigener Produkte genutzt werden. Das betrifft auch Apps von Stadt und Vereinen. Datenexpertin Dr. Ada Kern: „Wer Fotos hochlädt, sollte wissen, wo sie landen.“' }
  ],
  red: {
    lq: { head: 'Frust in den Vierteln: „Die Stadt macht’s uns nicht leichter“', tip: 'Frag öfter: Wem hilft das im Alltag wirklich? Jason weiß, was die Leute brauchen.' },
    v: { head: 'Umfrage: Nur noch jede:r Dritte vertraut der Zukunftsjury', tip: 'Frag öfter: Woher kommt das Wissen, und wer sieht die Daten? Ada hilft dir dabei.' },
    n: { head: 'Grünes Viertel Greenline Belt protestiert: „Die Stadt verheizt ihre Zukunft“', tip: 'Frag öfter: Braucht es dafür überhaupt KI? Nela erkennt Verschwendung sofort.' }
  }
};
