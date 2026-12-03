// Inhalte Runde 2 und 3 – automatisch erzeugt aus Content_Runde2.docx und Content_Runde3.docx
window.GAME_DATA.r2 = {
 "pitches": [
  {
   "id": "p6",
   "fig": "F08",
   "name": "Hedwig Knapp",
   "first": "Hedwig",
   "title": "Spar-Coach",
   "price": 900000,
   "preview": "Eine App liest deinen Stromzähler und zeigt, wo du Strom verschwendest.",
   "vals": {
    "lq": 1,
    "v": 1,
    "n": 2
   },
   "cardBg": "#FFE7D6",
   "avBg": "#FFE7D6",
   "accent": "#B8561A",
   "poses": {
    "def": "F08_2.webp",
    "pos": "F08_1.webp",
    "neg": "F08_3.webp"
   },
   "vortrag": [
    "Guten Tag. Hedwig Knapp, Energieberaterin. Ich spare seit 40 Jahren, und ich bin gut darin.",
    "Die meisten Haushalte verschwenden Strom und wissen nicht mal, wo. Der alte Kühlschrank, das Ladegerät in der Steckdose, die Konsole im Standby.",
    {
     "img": "E06"
    },
    "Der Spar-Coach liest die Daten vom digitalen Stromzähler, dem Smart Meter, und erkennt, welches Gerät wann wie viel Strom frisst.",
    "Die KI hat aus Tausenden Haushalten gelernt, wie eine Waschmaschine oder ein Kühlschrank im Verbrauch aussieht. Wie ein Fingerabdruck.",
    "Wir sehen genau, wann ihr zu Hause seid, wann ihr kocht und wann ihr schlaft. Und dann gibt’s Tipps."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Wer kann diese Daten sehen?",
      "a": "Niemand außer dir. Die Auswertung passiert direkt auf deinem Handy, die Daten verlassen die Wohnung nicht. Das war mir wichtig.",
      "s": "+",
      "ins": "Daten bleiben auf dem Handy, niemand sonst sieht sie."
     },
     {
      "lv": "mittel",
      "q": "Wie erkennt die KI, welches Gerät läuft?",
      "a": "Jedes Gerät hat ein Muster. Der Kühlschrank brummt regelmäßig, der Föhn ist kurz und heftig.",
      "s": "o",
      "ins": "Erkennt Geräte an ihrem Verbrauchsmuster."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s die App in Dunkelblau?",
      "a": "Es gibt sie in Sparsam-Grau.",
      "s": "o",
      "ins": "Die App ist grau."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was ist mit Leuten, die anders wohnen, zum Beispiel zu acht in einer Wohnung?",
      "a": "Gute Frage. Am Anfang kannte die KI vor allem kleine Haushalte. Wir haben extra Daten von Großfamilien und WGs dazugenommen.",
      "s": "+",
      "ins": "Auch große Familien und WGs sind in den Trainingsdaten."
     },
     {
      "lv": "mittel",
      "q": "Wie viel spart man damit?",
      "a": "Im Test im Schnitt 12 Prozent. Bei manchen das Doppelte.",
      "s": "+",
      "ins": "Im Test 12 Prozent weniger Strom."
     },
     {
      "lv": "schwach",
      "q": "Macht die App Geräusche?",
      "a": "Ein leises Pling, wenn du sparst.",
      "s": "o",
      "ins": "Die App macht Pling."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was passiert, wenn die KI falsch rät, welches Gerät läuft?",
      "a": "Dann tippst du auf „stimmt nicht“, und sie fragt nach. Sie gibt nur Tipps. Ausschalten tust du selbst.",
      "s": "+",
      "ins": "Die App gibt Tipps, entscheiden tust du."
     },
     {
      "lv": "mittel",
      "q": "Kostet die App was?",
      "a": "Für alle Haushalte kostenlos. Die Stadt zahlt einmal.",
      "s": "o",
      "ins": "Kostenlos für alle Haushalte."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s auch Spartipps fürs Taschengeld?",
      "a": "Erst mal Strom. Aber gute Idee.",
      "s": "o",
      "ins": "Nur Strom-Tipps."
     }
    ]
   ],
   "smalltalk": [
    {
     "pre": [
      "Wussten Sie, dass ich meine Teebeutel dreimal benutze?"
     ],
     "opts": [
      "Dreimal?!",
      "Respekt."
     ],
     "post": [
      "Beim vierten Mal ist es nur noch Wasser. Da bin ich ehrlich."
     ]
    },
    {
     "pre": [
      "Im Winter trage ich drinnen Mütze. Selbst gestrickt."
     ],
     "opts": [
      "Die ist schön."
     ],
     "post": [
      "Danke. Wolle von 1987."
     ]
    }
   ],
   "ende": "Danke. Und machen Sie beim Rausgehen das Licht aus.",
   "joker": {
    "jason": {
     "t": "Die Leute sparen Geld, ohne viel zu tun. Gerade für Familien in den Altbauten der Altstadt eine echte Hilfe.",
     "tend": "leicht positiv",
     "d": 1
    },
    "ada": {
     "t": "Die Daten bleiben auf dem Handy, und die KI kennt auch große Haushalte. Sauber gemacht.",
     "tend": "leicht positiv",
     "d": 1
    },
    "nela": {
     "t": "Zwölf Prozent weniger Strom in der ganzen Stadt. Das ist richtig viel.",
     "tend": "deutlich positiv",
     "d": 2
    }
   },
   "ausw": {
    "zusage": "30.000 Haushalte nutzen den Spar-Coach. Die Stadt spart so viel Strom, wie ein ganzes Viertel verbraucht. Hedwig hat sich zur Feier einen frischen Teebeutel gegönnt.",
    "absage": "30.000 Haushalte hätten zusammen so viel Strom gespart wie ein ganzes Viertel, ohne dass ihre Daten das Handy verlassen.",
    "lern": "Bevor du einer App Daten gibst, frag: Wer sieht sie, und wo landen sie? Am besten verlassen sie dein Gerät gar nicht erst."
   },
   "stadt": "Große Anzeigetafel am Rathaus, die den gesparten Strom der Stadt zeigt",
   "obj": "O06.webp"
  },
  {
   "id": "p7",
   "fig": "F09",
   "name": "Rico Lumen",
   "first": "Rico",
   "title": "Talya 24/7",
   "price": 700000,
   "preview": "Die Bürgermeisterin als KI-Avatar, rund um die Uhr ansprechbar.",
   "vals": {
    "lq": 1,
    "v": -2,
    "n": 0
   },
   "cardBg": "#FFE1DC",
   "avBg": "#FFE1DC",
   "accent": "#D9534F",
   "poses": {
    "def": "F09_2.webp",
    "pos": "F09_1.webp",
    "neg": "F09_3.webp"
   },
   "vortrag": [
    "Hi, ich bin Rico von der Agentur Lumen Content. Kurze Frage: Wann hast du zuletzt mit der Bürgermeisterin gechattet?",
    "Eben. Niemand. Bürgermeisterin Talya Wie ist viel zu beschäftigt. Aber die Leute wollen Nähe!",
    {
     "img": "E07"
    },
    "Darum: Talya 24/7. Eine KI, die aussieht, spricht und klingt wie Talya. Rund um die Uhr auf Pulse, dem sozialen Netzwerk der Stadt.",
    "Trainiert mit 500 Stunden Reden und Interviews. Man merkt keinen Unterschied. Wirklich keinen.",
    "Sie beantwortet jede Frage, sofort. Engagement garantiert."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Steht dabei, dass es eine KI ist und nicht die echte Talya?",
      "a": "Äh, das würde doch die Magie zerstören. Die Leute sollen sich fühlen, als würden sie mit ihr reden.",
      "s": "-",
      "ins": "Der Avatar ist nicht als KI gekennzeichnet."
     },
     {
      "lv": "mittel",
      "q": "Weiß Talya davon?",
      "a": "Sie hat gesagt: „Klingt interessant.“ Für mich ist das ein Ja.",
      "s": "o",
      "ins": "Ob Talya wirklich zugestimmt hat, ist unklar."
     },
     {
      "lv": "schwach",
      "q": "Wie viele Follower hat Talya?",
      "a": "Noch zu wenige. Deswegen ja!",
      "s": "o",
      "ins": "Talya hat wenige Follower."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was passiert, wenn der Avatar etwas Falsches verspricht?",
      "a": "Dann löschen wir den Post. Meistens hat ihn bis dahin aber schon die halbe Stadt gesehen.",
      "s": "-",
      "ins": "Falsche Versprechen verbreiten sich, bevor jemand eingreift."
     },
     {
      "lv": "mittel",
      "q": "Wer prüft, was der Avatar sagt?",
      "a": "Die KI prüft sich selbst. Effizient, oder?",
      "s": "-",
      "ins": "Kein Mensch prüft die Antworten."
     },
     {
      "lv": "schwach",
      "q": "Kann der Avatar auch tanzen?",
      "a": "Kommt im Update!",
      "s": "o",
      "ins": "Tanzen kommt im Update."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Wie reagieren die Leute, wenn rauskommt, dass sie mit einer KI geredet haben?",
      "a": "Hm. Vermutlich nicht so gut. Aber bis dahin ist das Engagement super!",
      "s": "-",
      "ins": "Fliegt es auf, verliert die Stadt Vertrauen."
     },
     {
      "lv": "mittel",
      "q": "Was bringt das den Leuten?",
      "a": "Schnelle Antworten auf einfache Fragen. Müllabfuhr, Feiertage, so was.",
      "s": "+",
      "ins": "Schnelle Antworten auf Alltagsfragen."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s Merch?",
      "a": "Talya-Hoodies sind in Planung.",
      "s": "o",
      "ins": "Hoodies in Planung."
     }
    ]
   ],
   "probieren": "talya",
   "smalltalk": [
    {
     "pre": [
      "Mein Frühstück heute hatte 2.000 Likes."
     ],
     "opts": [
      "Was gab’s denn?"
     ],
     "post": [
      "Avocado auf Avocado. Ist gerade Trend."
     ]
    },
    {
     "pre": [
      "Ich hab übrigens auch einen Avatar von mir. Der macht meine Meetings."
     ],
     "opts": [
      "Und wo bist du dann?"
     ],
     "post": [
      "Hier. Glaub ich."
     ]
    }
   ],
   "ende": "Denk an die Reichweite! Bye!",
   "joker": {
    "jason": {
     "t": "Schnelle Antworten finden die Leute gut. Aber ehrlich, lieber hätten sie mal die echte Talya im Viertel.",
     "tend": "leicht positiv",
     "d": 1
    },
    "ada": {
     "t": "Eine KI, die sich als echte Person ausgibt, ohne Kennzeichnung, und Dinge verspricht, die nie beschlossen wurden? Gift fürs Vertrauen.",
     "tend": "deutlich negativ",
     "d": -2
    },
    "nela": {
     "t": "Für die Umwelt spielt das keine Rolle.",
     "tend": "neutral",
     "d": 0
    }
   },
   "ausw": {
    "zusage": "Der Avatar hat im sozialen Netzwerk Pulse kostenlose Schwebebahn-Fahrten versprochen. Tausende standen ohne Ticket am Bahnsteig. Nova News titelt: ‚Wer spricht da eigentlich?‘",
    "absage": "Der Avatar hätte Versprechen gemacht, die nie beschlossen waren. Als es aufgeflogen wäre, hätte kaum noch jemand der Stadt geglaubt.",
    "lern": "Bilder, Videos und Stimmen lassen sich täuschend echt fälschen. Das gilt auch für deinen Feed: Achte auf Kennzeichnung, schau, wer es gepostet hat, und prüf, ob seriöse Quellen auch darüber berichten."
   },
   "stadt": "Riesiger Bildschirm an einem Hochhaus mit dem Talya-Avatar",
   "obj": "O07.webp"
  },
  {
   "id": "p8",
   "fig": "F10",
   "name": "Gerd Hollmann",
   "first": "Gerd",
   "title": "Azubi-Matcher",
   "price": 800000,
   "preview": "Eine KI sortiert Bewerbungen für Ausbildungsplätze vor.",
   "vals": {
    "lq": -1,
    "v": -2,
    "n": 0
   },
   "cardBg": "#E3E8F2",
   "avBg": "#E3E8F2",
   "accent": "#4A5A78",
   "poses": {
    "def": "F10_2.webp",
    "pos": "F10_1.webp",
    "neg": "F10_3.webp"
   },
   "vortrag": [
    "Hollmann, Personalchef der Stadtverwaltung. Grüß Sie!",
    "Jedes Jahr bekommen wir 3.000 Bewerbungen für unsere Ausbildungsplätze. Die lesen wir alle von Hand. Das dauert Wochen.",
    {
     "img": "E10"
    },
    "Der Azubi-Matcher sortiert vor. Gelernt hat er von uns: mit allen Einstellungen der letzten 20 Jahre.",
    "Er weiß also genau, wer bei uns erfolgreich war. Und sucht genau solche Leute wieder.",
    "Am Ende landen nur noch die besten 100 auf meinem Tisch."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Wen habt ihr in den letzten 20 Jahren denn eingestellt?",
      "a": "Na, gute Leute! Fast alles junge Männer aus The Heights, dem Viertel mit den Hochhäusern. Hat sich bewährt.",
      "s": "-",
      "ins": "Trainingsdaten: fast nur junge Männer aus einem Viertel."
     },
     {
      "lv": "mittel",
      "q": "Wie schnell ist er?",
      "a": "3.000 Bewerbungen in vier Minuten.",
      "s": "+",
      "ins": "Spart viel Zeit beim Vorsortieren."
     },
     {
      "lv": "schwach",
      "q": "Wie sieht Ihr Büro aus?",
      "a": "Ordentlich. Bewährt.",
      "s": "o",
      "ins": "Das Büro ist ordentlich."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was passiert mit einer Bewerberin aus dem Greenline Belt, dem grünen Viertel?",
      "a": "Die passt halt nicht ins Muster. Der Matcher sortiert sie eher aus. Aber das ist ja Statistik, nicht ich!",
      "s": "-",
      "ins": "Wer nicht ins alte Muster passt, wird aussortiert."
     },
     {
      "lv": "mittel",
      "q": "Wer schaut sich die aussortierten Bewerbungen an?",
      "a": "Niemand. Dafür haben wir ja den Matcher.",
      "s": "-",
      "ins": "Aussortierte Bewerbungen liest kein Mensch mehr."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s ein Maskottchen?",
      "a": "Einen Ordner mit Augen. Bewährt.",
      "s": "o",
      "ins": "Maskottchen: ein Ordner."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Könnte man den Matcher mit fairen Daten neu trainieren?",
      "a": "Theoretisch. Aber dann sucht er ja Leute, die wir noch nie hatten. Ist das nicht riskant?",
      "s": "o",
      "ins": "Faire Daten wären möglich, sind aber nicht geplant."
     },
     {
      "lv": "mittel",
      "q": "Erfahren die Bewerber:innen, dass eine KI vorsortiert?",
      "a": "Steht irgendwo im Kleingedruckten.",
      "s": "-",
      "ins": "Kaum jemand erfährt, dass eine KI vorsortiert."
     },
     {
      "lv": "schwach",
      "q": "Wie viele Azubis stellen Sie ein?",
      "a": "Hundert im Jahr. Bewährt.",
      "s": "o",
      "ins": "100 Azubis pro Jahr."
     }
    ]
   ],
   "smalltalk": [
    {
     "pre": [
      "Früher hat man sich noch per Brief beworben. Mit Foto und Unterschrift."
     ],
     "opts": [
      "Klingt anstrengend."
     ],
     "post": [
      "Klingt nach Charakter."
     ]
    },
    {
     "pre": [
      "Mein Lieblingswort? „Bewährt.“ Mein zweitliebstes: „Wie immer.“"
     ],
     "opts": [
      "Hätte ich nicht gedacht."
     ],
     "post": [
      "Das sagen viele."
     ]
    }
   ],
   "ende": "Ich verlasse mich auf Sie. Wie immer.",
   "joker": {
    "jason": {
     "t": "Die Hälfte der Stadt hätte kaum noch eine Chance auf einen Ausbildungsplatz. Für junge Leute ist das bitter.",
     "tend": "leicht negativ",
     "d": -1
    },
    "ada": {
     "t": "Die KI lernt die Vorurteile von 20 Jahren und macht sie unsichtbar. Und kein Mensch schaut nach. Unfair und gefährlich.",
     "tend": "deutlich negativ",
     "d": -2
    },
    "nela": {
     "t": "Für die Umwelt ändert sich nichts.",
     "tend": "neutral",
     "d": 0
    }
   },
   "ausw": {
    "zusage": "Der neue Ausbildungsjahrgang besteht fast nur aus jungen Männern aus The Heights. Eine Bewerberin aus dem Greenline Belt hat gefragt, warum sie nicht mal eingeladen wurde. Antwort: ‚Die KI.‘",
    "absage": "Die KI hätte die alten Muster wiederholt. Wer kein junger Mann aus The Heights ist, wäre kaum noch eingeladen worden.",
    "lern": "KI lernt aus alten Daten, auch aus alten Fehlern. Das gilt auch für dich: KI-Antworten sind nicht automatisch neutral. Frag dich, wessen Sicht drinsteckt und wer fehlt."
   },
   "stadt": "Bürogebäude der Stadtverwaltung mit einer großen Sortiermaschine auf dem Dach",
   "obj": "O08.webp"
  },
  {
   "id": "p9",
   "fig": "F11",
   "name": "Juna Sommer",
   "first": "Juna",
   "title": "SunCharge",
   "price": 600000,
   "preview": "E-Bikes laden genau dann, wenn die Sonne am meisten Strom liefert.",
   "vals": {
    "lq": 0,
    "v": 1,
    "n": 2
   },
   "cardBg": "#D8F2EF",
   "avBg": "#D8F2EF",
   "accent": "#1E9C8F",
   "poses": {
    "def": "F11_2.webp",
    "pos": "F11_1.webp",
    "neg": "F11_3.webp"
   },
   "vortrag": [
    "Hi! Ich bin Juna, Gründerin von SunCharge. Kurze Frage: Wann lädst du dein Handy?",
    "Die meisten laden abends, wenn alle zu Hause sind. Dann ist das Stromnetz voll, und der Strom kommt oft aus Kraftwerken statt von der Sonne.",
    {
     "img": "E11"
    },
    "SunCharge plant, wann E-Bikes in der Stadt laden. Die App sagt voraus, wann die Sonne den meisten Strom liefert, und lädt genau dann.",
    "Die KI kombiniert Wetterdaten, Satellitenbilder und Daten der Solaranlagen. Wie die Ankunftszeit im Navi, nur für Sonnenstrom.",
    "Dein Akku ist trotzdem immer rechtzeitig voll. Versprochen."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Und wenn die Prognose falsch ist und keine Sonne kommt?",
      "a": "Dann lädt die App ganz normal aus dem Netz. Rechtzeitig voll ist immer wichtiger als perfekt grün.",
      "s": "+",
      "ins": "Bei falscher Prognose lädt sie normal, der Akku ist trotzdem voll."
     },
     {
      "lv": "mittel",
      "q": "Wie genau ist die Prognose?",
      "a": "Für morgen ziemlich genau, für nächste Woche eher ein Gefühl. Wie beim Wetterbericht.",
      "s": "o",
      "ins": "Kurzfristig genau, langfristig unsicher."
     },
     {
      "lv": "schwach",
      "q": "Wie bist du auf den Namen gekommen?",
      "a": "Sun wie Sonne, Charge wie Laden. Kreativ, oder?",
      "s": "o",
      "ins": "Der Name ist Englisch."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Welche Daten braucht die App von mir?",
      "a": "Nur, wann dein Bike voll sein soll. Keinen Standort, keinen Namen.",
      "s": "+",
      "ins": "Braucht nur die Wunsch-Uhrzeit, keine persönlichen Daten."
     },
     {
      "lv": "mittel",
      "q": "Wie viele Ladestationen machen mit?",
      "a": "Im Test 40 im Patchwork District, dem Kreativviertel.",
      "s": "o",
      "ins": "40 Ladestationen im Test."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s das auch für Bubble-Cars, die kleinen Kugelautos?",
      "a": "Kommt als Nächstes!",
      "s": "o",
      "ins": "Bubble-Cars kommen später."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was bringt das der ganzen Stadt?",
      "a": "Wenn nicht alle gleichzeitig laden, wird das Stromnetz abends nicht überlastet. Und Sonnenstrom wird genutzt statt verschenkt.",
      "s": "+",
      "ins": "Entlastet das Stromnetz und nutzt mehr Sonnenstrom."
     },
     {
      "lv": "mittel",
      "q": "Was kostet das die Leute?",
      "a": "Nichts. Sonnenstrom zur Mittagszeit ist sogar günstiger.",
      "s": "+",
      "ins": "Kostenlos, oft sogar günstiger."
     },
     {
      "lv": "schwach",
      "q": "Leuchtet das Bike, wenn es Sonnenstrom lädt?",
      "a": "Gute Idee! Notiert.",
      "s": "o",
      "ins": "Leuchten ist notiert."
     }
    ]
   ],
   "probieren": "sun",
   "smalltalk": [
    {
     "pre": [
      "Mein erstes Projekt war ein Solar-Rucksack. Er hat genau ein Handy geladen. In acht Stunden."
     ],
     "opts": [
      "Immerhin!"
     ],
     "post": [
      "Hab ich mir auch gesagt."
     ]
    },
    {
     "pre": [
      "Wenn die Sonne scheint, bin ich einfach besser gelaunt. Wie meine App."
     ],
     "opts": [
      "Geht mir genauso."
     ],
     "post": []
    }
   ],
   "ende": "Danke! Und lad dein Handy heute mal mittags.",
   "joker": {
    "jason": {
     "t": "Für die Leute ändert sich wenig. Das Bike ist voll, wie immer. Merkt kaum jemand.",
     "tend": "neutral",
     "d": 0
    },
    "ada": {
     "t": "Keine persönlichen Daten, ehrlich bei Unsicherheit. Vorbildlich.",
     "tend": "leicht positiv",
     "d": 1
    },
    "nela": {
     "t": "Mehr Sonnenstrom, weniger Kraftwerk, entlastetes Netz. Genau so geht Energiewende.",
     "tend": "deutlich positiv",
     "d": 2
    }
   },
   "ausw": {
    "zusage": "8.000 E-Bikes laden mittags mit Sonnenstrom. Abends gibt es im Stromnetz keine Engpässe mehr. Juna wurde ins Helix Institute, die Uni der Stadt, eingeladen.",
    "absage": "Tausende E-Bikes hätten mit Sonnenstrom geladen, und das Stromnetz wäre abends entlastet worden.",
    "lern": "Prognosen erkennen Muster und liegen trotzdem mal daneben, wie die Ankunftszeit im Navi. Gute KI hat einen Plan B. Das gilt auch für dich: Eine Prognose ist ein guter Hinweis, kein Versprechen."
   },
   "stadt": "Solar-Ladestation für E-Bikes mit Sonnensegel",
   "obj": "O09.webp"
  },
  {
   "id": "p10",
   "fig": "F12",
   "name": "Margit Leise",
   "first": "Margit",
   "title": "Hausaufgaben-Helfer",
   "price": 1000000,
   "preview": "Antwortet nur aus Schulbüchern und zeigt immer die Seite, wo es steht.",
   "vals": {
    "lq": 2,
    "v": 1,
    "n": 0
   },
   "cardBg": "#F6DDE3",
   "avBg": "#F6DDE3",
   "accent": "#8E1F3C",
   "poses": {
    "def": "F12_2.webp",
    "pos": "F12_1.webp",
    "neg": "F12_3.webp"
   },
   "vortrag": [
    "Psst. Hallo. Margit Leise, Stadtbibliothek. Ich spreche leise, aber meine Idee ist laut.",
    "Viele Schüler:innen fragen für Hausaufgaben einen Chatbot. Der antwortet, klingt schlau, und manchmal ist es Quatsch. Mit erfundenen Quellen.",
    {
     "img": "E12"
    },
    "Unser Hausaufgaben-Helfer antwortet nur aus Schulbüchern und dem Bestand der Bibliothek. Zu jeder Antwort zeigt er die Seite, wo es steht.",
    "Man kann auch eigene Unterlagen hochladen, zum Beispiel das Arbeitsblatt aus dem Unterricht. Dann antwortet er genau dazu.",
    "Kostenlos für alle Schüler:innen der Stadt. Psst. Das war’s."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Was passiert, wenn die Antwort in keinem Buch steht?",
      "a": "Dann sagt er: „Dazu habe ich nichts gefunden.“ Und schlägt vor, wen man fragen kann. Er erfindet nichts.",
      "s": "+",
      "ins": "Steht nichts im Bestand, sagt er das ehrlich."
     },
     {
      "lv": "mittel",
      "q": "Welche Bücher kennt er?",
      "a": "Alle Schulbücher der Stadt und 40.000 Sachbücher.",
      "s": "o",
      "ins": "Kennt Schulbücher und 40.000 Sachbücher."
     },
     {
      "lv": "schwach",
      "q": "Darf man in der Bibliothek dann laut sein?",
      "a": "Nein.",
      "s": "o",
      "ins": "Es bleibt leise."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Warum ist es gut, eigene Unterlagen hochzuladen?",
      "a": "Weil er dann genau weiß, worum es in deinem Unterricht geht. Je besser die Unterlagen, desto passender die Antwort. Das ist der ganze Trick.",
      "s": "+",
      "ins": "Mit eigenen Unterlagen werden die Antworten passender."
     },
     {
      "lv": "mittel",
      "q": "Macht er die Hausaufgaben für mich?",
      "a": "Er erklärt und zeigt die Stelle. Schreiben musst du selbst.",
      "s": "+",
      "ins": "Erklärt und zeigt Quellen, schreibt aber nicht für dich."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s Kekse in der Bibliothek?",
      "a": "Nicht zwischen den Regalen.",
      "s": "o",
      "ins": "Keine Kekse."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was passiert mit den Unterlagen, die ich hochlade?",
      "a": "Die werden nach deiner Sitzung gelöscht und nicht zum Training benutzt. Alles läuft auf den Servern der Stadt.",
      "s": "+",
      "ins": "Uploads werden gelöscht, alles läuft bei der Stadt."
     },
     {
      "lv": "mittel",
      "q": "Wie viele nutzen das schon?",
      "a": "Im Test 1.200 Schüler:innen. In den Referaten standen plötzlich echte Quellen.",
      "s": "+",
      "ins": "Im Test: Referate mit echten Quellen."
     },
     {
      "lv": "schwach",
      "q": "Kann er auch flüstern?",
      "a": "Er schreibt sehr leise.",
      "s": "o",
      "ins": "Er schreibt leise."
     }
    ]
   ],
   "smalltalk": [
    {
     "pre": [
      "Mein Lieblingsgeräusch? Umblättern."
     ],
     "opts": [
      "Meins ist Handy-Vibrieren."
     ],
     "post": [
      "Psst. Daran arbeiten wir noch."
     ]
    },
    {
     "pre": [
      "Ich hatte übrigens fast jedes Buch hier schon mal in der Hand."
     ],
     "opts": [
      "Alle?!"
     ],
     "post": [
      "Fast alle. Die Kochbücher kleben."
     ]
    }
   ],
   "ende": "Danke. Psst, und tschüss.",
   "joker": {
    "jason": {
     "t": "Jede:r Schüler:in bekommt Hilfe, egal ob die Eltern Nachhilfe bezahlen können. Richtig stark.",
     "tend": "deutlich positiv",
     "d": 2
    },
    "ada": {
     "t": "Zeigt Quellen, gibt Nichtwissen zu, löscht Uploads. So muss das sein.",
     "tend": "leicht positiv",
     "d": 1
    },
    "nela": {
     "t": "Für die Umwelt neutral.",
     "tend": "neutral",
     "d": 0
    }
   },
   "ausw": {
    "zusage": "9.000 Schüler:innen nutzen den Hausaufgaben-Helfer. Lehrkräfte berichten, dass in Referaten plötzlich echte Quellen stehen. Margit hat vor Freude fast laut gelacht.",
    "absage": "Tausende Schüler:innen hätten kostenlos verlässliche Hilfe mit Quellen bekommen.",
    "lern": "Mit den richtigen Unterlagen wird KI überprüfbar. Das gilt auch für dich: Lad dein Arbeitsblatt oder deine Notizen hoch und lass dir zeigen, woher die Antwort kommt."
   },
   "stadt": "Neuer Lernraum als Anbau an der Stadtbibliothek",
   "obj": "O10.webp"
  }
 ],
 "news": [
  {
   "id": "r2n1",
   "h": "Was dein Stromzähler über dich verrät",
   "sub": "Verbraucherschutz warnt vor Datensammlern",
   "t": "Digitale Stromzähler, sogenannte Smart Meter, messen den Verbrauch im Viertelstundentakt. Daraus lässt sich ablesen, wann jemand zu Hause ist, kocht oder schläft. Der Verbraucherschutz der Stadt rät: Solche Daten sollten nur auf dem eigenen Gerät ausgewertet werden und nicht bei fremden Firmen landen."
  },
  {
   "id": "r2n2",
   "h": "Fake-Video: Popstar Xeno will angeblich Bürgermeister werden",
   "sub": "So gut wie echt",
   "t": "Im sozialen Netzwerk Pulse kursiert ein Video, in dem Popstar Xeno ankündigt, Bürgermeister werden zu wollen. Das Video ist mit KI gefälscht. Xeno: „Ich hätte es schöner gesagt.“ Expert:innen fordern, KI-Videos klar zu kennzeichnen.",
   "img": "N09.jpg"
  },
  {
   "id": "r2n3",
   "h": "Studie: KI-Bewerbungsfilter wiederholen alte Muster",
   "sub": "Helix Institute vergleicht Firmen",
   "t": "Wer eine KI mit alten Einstellungsdaten trainiert, bekommt alte Muster zurück. Das zeigt eine Studie des Helix Institute, der Uni von NovaPolis. In mehreren Firmen hatten Bewerbungsfilter Frauen und Menschen aus bestimmten Vierteln seltener eingeladen. Direktorin Dr. Asha Nuri: „Die KI ist nicht böse. Sie ist nur sehr gut im Nachmachen.“"
  },
  {
   "id": "r2n4",
   "h": "Sonnenrekord: Mittags mehr Solarstrom als gebraucht",
   "sub": "Abends wird es im Netz eng",
   "t": "Am Dienstag lieferten die Solaranlagen der Stadt mittags mehr Strom, als verbraucht wurde. Abends dagegen wurde es im Stromnetz eng, weil alle gleichzeitig Geräte und Fahrzeuge luden. Die NovaWerke, der Strom- und Wasserversorger der Stadt, suchen Ideen, um Verbrauch in die Mittagszeit zu verschieben."
  },
  {
   "id": "r2n5",
   "h": "Referate mit erfundenen Quellen",
   "sub": "Lehrkräfte schlagen Alarm",
   "t": "An mehreren Schulen der Stadt tauchen Referate mit Quellen auf, die es nicht gibt. „Chatbots erfinden Bücher, die sehr echt klingen“, sagt eine Lehrerin. Ihr Tipp: Immer nachschauen, ob es die Quelle wirklich gibt."
  },
  {
   "id": "eil2",
   "eil": true,
   "h": "Gefälschte Sprachnachricht der Bürgermeisterin verbreitet sich",
   "sub": "Stadt dementiert",
   "t": "Eine mit KI erzeugte Sprachnachricht, in der Bürgermeisterin Talya Wie angeblich kostenlosen Strom für alle verspricht, wird im sozialen Netzwerk Pulse tausendfach geteilt. Die Stadt dementiert. Datenexpertin Dr. Ada Kern: „Ohne Kennzeichnung kann bald niemand mehr unterscheiden, was echt ist.“"
  }
 ],
 "sortCards": [
  {
   "t": "Frage: Wie funktioniert Fotosynthese?",
   "a": "Kein Problem",
   "h": "Allgemeine Wissensfragen sind genau dafür da."
  },
  {
   "t": "Dein Passwort, damit der Bot beim Einloggen hilft",
   "a": "Lieber nicht",
   "h": "Passwörter gibst du niemandem. Auch keinem Bot."
  },
  {
   "t": "Foto deiner Freundin, um es lustig zu bearbeiten",
   "a": "Lieber nicht",
   "h": "Das Foto gehört ihr, und es kann auf fremden Servern landen. Erst fragen."
  },
  {
   "t": "Dein Referatsentwurf ohne Namen, zum Verbessern",
   "a": "Kein Problem",
   "h": "Eigener Text ohne persönliche Daten: gute Idee."
  },
  {
   "t": "Deine Adresse und Handynummer",
   "a": "Lieber nicht",
   "h": "Persönliche Kontaktdaten haben in einem Chatbot nichts zu suchen."
  },
  {
   "t": "Screenshot aus dem Klassenchat",
   "a": "Lieber nicht",
   "h": "Da stehen Namen und Nachrichten von anderen drin, die niemand gefragt hat."
  },
  {
   "t": "Rezeptidee für die Reste im Kühlschrank",
   "a": "Kein Problem",
   "h": "Nichts Persönliches dabei. Guten Appetit."
  },
  {
   "t": "Deine Krankmeldung mit Diagnose",
   "a": "Lieber nicht",
   "h": "Gesundheitsdaten sind besonders privat."
  }
 ]
};
window.GAME_DATA.r3 = {
 "pitches": [
  {
   "id": "p11",
   "fig": "F13",
   "name": "Svenja Krause",
   "first": "Svenja",
   "title": "Monteur-Copilot",
   "price": 2000000,
   "preview": "Ein Tablet-Assistent zeigt Monteur:innen, wo der Schaden steckt.",
   "vals": {
    "lq": 2,
    "v": 2,
    "n": 1
   },
   "cardBg": "#FFE6CC",
   "avBg": "#FFE6CC",
   "accent": "#E46B12",
   "poses": {
    "def": "F13_2.webp",
    "pos": "F13_1.webp",
    "neg": "F13_3.webp"
   },
   "vortrag": [
    "Krause, Netzmonteurin bei den NovaWerken, den Stadtwerken von NovaPolis. Ich mach’s kurz, mein Strommast wartet.",
    "Wenn nachts irgendwo der Strom ausfällt, stehen wir im Dunkeln vor einem Schaltkasten. Mit einem Handbuch von 2.000 Seiten.",
    {
     "img": "E13"
    },
    "Der Copilot: Ich fotografiere den Kasten, die KI zeigt mir, wo der Schaden vermutlich ist, und die passende Seite im Handbuch.",
    "Danach schreibt sie mir den Wartungsbericht vor. Ich lese drüber und unterschreibe.",
    "Gelernt hat sie aus 50.000 Fotos von echten Schäden, die unsere Teams gemacht haben."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Was, wenn die KI danebenliegt?",
      "a": "Dann merk ich das. Sie sagt „vermutlich hier“, nicht „hier“. Ich prüfe vor Ort und entscheide. Sie ist meine Kollegin, nicht meine Chefin.",
      "s": "+",
      "ins": "Die KI schlägt vor, die Monteurin prüft und entscheidet."
     },
     {
      "lv": "mittel",
      "q": "Woher hat die KI ihre Fotos?",
      "a": "Von unseren eigenen Teams, aus zehn Jahren. Alle Schadensarten, die es in der Stadt gibt.",
      "s": "+",
      "ins": "Gelernt aus eigenen Fotos aller Schadensarten."
     },
     {
      "lv": "schwach",
      "q": "Ist der Helm bequem?",
      "a": "Nein. Nächste Frage.",
      "s": "o",
      "ins": "Der Helm ist unbequem."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Wer ist verantwortlich, wenn trotzdem was schiefgeht?",
      "a": "Ich. Meine Unterschrift steht drunter. Deshalb lese ich jeden Bericht.",
      "s": "+",
      "ins": "Die Verantwortung bleibt bei der Monteurin."
     },
     {
      "lv": "mittel",
      "q": "Wie viel Zeit spart das?",
      "a": "Pro Einsatz etwa eine halbe Stunde. Nachts heißt das: eine halbe Stunde früher Licht für die Leute.",
      "s": "+",
      "ins": "Spart eine halbe Stunde pro Einsatz."
     },
     {
      "lv": "schwach",
      "q": "Hält das Tablet Regen aus?",
      "a": "Es hält sogar aus, wenn es runterfällt. Getestet. Mehrfach.",
      "s": "o",
      "ins": "Das Tablet ist robust."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Braucht es dafür wirklich KI, oder reicht ein digitales Handbuch?",
      "a": "Das Handbuch hab ich schon digital. Hilft nichts, wenn ich nicht weiß, wonach ich suchen soll. Die KI erkennt auf dem Foto, was kaputt ist. Das kann kein Handbuch.",
      "s": "+",
      "ins": "KI lohnt sich hier: Sie erkennt Schäden auf Fotos."
     },
     {
      "lv": "mittel",
      "q": "Was kostet das?",
      "a": "Zwei Millionen für alle Teams. Dafür kürzere Ausfälle in der ganzen Stadt.",
      "s": "o",
      "ins": "Zwei Millionen für alle Teams."
     },
     {
      "lv": "schwach",
      "q": "Kann das Tablet Musik abspielen?",
      "a": "Im Einsatz nicht. Leider.",
      "s": "o",
      "ins": "Keine Musik im Einsatz."
     }
    ]
   ],
   "probieren": "bericht",
   "smalltalk": [
    {
     "pre": [
      "Mein Rekord: drei Stromausfälle in einer Nacht. Und nebenbei noch ’nen Döner gegessen."
     ],
     "opts": [
      "Respekt."
     ],
     "post": [
      "Mit Gurken. Wichtig."
     ]
    },
    {
     "pre": [
      "Manche denken, KI nimmt uns die Jobs weg. Wir sind trotzdem zu wenige."
     ],
     "opts": [
      "Wie kommt man an so einen Job?"
     ],
     "post": [
      "Ausbildung bei den Stadtwerken. Wir suchen immer Leute. Schwindelfrei hilft."
     ]
    }
   ],
   "ende": "Danke. Ich muss los, irgendwo ist es gerade dunkel.",
   "joker": {
    "jason": {
     "t": "Kürzere Stromausfälle merkt jede:r. Gerade nachts und gerade bei älteren Leuten. Echt viel wert.",
     "tend": "deutlich positiv",
     "d": 2
    },
    "ada": {
     "t": "KI schlägt vor, Mensch entscheidet und unterschreibt. Genau so sollte KI im Job arbeiten.",
     "tend": "deutlich positiv",
     "d": 2
    },
    "nela": {
     "t": "Schäden werden schneller und gezielter repariert. Weniger Fahrten, weniger Material.",
     "tend": "leicht positiv",
     "d": 1
    }
   },
   "ausw": {
    "zusage": "Stromausfälle in NovaPolis dauern im Schnitt 30 Minuten kürzer. Svenja hat zum ersten Mal seit Jahren pünktlich Feierabend gemacht.",
    "absage": "Stromausfälle wären deutlich kürzer gewesen, und die Teams hätten weniger Zeit mit Suchen verbracht.",
    "lern": "KI liefert den Entwurf, du machst ihn fertig. Das gilt auch für dich: Nutz KI für den ersten Entwurf von Referat oder Bewerbung, aber lies alles, prüf Fakten und Daten, und steh selbst dafür gerade."
   },
   "stadt": "Einsatzwagen der Stadtwerke vor einem Schaltkasten",
   "obj": "O11.webp"
  },
  {
   "id": "p12",
   "fig": "F14",
   "name": "Ernulf Seifstedt",
   "first": "Seifstedt",
   "title": "Netz-Autopilot",
   "price": 2500000,
   "preview": "Eine KI steuert das ganze Stromnetz allein und spart Millionen.",
   "vals": {
    "lq": 1,
    "v": -3,
    "n": 1
   },
   "cardBg": "#DDEBFA",
   "avBg": "#DDEBFA",
   "accent": "#3A6FB0",
   "poses": {
    "def": "F14_2.webp",
    "pos": "F14_1.webp",
    "neg": "F14_3.webp"
   },
   "vortrag": [
    "Ernulf Seifstedt, Amt für Zukunftsprozesse der Stadt, Bereich C3. Ich sag immer: Wer bremst, verliert. Außer beim Auto.",
    "Das Stromnetz der Stadt wird in der Leitwarte gesteuert. Da sitzen rund um die Uhr Menschen vor Bildschirmen. Rund. Um. Die. Uhr.",
    {
     "img": "E14"
    },
    "Der Netz-Autopilot: Eine KI steuert das ganze Stromnetz selbst. Sie verteilt Strom, schaltet um und reagiert schneller als jeder Mensch.",
    "Die Leitwarte brauchen wir dann nicht mehr. Das spart jedes Jahr Millionen. Die Zahlen sind sensationell.",
    "Und die KI wurde mit 30 Jahren Netzdaten trainiert. Die kennt das Netz besser als ich meinen Kaffee."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Wer greift ein, wenn die KI einen Fehler macht?",
      "a": "Die KI macht keine Fehler. Und wenn doch, korrigiert sie sich selbst. Wie ein guter Chef.",
      "s": "-",
      "ins": "Niemand kann eingreifen, wenn die KI falsch liegt."
     },
     {
      "lv": "mittel",
      "q": "Spart die KI auch Strom?",
      "a": "Sie verteilt so geschickt, dass weniger verloren geht. Ein paar Prozent im Jahr.",
      "s": "+",
      "ins": "Weniger Stromverluste im Netz."
     },
     {
      "lv": "schwach",
      "q": "Was steht auf Ihrer Tasse?",
      "a": "„Chef.“ Hab ich mir selbst geschenkt.",
      "s": "o",
      "ins": "Auf der Tasse steht „Chef“."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was passiert, wenn Hacker die KI angreifen?",
      "a": "Hacker? In NovaPolis? Die Firewall ist sehr gut. Hat mir der Hersteller versprochen.",
      "s": "-",
      "ins": "Gegen Angriffe gibt es nur ein Versprechen des Herstellers."
     },
     {
      "lv": "mittel",
      "q": "Kennt die KI auch Situationen, die es noch nie gab?",
      "a": "30 Jahre Daten! Da war alles schon mal dabei. Außer vielleicht der Jahrhundertsturm. Aber der kommt ja nur einmal im Jahrhundert.",
      "s": "-",
      "ins": "Bei völlig neuen Situationen fehlt der KI die Erfahrung."
     },
     {
      "lv": "schwach",
      "q": "Wie heißt die KI?",
      "a": "„Ernulf 2.0.“ War nicht meine Idee. Doch, war es.",
      "s": "o",
      "ins": "Die KI heißt Ernulf 2.0."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was ist mit den Fachleuten aus der Leitwarte?",
      "a": "Die können ja … woanders. Die Sparsumme ist jedenfalls sensationell.",
      "s": "-",
      "ins": "Die Fachleute, die im Notfall eingreifen könnten, wären weg."
     },
     {
      "lv": "mittel",
      "q": "Wie schnell reagiert die KI?",
      "a": "In Millisekunden. Ein Mensch braucht dafür eine Kaffeepause.",
      "s": "+",
      "ins": "Reagiert sehr schnell auf normale Schwankungen."
     },
     {
      "lv": "schwach",
      "q": "Gibt’s eine Einweihungsfeier?",
      "a": "Mit Buffet. Für mich.",
      "s": "o",
      "ins": "Es gibt ein Buffet."
     }
    ]
   ],
   "smalltalk": [
    {
     "pre": [
      "Mein Führungsprinzip: Ich bin wie WLAN. Man sieht mich nicht, aber alle merken, wenn ich fehle."
     ],
     "opts": [
      "Interessant."
     ],
     "post": [
      "Das sagen alle."
     ]
    },
    {
     "pre": [
      "Wissen Sie, was das Schönste am Sparen ist? Dass man es auf Folien schreiben kann."
     ],
     "opts": [
      "Ah."
     ],
     "post": []
    }
   ],
   "ende": "Denken Sie an die Zahlen. Zahlen lügen nicht. Ich manchmal, Zahlen nie.",
   "joker": {
    "jason": {
     "t": "Im Alltag merkt man erst mal nichts, vielleicht wird Strom ein bisschen günstiger. Solange nichts passiert.",
     "tend": "leicht positiv",
     "d": 1
    },
    "ada": {
     "t": "Kritische Infrastruktur ganz ohne Menschen, die eingreifen können? Bei einem Fehler oder Angriff säße die Stadt im Dunkeln, und niemand wäre zuständig. Ein klares Nein.",
     "tend": "stark negativ",
     "d": -3
    },
    "nela": {
     "t": "Weniger Verluste im Netz sind gut für die Umwelt. Das muss man fairerweise sagen.",
     "tend": "leicht positiv",
     "d": 1
    }
   },
   "ausw": {
    "zusage": "Ein Sturm, wie es ihn noch nie gab, hat die KI verwirrt. Sie hat halbe Viertel abgeschaltet. Weil die Leitwarte leer war, dauerte es sechs Stunden, bis jemand eingreifen konnte. Seifstedt: ‚Das war ein Jahrhundertsturm. Statistisch also bald vorbei.‘",
    "absage": "Im Alltag hätte die KI Strom gespart. Aber beim ersten Sturm, den sie nicht kannte, wäre niemand in der Leitwarte gewesen, um einzugreifen.",
    "lern": "Bei Wichtigem muss ein Mensch eingreifen können, erst recht bei Strom, Wasser oder Gesundheit. Das gilt auch für dich: Wenn KI mitarbeitet, bleibt die Verantwortung trotzdem bei dir."
   },
   "stadt": "Gebäude der Leitwarte mit einer KI-Kuppel auf dem Dach",
   "obj": "O12.webp"
  },
  {
   "id": "p13",
   "fig": "F15",
   "name": "Darian Sterling",
   "first": "Darian",
   "title": "NovaBrain",
   "price": 2500000,
   "preview": "Ein Rechenzentrum für alle KI-Dienste der Stadt.",
   "vals": {
    "lq": 1,
    "v": 0,
    "n": 2
   },
   "cardBg": "#E4F0E6",
   "avBg": "#E4F0E6",
   "accent": "#3E8E5A",
   "poses": {
    "def": "F15_2.webp",
    "pos": "F15_1.webp",
    "neg": "F15_3.webp"
   },
   "vortrag": [
    "Guten Tag. Darian Sterling von Skyleaf, dem großen Tech-Konzern der Stadt. Ich freue mich sehr, hier zu sein.",
    "Alle KI-Ideen, die Sie heute hören, brauchen Rechenleistung. Bisher läuft vieles irgendwo auf fremden Servern.",
    {
     "img": "E15"
    },
    "NovaBrain: ein Rechenzentrum mitten in der Stadt, für alle KI-Dienste von NovaPolis.",
    "Natürlich braucht so ein Rechenzentrum viel Strom. Sehr viel. So viel wie 5.000 Haushalte.",
    "Skyleaf denkt in Jahrzehnten. Und in Gigawatt."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Wohin geht die Wärme, die die Server erzeugen?",
      "a": "Sehr gute Frage. Die Abwärme fließt ins Fernwärmenetz und heizt 3.000 Wohnungen. Deshalb bauen wir mitten in der Stadt.",
      "s": "+",
      "ins": "Die Abwärme heizt 3.000 Wohnungen."
     },
     {
      "lv": "mittel",
      "q": "Woher kommt der Strom dafür?",
      "a": "Zu 80 Prozent von Solar- und Windanlagen. Den Rest aus dem Netz.",
      "s": "+",
      "ins": "Größtenteils Ökostrom."
     },
     {
      "lv": "schwach",
      "q": "Kann man das Rechenzentrum besichtigen?",
      "a": "Einmal im Jahr. Mit Schutzanzug.",
      "s": "o",
      "ins": "Besichtigung einmal im Jahr."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Wem gehören die Daten, die dort verarbeitet werden?",
      "a": "Der Stadt, vertraglich festgelegt. Kontrollieren kann das allerdings nur Skyleaf selbst.",
      "s": "o",
      "ins": "Daten gehören der Stadt, kontrolliert wird das nur von Skyleaf."
     },
     {
      "lv": "mittel",
      "q": "Wofür braucht die Stadt so viel Rechenleistung?",
      "a": "Für Prognosen, Übersetzungen, Chatbots, Verkehrssteuerung. Alles an einem Ort statt überall verstreut.",
      "s": "o",
      "ins": "Bündelt alle KI-Dienste der Stadt."
     },
     {
      "lv": "schwach",
      "q": "Gibt es dort WLAN?",
      "a": "Das beste der Stadt.",
      "s": "o",
      "ins": "Sehr gutes WLAN."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Lohnt sich der Stromverbrauch, oder braucht es das alles?",
      "a": "Nicht jede Anfrage braucht eine große KI. Kleine Aufgaben rechnen wir mit kleinen, sparsamen Modellen. Das spart rund die Hälfte Strom.",
      "s": "+",
      "ins": "Kleine Aufgaben laufen auf sparsamen Modellen."
     },
     {
      "lv": "mittel",
      "q": "Was passiert mit den alten Servern der Stadt?",
      "a": "Die werden abgeschaltet und recycelt.",
      "s": "+",
      "ins": "Alte Server werden abgeschaltet."
     },
     {
      "lv": "schwach",
      "q": "Leuchtet die Kuppel nachts?",
      "a": "In Skyleaf-Grün. Dezent.",
      "s": "o",
      "ins": "Die Kuppel leuchtet grün."
     }
    ]
   ],
   "smalltalk": [
    {
     "pre": [
      "Bei Skyleaf haben wir ein Motto: „Unsichtbar, aber unverzichtbar.“"
     ],
     "opts": [
      "Klingt ein bisschen unheimlich.",
      "Klingt gut."
     ],
     "post": [
      "Das hören wir öfter. Beides."
     ]
    },
    {
     "pre": [
      "Privat? Ich mag Bonsai-Bäume. Man muss sie langfristig denken."
     ],
     "opts": [
      "Passt zu Ihnen."
     ],
     "post": []
    }
   ],
   "ende": "Vielen Dank für Ihre Zeit. Ich bin sicher, wir hören voneinander.",
   "joker": {
    "jason": {
     "t": "3.000 Wohnungen mit Abwärme heizen senkt Heizkosten. Die Leute freuen sich.",
     "tend": "leicht positiv",
     "d": 1
    },
    "ada": {
     "t": "Daten gehören der Stadt, gut. Dass nur Skyleaf selbst das kontrolliert, weniger gut. Gleicht sich aus.",
     "tend": "neutral",
     "d": 0
    },
    "nela": {
     "t": "Viel Strom, ja. Aber Ökostrom, Abwärme zum Heizen und kleine Modelle für kleine Aufgaben. Unterm Strich klar nachhaltig.",
     "tend": "deutlich positiv",
     "d": 2
    }
   },
   "ausw": {
    "zusage": "NovaBrain läuft. 3.000 Wohnungen werden mit der Abwärme geheizt, die alten Server der Stadt sind abgeschaltet. Darian Sterling lächelt. Wie immer.",
    "absage": "Viel Strom, aber Ökostrom, Abwärme für 3.000 Wohnungen und sparsame Modelle hätten das mehr als ausgeglichen.",
    "lern": "KI braucht selbst viel Energie. Sie lohnt sich, wenn der Nutzen größer ist als der Verbrauch. Das gilt auch für dich: Nimm für einfache Aufgaben einfache Werkzeuge, nicht jedes Mal die größte KI."
   },
   "stadt": "Rechenzentrum mit Kuppel und Wärmerohren zu den Wohnhäusern",
   "obj": "O13.webp"
  },
  {
   "id": "p14",
   "fig": "F16",
   "name": "Petra Freundlich",
   "first": "Petra",
   "title": "Kundenservice-Bot",
   "price": 1500000,
   "preview": "Keine Warteschleife mehr: Ein Bot beantwortet Fragen zu Strom und Rechnung.",
   "vals": {
    "lq": 2,
    "v": -3,
    "n": 0
   },
   "cardBg": "#E1E6F5",
   "avBg": "#E1E6F5",
   "accent": "#2B3F86",
   "poses": {
    "def": "F16_2.webp",
    "pos": "F16_1.webp",
    "neg": "F16_3.webp"
   },
   "vortrag": [
    "Hallo! Petra Freundlich, Kundenservice der NovaWerke, unserer Stadtwerke. Bitte haben Sie noch etwas Geduld … Entschuldigung, alte Gewohnheit.",
    "Bei uns rufen jeden Tag 4.000 Menschen an. Rechnung unklar, Strom weg, Umzug. Die Warteschleife dauert im Schnitt 25 Minuten.",
    {
     "img": "E16"
    },
    "Unser Bot beantwortet die meisten Fragen sofort, rund um die Uhr, in zwölf Sprachen. Gelernt aus fünf Jahren echter Kundenanfragen.",
    "Er erklärt Rechnungen, meldet Störungen weiter und hilft beim Umzug.",
    "Und wenn jemand nicht zahlt, kümmert er sich gleich mit um Ratenzahlung oder Sperre. Spart enorm Arbeit."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Was genau darf der Bot allein entscheiden?",
      "a": "Alles Routine: Fragen, Termine, Ratenzahlungen. Und ob jemandem der Strom gesperrt wird, wenn die Rechnung offen ist. Das sind ja klare Regeln.",
      "s": "-",
      "ins": "Der Bot entscheidet allein über Stromsperren."
     },
     {
      "lv": "mittel",
      "q": "Woraus hat der Bot gelernt?",
      "a": "Aus fünf Jahren Anfragen und Antworten unseres Teams. Er klingt fast wie wir.",
      "s": "+",
      "ins": "Gelernt aus echten Anfragen, klingt vertraut."
     },
     {
      "lv": "schwach",
      "q": "Hat der Bot einen Namen?",
      "a": "„Freundlich 2.0.“ Mein Team fand das lustig.",
      "s": "o",
      "ins": "Der Bot heißt Freundlich 2.0."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Erkennt der Bot, warum jemand nicht zahlt, zum Beispiel wegen Krankheit?",
      "a": "Hm. Er sieht nur, dass das Geld fehlt. Die Gründe stehen ja nicht in der Rechnung.",
      "s": "-",
      "ins": "Der Bot kennt die Gründe nicht, entscheidet aber trotzdem."
     },
     {
      "lv": "mittel",
      "q": "Wie zufrieden sind die Leute im Test?",
      "a": "Sehr! 90 Prozent sagen: endlich keine Warteschleife.",
      "s": "+",
      "ins": "Im Test sehr zufrieden, keine Warteschleife."
     },
     {
      "lv": "schwach",
      "q": "Mag der Bot Fahrstuhlmusik?",
      "a": "Nur für Notfälle.",
      "s": "o",
      "ins": "Fahrstuhlmusik nur im Notfall."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Kann man sich bei einer Sperre an einen Menschen wenden?",
      "a": "Theoretisch per Brief. Praktisch macht das kaum jemand. Wir wollten ja Arbeit sparen.",
      "s": "-",
      "ins": "Bei Sperren gibt es kaum einen Weg zu einem Menschen."
     },
     {
      "lv": "mittel",
      "q": "Gibt der Bot auch Energiespartipps?",
      "a": "Ja, bei jeder Rechnung gleich mit.",
      "s": "o",
      "ins": "Spartipps bei jeder Rechnung."
     },
     {
      "lv": "schwach",
      "q": "Bekommt der Bot ein Headset?",
      "a": "Den Witz macht mein Team jeden Tag.",
      "s": "o",
      "ins": "Kein Headset."
     }
    ]
   ],
   "smalltalk": [
    {
     "pre": [
      "Wissen Sie, was ich 30 Jahre lang am häufigsten gesagt habe? „Ihr Anruf ist uns wichtig.“"
     ],
     "opts": [
      "Und, war er das?"
     ],
     "post": [
      "Meistens. Ehrlich."
     ]
    },
    {
     "pre": [
      "Am meisten freu ich mich darauf, dass mein Team wieder Zeit für die schwierigen Fälle hat."
     ],
     "opts": [
      "Das klingt gut."
     ],
     "post": []
    }
   ],
   "ende": "Danke für Ihren Anruf. Äh, Ihren Besuch!",
   "joker": {
    "jason": {
     "t": "Keine 25 Minuten Warteschleife mehr. Für viele ist das ein echter Gewinn im Alltag.",
     "tend": "deutlich positiv",
     "d": 2
    },
    "ada": {
     "t": "Ein Bot, der ohne Menschen über Stromsperren entscheidet und die Gründe nicht kennt? Wer krank ist oder in Not, hat keine Chance. Das darf keine Maschine allein.",
     "tend": "stark negativ",
     "d": -3
    },
    "nela": {
     "t": "Für die Umwelt neutral.",
     "tend": "neutral",
     "d": 0
    }
   },
   "ausw": {
    "zusage": "Die Warteschleife ist weg, die Leute sind begeistert. Dann sperrte der Bot einer Familie den Strom, deren Vater im Krankenhaus lag. Nova News: ‚Stadtwerke-Bot ohne Herz.‘",
    "absage": "Keine Warteschleife mehr, aber der Bot hätte allein über Stromsperren entschieden, auch bei Menschen in Not.",
    "lern": "Chatbots sind super für Infos, aber nicht für Entscheidungen, die Menschen hart treffen. Das gilt auch für dich: Wenn es um dich geht, um Geld, Gesundheit oder deine Rechte, frag nach einem Menschen."
   },
   "stadt": "Kundencenter der Stadtwerke mit großem Sprechblasen-Symbol",
   "obj": "O14.webp"
  },
  {
   "id": "p15",
   "fig": "F17",
   "name": "Otto Quellmann",
   "first": "Otto",
   "title": "Leck-Lauscher",
   "price": 1500000,
   "preview": "Sensoren hören Wasserrohre ab, eine KI findet Lecks, bevor die Straße einbricht.",
   "vals": {
    "lq": 2,
    "v": 1,
    "n": 3
   },
   "cardBg": "#FFEBD1",
   "avBg": "#FFEBD1",
   "accent": "#C8641A",
   "poses": {
    "def": "F17_2.webp",
    "pos": "F17_1.webp",
    "neg": "F17_3.webp"
   },
   "vortrag": [
    "Otto Quellmann, Wasserwerk der NovaWerke, unserer Stadtwerke! Ich betreue 300 Rohre, und jedes hat einen Namen.",
    "In NovaPolis versickert jeden Tag Trinkwasser im Boden. Kleine Lecks merkt keiner, bis die Straße einbricht.",
    {
     "img": "E17"
    },
    "Der Leck-Lauscher: Kleine Sensoren hören die Rohre ab, Tag und Nacht. Eine KI erkennt am Geräusch, wo es leckt.",
    "Gelernt hat sie aus Tausenden Aufnahmen von gesunden und kaputten Rohren. Wie ein Arzt, der Herzgeräusche kennt.",
    "Dann schicken wir ein Team genau dahin. Statt die halbe Straße aufzureißen: ein Loch, so groß wie ein Pizzakarton."
   ],
   "fm": [
    [
     {
      "lv": "stark",
      "q": "Wer fährt raus, wenn die KI Alarm schlägt?",
      "a": "Ein Team von uns! Die KI sagt: „Hier gluckert’s komisch.“ Wir schauen nach und entscheiden, ob gegraben wird.",
      "s": "+",
      "ins": "Die KI meldet, Menschen prüfen vor Ort."
     },
     {
      "lv": "mittel",
      "q": "Wie viele Sensoren braucht man?",
      "a": "Einen alle 200 Meter. Klein wie ein Daumen.",
      "s": "o",
      "ins": "Ein Sensor alle 200 Meter."
     },
     {
      "lv": "schwach",
      "q": "Haben die Rohre wirklich Namen?",
      "a": "Natürlich! Rohr 4711 ist mein Liebling. Etwas empfindlich.",
      "s": "o",
      "ins": "Rohr 4711 ist Ottos Liebling."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Was ist, wenn die KI ein Leck übersieht oder falschen Alarm gibt?",
      "a": "Falscher Alarm kommt vor, etwa einmal von zehn. Dann fährt das Team umsonst raus. Übersehen ist seltener, und unsere normalen Kontrollen laufen weiter.",
      "s": "+",
      "ins": "Fehlalarme kommen vor, normale Kontrollen laufen weiter."
     },
     {
      "lv": "mittel",
      "q": "Funktioniert das auch bei den alten Rohren in der Altstadt Old Strata?",
      "a": "Gerade da! Wir haben extra Aufnahmen aus den ältesten Rohren gesammelt.",
      "s": "+",
      "ins": "Auch mit Daten aus alten Rohren trainiert."
     },
     {
      "lv": "schwach",
      "q": "Warum tragen Sie ein Stethoskop?",
      "a": "Tradition. Und es sieht toll aus.",
      "s": "o",
      "ins": "Das Stethoskop ist Tradition."
     }
    ],
    [
     {
      "lv": "stark",
      "q": "Wie viel Wasser spart das?",
      "a": "Ein Fünftel von dem, was heute im Boden versickert. Jeden Tag 40 Schwimmbecken voll.",
      "s": "+",
      "ins": "Spart täglich Wasser für 40 Schwimmbecken."
     },
     {
      "lv": "mittel",
      "q": "Was kostet das?",
      "a": "1,5 Millionen. Eine aufgerissene Straße kostet auch schnell eine halbe.",
      "s": "o",
      "ins": "1,5 Millionen."
     },
     {
      "lv": "schwach",
      "q": "Hört der Sensor auch Musik?",
      "a": "Er hört die Schwebebahn. Das zählt nicht.",
      "s": "o",
      "ins": "Der Sensor hört die Schwebebahn."
     }
    ]
   ],
   "probieren": "otto",
   "smalltalk": [
    {
     "pre": [
      "Weißt du, warum ich Erfinder geworden bin? Als Kind hat mein Wasserhahn gepfiffen."
     ],
     "opts": [
      "Und dann?"
     ],
     "post": [
      "Dann hab ich ihn repariert. Und nie wieder aufgehört."
     ]
    },
    {
     "pre": [
      "Mein Traum? Eine Stadt, in der kein Tropfen verloren geht."
     ],
     "opts": [
      "Schöner Traum."
     ],
     "post": [
      "Und ein Rohr, das Otto heißt."
     ]
    }
   ],
   "ende": "Danke! Rohr 4711 lässt grüßen.",
   "joker": {
    "jason": {
     "t": "Weniger Baustellen, weniger kaputte Straßen. Das merkt jede:r, der morgens zur Schule will.",
     "tend": "deutlich positiv",
     "d": 2
    },
    "ada": {
     "t": "Die KI meldet, Menschen prüfen, Fehlalarme werden offen zugegeben. Sauber.",
     "tend": "leicht positiv",
     "d": 1
    },
    "nela": {
     "t": "Trinkwasser ist kostbar. Jeden Tag 40 Schwimmbecken weniger Verlust, bei kaum Stromverbrauch. Richtig nachhaltig.",
     "tend": "stark positiv",
     "d": 3
    }
   },
   "ausw": {
    "zusage": "Der Leck-Lauscher hat 37 Lecks gefunden, bevor eine Straße aufgerissen werden musste. Rohr 4711 ist geflickt. Otto hat geweint. Vor Glück.",
    "absage": "Dutzende Lecks wären früh gefunden worden, und jeden Tag wäre Wasser für 40 Schwimmbecken weniger im Boden versickert.",
    "lern": "KI ist stark darin, Muster zu erkennen, die Menschen überhören. Nachschauen und entscheiden muss trotzdem ein Mensch. Das gilt auch für dich: Nimm KI als Spürhund, nicht als Richter."
   },
   "stadt": "Wasserturm mit kleinen Sensor-Antennen",
   "obj": "O15.webp"
  }
 ],
 "news": [
  {
   "id": "r3n1",
   "h": "Stadtwerke suchen 200 neue Monteur:innen",
   "sub": "Tablet gehört jetzt zum Werkzeug",
   "t": "Die NovaWerke, der Strom- und Wasserversorger der Stadt, suchen Auszubildende. „Die Arbeit hat sich verändert“, sagt Ausbilderin Mel Okonjo. „Tablet und KI-Assistent gehören heute genauso dazu wie der Schraubenschlüssel. Entscheiden tun aber immer noch die Leute vor Ort.“"
  },
  {
   "id": "r3n2",
   "h": "Sturmwarnung: Leitwarte im Dauereinsatz",
   "sub": "Urlaubssperre fürs Wochenende",
   "t": "Für das Wochenende ist ein ungewöhnlich starker Sturm angekündigt. In der Leitwarte der Stadtwerke, wo Menschen das Stromnetz rund um die Uhr überwachen, gilt Urlaubssperre. „Bei so etwas schauen wir lieber mit eigenen Augen hin“, sagt Schichtleiter Yusuf Demir."
  },
  {
   "id": "r3n3",
   "h": "Wie viel Strom braucht eine KI?",
   "sub": "Helix Institute rechnet nach",
   "t": "Eine Frage an einen großen Chatbot braucht ein Vielfaches an Strom einer normalen Internetsuche. Das zeigen Forschende des Helix Institute, der Uni von NovaPolis. Ihre Empfehlung: kleine Aufgaben mit kleinen Modellen erledigen und die Abwärme von Rechenzentren zum Heizen nutzen."
  },
  {
   "id": "r3n4",
   "h": "Bot kündigt Hunderte Handyverträge",
   "sub": "Kundschaft erreicht keinen Menschen",
   "t": "Bei einem Handyanbieter der Stadt hat ein Chatbot Hunderte Verträge gekündigt, weil Zahlungen ein paar Tage zu spät kamen. Wer sich beschweren wollte, landete wieder beim Bot. Eine Verbraucherschützerin: „Bei Entscheidungen über Menschen muss immer ein Mensch erreichbar sein.“"
  },
  {
   "id": "r3n5",
   "h": "Straße eingebrochen: Wasserrohr leckte monatelang",
   "sub": "Drei Wochen Baustelle",
   "t": "Im Stadtviertel Merge Quarter ist eine Straße eingesunken. Ursache war ein Wasserrohr, das seit Monaten unbemerkt leckte. Die Reparatur dauert drei Wochen. Anwohner:innen fragen: „Kann man so etwas nicht früher merken?“",
   "img": "N11.jpg"
  },
  {
   "id": "eil3",
   "eil": true,
   "h": "Hackerangriff auf Ampelsteuerung im Underbelly",
   "sub": "Techniker:innen schalten von Hand zurück",
   "t": "Unbekannte haben die automatische Ampelsteuerung im Underbelly, dem Viertel unter der Stadt, lahmgelegt. Techniker:innen der Stadtwerke schalteten die Ampeln innerhalb einer Stunde von Hand zurück. „Gut, dass wir eingreifen konnten“, heißt es aus der Leitwarte."
  }
 ],
 "sortCards": [
  {
   "t": "Spam-Mails aussortieren",
   "a": "KI darf allein",
   "h": "Landet mal eine Mail falsch, ist das ärgerlich, aber kein Drama."
  },
  {
   "t": "Wetterprognose für morgen berechnen",
   "a": "KI darf allein",
   "h": "Genau dafür ist KI super: Muster in vielen Daten."
  },
  {
   "t": "Playlist für die Pause zusammenstellen",
   "a": "KI darf allein",
   "h": "Schlimmstenfalls läuft ein Song, den du nicht magst."
  },
  {
   "t": "Untertitel für ein Video erstellen",
   "a": "KI darf allein",
   "h": "Kleine Fehler sind ärgerlich, schaden aber niemandem."
  },
  {
   "t": "Einer Familie den Strom abstellen",
   "a": "Mensch entscheidet",
   "h": "Das trifft Menschen direkt. Da muss ein Mensch prüfen, warum nicht gezahlt wurde."
  },
  {
   "t": "Eine Bewerbung ablehnen",
   "a": "Mensch entscheidet",
   "h": "Hier geht es um die Zukunft eines Menschen. KI darf helfen, entscheiden muss ein Mensch."
  },
  {
   "t": "Bei Sturm Teile des Stromnetzes abschalten",
   "a": "Mensch entscheidet",
   "h": "Kritische Infrastruktur: Die KI kann warnen, entscheiden muss die Leitwarte."
  },
  {
   "t": "Eine Zeugnisnote festlegen",
   "a": "Mensch entscheidet",
   "h": "Noten haben Folgen. Dafür steht eine Lehrkraft mit ihrem Namen ein."
  }
 ],
 "profiles": {
  "lq": {
   "title": "Die Stadt der Menschen",
   "text": "Deine Entscheidungen haben den Alltag in NovaPolis leichter gemacht. Du fragst zuerst: Wem hilft das wirklich?"
  },
  "v": {
   "title": "Die ehrliche Stadt",
   "text": "In deinem NovaPolis wissen die Leute, woran sie sind. Glänzende Versprechen blenden dich nicht, du fragst nach."
  },
  "n": {
   "title": "Die grüne Stadt",
   "text": "Du hast NovaPolis sparsamer und sauberer gemacht. Du weißt: Auch KI braucht Energie, und sie muss sich lohnen."
  },
  "bal": {
   "title": "Die Balance-Stadt",
   "text": "Du hast alle drei Stadtwerte im Blick behalten. Das ist die schwierigste Disziplin in der Jury."
  }
 }
};
