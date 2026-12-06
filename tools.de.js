const tools = {
  "final-grade-calculator": {
    name: "Endnoten-Rechner",
    short: "Berechne die Note, die du in der Abschlussprüfung für dein Ziel brauchst.",
    title: "Endnoten-Rechner — Welche Note brauche ich in der Abschlussprüfung?",
    description:
      "Gib deine aktuelle Note und die Gewichtung der Abschlussprüfung ein und sieh genau, welche Note du für dein Ziel brauchst — inklusive klarer Erklärung, wenn das Ziel nicht erreichbar ist.",
    h1: "Endnoten-Rechner",
    lede: "Finde heraus, welche Note du in der Abschlussprüfung brauchst, um den Kurs mit deiner Wunschnote abzuschließen.",
    steps: [
      "Gib deine aktuelle Note in Prozent ein, bevor die Prüfung zählt.",
      "Gib die Gewichtung der Abschlussprüfung an.",
      "Gib die Gesamtnote ein, die du erreichen willst.",
      "Klicke auf Berechnen — du siehst die nötige Note und einen Hinweis, wenn das Ziel unmöglich ist.",
    ],
    formula:
      "Nötige Prüfungsnote = (Wunsch-Gesamtnote − aktuelle Note × (1 − Prüfungsgewicht)) ÷ Prüfungsgewicht\n\nAlle Werte sind Prozentangaben, das Gewicht wird als Dezimalzahl verwendet: 30% = 0,30.",
    example:
      "Aktuelle Note 85%, Prüfung 30%, Ziel 90%: (90 − 85 × 0,70) ÷ 0,30 = 101,7%. Über 100% — eine 90% ist mit dieser Prüfung nicht erreichbar. Bei einem Ziel von 87% brauchst du (87 − 59,5) ÷ 0,30 = 91,7%, das ist machbar.",
    sections: [
      {
        h: "Warum das Ergebnis über 100% liegen kann",
        p: "Die Abschlussprüfung bewegt nur einen Teil der Note. Ist sie 30% wert, stehen die anderen 70% bereits fest. Liegt deine aktuelle Note weit unter dem Ziel, kann eine einzelne Prüfung die Lücke nicht schließen — dann sagen wir das, statt eine erfundene Zahl zu zeigen.",
      },
      {
        h: "Das Ergebnis richtig lesen",
        p: "Eine nötige Note von 72% bedeutet: alles ab 72% schließt mit deinem Ziel ab. 0% heißt, die Note ist schon sicher. Werte nahe 100% verlangen eine fast fehlerfreie Prüfung — prüfe, ob deine Schule Zusatzleistungen oder Streichnoten anbietet.",
      },
      {
        h: "Rundungsregeln beachten",
        p: "Schulen runden unterschiedlich, manche streichen die schlechteste Note. Rechne mit und ohne diese Regeln, bevor du deinen Aufwand planst. Die Formel ist Standard, die Rundung entscheidet deine Lehrkraft.",
      },
    ],
    faqs: [
      {
        q: "Was, wenn die Prüfung 50% zählt?",
        a: "Dann ist die Hälfte der Note offen und die Prüfung hat großen Einfluss. Bei 85% aktuell und Ziel 90% bräuchtest du (90 − 42,5) ÷ 0,50 = 95%. Je schwerer die Prüfung wiegt, desto näher liegt die nötige Note am Ziel.",
      },
      {
        q: "Gilt das auch für eine Abschlussarbeit?",
        a: "Ja. Die Formel nutzt nur die Gewichtung der offenen Leistung, nicht ihre Form. Trage das Gewicht der Arbeit im Feld für die Abschlussprüfung ein.",
      },
      {
        q: "Warum weicht das Ergebnis vom Schulportal ab?",
        a: "Portale runden einzelne Aufgaben, wenden Kategorieregeln an und manchmal eine Kurve an. Dieser Rechner nutzt deine eingegebenen Prozente. Prüfe, ob eine Kategorie gewichtet ist oder eine Note gestrichen wurde.",
      },
    ],
  },

  "weighted-grade-calculator": {
    name: "Rechner für gewichtete Noten",
    short: "Kombiniere Hausaufgaben, Tests und Prüfungen nach ihrer Gewichtung.",
    title: "Rechner für gewichtete Noten — Kursnote nach Kategorien",
    description:
      "Lege Kategorien und Gewichtungen an und gib deinen Schnitt ein, um die gewichtete Gesamtnote und den Beitrag jeder Kategorie zu sehen.",
    h1: "Rechner für gewichtete Noten",
    lede: "Fasse Hausaufgaben, Tests und Prüfungen zu einer Note zusammen — und sieh, welche Kategorie sie hebt oder drückt.",
    steps: [
      "Benenne die Kategorien aus dem Lehrplan (Hausaufgaben, Tests, Prüfung).",
      "Trage die Gewichtung jeder Kategorie in Prozent ein.",
      "Gib deinen aktuellen Schnitt in dieser Kategorie ein.",
      "Klicke auf Berechnen für die Gesamtnote und den Beitrag jeder Kategorie.",
    ],
    formula:
      "Gewichtete Note = Σ (Gewichtung × Kategorienote) ÷ 100\n\nJede Kategorie trägt Gewichtung × Note ÷ 100 Punkte bei. Ergeben die Gewichtungen nicht 100%, wird das Ergebnis auf die eingegebene Gesamtgewichtung normalisiert.",
    example:
      "Hausaufgaben 20% bei 92, Tests 20% bei 88, Prüfungen 35% bei 84 und Finale 25% bei 90 ergeben 18,4 + 17,6 + 29,4 + 22,5 = 87,9%. Die Hausaufgaben sind deine stärkste Kategorie, aber die Prüfungen wiegen 35% — ein Punkt dort zählt fast doppelt so viel.",
    sections: [
      {
        h: "So funktionieren gewichtete Noten",
        p: "Jede Kategorie bekommt einen Anteil an der Endnote. Statt alle Ergebnisse gleich zu mitteln, entscheidet die Gewichtung, wie stark etwas zählt. 95% in einer 10%-Kategorie bringen 9,5 Punkte, 80% in einer 40%-Kategorie bringen 32. Deshalb kann ein Test mehr zählen als ein ganzes Quartal Hausaufgaben.",
      },
      {
        h: "Wenn die Gewichtungen nicht 100% ergeben",
        p: "Manche Lehrpläne lassen eine Kategorie ungewichtet oder ergänzen später Mitarbeit. Der Rechner warnt dich und zeigt ein normalisiertes Ergebnis, damit du eine brauchbare Schätzung bekommst.",
      },
    ],
    faqs: [
      {
        q: "Kann ich Punkte statt Prozent nutzen?",
        a: "Rechne zuerst in Prozent um: erreichte Punkte ÷ mögliche Punkte × 100. 180 von 200 sind 90%. Trage 90 als Kategorienote ein.",
      },
      {
        q: "Soll ich eine noch unbewertete Kategorie einbeziehen?",
        a: "Lass sie weg, um deinen aktuellen Stand zu sehen, oder nutze eine Schätzung für eine Prognose. Die Gesamtgewichtung zeigt, wie viel noch offen ist.",
      },
    ],
  },

  "gpa-calculator": {
    name: "GPA-Rechner",
    short: "Berechne aus Kursnoten und Credits deinen Notendurchschnitt.",
    title: "GPA-Rechner — Notendurchschnitt nach Credits berechnen",
    description:
      "Gib Kursnoten und Credits ein und berechne deinen creditgewichteten GPA auf 4,0-, 4,3- oder 5,0-Skala, mit editierbaren Notenpunkten.",
    h1: "GPA-Rechner",
    lede: "Füge deine Kurse hinzu, wähle die Skala deiner Schule und erhalte einen creditgewichteten GPA.",
    steps: [
      "Wähle die Notenskala deiner Schule oder bearbeite die Punkte.",
      "Füge jeden Kurs hinzu und wähle die erreichte Note.",
      "Trage die Credits jedes Kurses ein.",
      "Klicke auf Berechnen für GPA, Credits und Qualitätspunkte.",
    ],
    formula:
      "GPA = Σ (Notenpunkte × Credits) ÷ Σ Credits\n\nEin dreistelliges A (4,0) bringt 12 Qualitätspunkte, ein dreistelliges B (3,0) bringt 9. Die Summe geteilt durch alle Credits ergibt den GPA.",
    example:
      "Vier Kurse: A in 3 Credits (12), B+ in 4 Credits (13,2), A− in 3 Credits (11,1), B in 2 Credits (6). Zusammen 42,3 Punkte auf 12 Credits — GPA 3,53.",
    sections: [
      {
        h: "So wird der GPA berechnet",
        p: "Der GPA ist ein gewichteter Durchschnitt der Notenpunkte, gewichtet nach Credits. Ein Kurs mit vielen Wochenstunden bringt meist mehr Credits als ein leichtes Wahlfach und bewegt deinen GPA stärker.",
      },
      {
        h: "Warum Schulen unterschiedlich rechnen",
        p: "Manche nutzen eine 4,0-Skala, auf der A+ weiterhin 4,0 ist, andere geben 4,3, und viele High Schools arbeiten mit 5,0 für Leistungskurse. Manche Schulen ignorieren Plus und Minus. Nutze die editierbare Tabelle, damit das Ergebnis zur offiziellen Regel passt.",
      },
    ],
    faqs: [
      {
        q: "Zählen durchgefallene Kurse?",
        a: "Meist ja, mit null Punkten, aber vollen Credits — deshalb schadet ein F so stark. Manche Schulen schließen Wiederholungen aus. Trage die Note ein, die im Zeugnis steht.",
      },
      {
        q: "Kann mein GPA über 4,0 liegen?",
        a: "Nur auf einer gewichteten Skala oder wenn A+ 4,3 ergibt. Auf einer ungewichteten 4,0-Skala ist 4,0 das Maximum.",
      },
    ],
  },

  "semester-gpa-calculator": {
    name: "Semester-GPA-Rechner",
    short: "Berechne den GPA eines Semesters Fach für Fach.",
    title: "Semester-GPA-Rechner — Notendurchschnitt des Semesters",
    description:
      "Berechne den GPA für ein Semester. Füge jedes Fach mit Note und Credits hinzu und sieh die Aufschlüsselung Fach für Fach.",
    h1: "Semester-GPA-Rechner",
    lede: "Berechne den GPA eines Semesters, Fach für Fach, mit derselben creditgewichteten Formel.",
    steps: [
      "Wähle die Notenskala deiner Schule.",
      "Füge alle Fächer des Semesters hinzu.",
      "Trage Note und Credits jedes Fachs ein.",
      "Klicke auf Berechnen für den Semester-GPA.",
    ],
    formula: "Semester-GPA = Σ (Notenpunkte × Credits) ÷ Σ Credits dieses Semesters",
    example:
      "Fünf Fächer mit 3, 4, 3, 3 und 2 Credits und den Noten A, B, A−, C+ und B ergeben 12, 12, 11,1, 6,9 und 6 Punkte — 48 auf 15 Credits, Semester-GPA 3,20.",
    sections: [
      {
        h: "Semester-GPA und kumulierter GPA",
        p: "Der Semester-GPA deckt einen Zeitraum ab, der kumulierte GPA alle bisherigen. Ein starkes Semester hebt den kumulierten GPA, aber der Effekt schrumpft mit wachsenden Credits: 15 Credits bewegen ein Zeugnis mit 90 Credits kaum.",
      },
      {
        h: "Kurs abgeben? Frist prüfen",
        p: "Ein abgegebener Kurs hinterlässt meist keine Note, kann aber als Rücktritt erscheinen. Beides ändert den GPA normalerweise nicht, ein Rücktritt kann jedoch BAföG oder den Vollzeitstatus betreffen.",
      },
    ],
    faqs: [
      {
        q: "Soll ich laufende Kurse einbeziehen?",
        a: "Ja, mit erwarteten Noten als Prognose. Das Ergebnis ist eine Schätzung, kein offizieller GPA.",
      },
      {
        q: "Was, wenn die Fächer unterschiedlich viele Credits haben?",
        a: "Genau dafür ist dieser Rechner da: jedes Fach wird nach Credits gewichtet, ein 4-Credit-Kurs zählt also mehr als ein 2-Credit-Kurs.",
      },
    ],
  },

  "grade-percentage-calculator": {
    name: "Prozent-Noten-Rechner",
    short: "Rechne erreichte Punkte in Prozent und Notenstufe um.",
    title: "Prozent-Noten-Rechner — Punkte in Prozent und Notenstufe",
    description:
      "Gib erreichte und mögliche Punkte ein und erhalte den genauen Prozentsatz plus Notenstufe nach dem Barème deiner Schule.",
    h1: "Prozent-Noten-Rechner",
    lede: "Verwandle jede Punktzahl in Prozent und sieh, welcher Notenstufe sie entspricht.",
    steps: [
      "Trage die erreichten Punkte ein.",
      "Trage die möglichen Punkte ein.",
      "Klicke auf Berechnen für den Prozentsatz.",
      "Öffne die Notenskala, um die Grenzen deiner Schule anzupassen.",
    ],
    formula: "Prozent = (erreichte Punkte ÷ mögliche Punkte) × 100",
    example: "42 von 50 sind 42 ÷ 50 × 100 = 84%. Auf einer Skala mit 83–86 als B ist das ein B.",
    sections: [
      {
        h: "Warum Prozent und Notenstufe abweichen",
        p: "Der Prozentsatz ist objektiv: 84% sind 84%. Die Notenstufe hängt von der Skala deiner Schule ab. Eine Schule nennt 84% B, eine andere B+, eine dritte rundet auf 85 und nennt es B+. Der Prozentsatz ist die Tatsache, die Stufe die Regel.",
      },
      {
        h: "Runden entscheidet mit",
        p: "89,5% können je nach Regel eine A− oder ein B+ werden. Behalte die Nachkommastellen bis zum Schluss und wende die Rundungsregel nur einmal an.",
      },
    ],
    faqs: [
      {
        q: "Kann ich Zusatzpunkte einrechnen?",
        a: "Ja. Addiere sie zu den erreichten Punkten. Werden sie stattdessen zur möglichen Punktzahl addiert, erhöhe diese.",
      },
      {
        q: "Wie bekomme ich die Note einer einzelnen Aufgabe?",
        a: "Nutze erreichte und mögliche Punkte dieser Aufgabe. Für den ganzen Kurs nimm den Rechner für die aktuelle Note oder für gewichtete Noten.",
      },
    ],
  },

  "exam-score-calculator": {
    name: "Prüfungsergebnis-Rechner",
    short: "Berechne das Prüfungsergebnis aus richtigen und falschen Antworten.",
    title: "Prüfungsergebnis-Rechner — Punkte aus Antworten berechnen",
    description:
      "Gib Anzahl der Aufgaben, richtige Antworten und einen möglichen Abzug ein und erhalte sofort Prozent und Notenstufe.",
    h1: "Prüfungsergebnis-Rechner",
    lede: "Berechne das Ergebnis aus der Zahl richtiger Antworten — auch bei Abzug für falsche Antworten.",
    steps: [
      "Trage die Gesamtzahl der Aufgaben ein.",
      "Trage richtige und falsche Antworten ein.",
      "Falls es Abzüge gibt, gib den Abzug pro Fehler an (0,25 ist üblich).",
      "Klicke auf Berechnen für dein Prüfungsergebnis.",
    ],
    formula: "Ergebnis = (richtig − Abzug × falsch) ÷ Gesamtzahl × 100\n\nOhne Abzug gilt einfach richtig ÷ Gesamtzahl × 100.",
    example:
      "40 Aufgaben, 34 richtig, 6 falsch und 0,25 Abzug: (34 − 1,5) ÷ 40 × 100 = 81,25%. Ohne Abzug wären es 85%.",
    sections: [
      {
        h: "Warum manche Tests Punkte abziehen",
        p: "Multiple-Choice-Tests mit vier oder fünf Optionen ziehen oft einen Bruchteil ab, damit Raten sich nicht lohnt. Die Viertelpunkt-Regel ist am verbreitetsten: vier Fehler heben eine richtige Antwort auf.",
      },
      {
        h: "Leere Antworten sind keine Fehler",
        p: "Zähle leere Antworten weder als richtig noch als falsch. Sie bringen null Punkte, lösen aber keinen Abzug aus.",
      },
    ],
    faqs: [
      {
        q: "Wie rechne ich einen Test mit Punkten statt Aufgaben?",
        a: "Nutze den Prozent-Noten-Rechner mit erreichten und möglichen Punkten. Bei gleichem Punktwert pro Aufgabe ist die Rechnung identisch.",
      },
      {
        q: "Welche Note brauche ich zum Bestehen?",
        a: "Das variiert je nach Schule und Fach zwischen 60%, 65% und 70%. Prüfe deinen Lehrplan.",
      },
    ],
  },

  "current-grade-calculator": {
    name: "Aktuelle-Note-Rechner",
    short: "Sieh genau, wo du mit den bereits bewerteten Leistungen stehst.",
    title: "Aktuelle-Note-Rechner — Wie ist meine Note gerade jetzt?",
    description:
      "Füge jede bewertete Leistung mit erreichten und möglichen Punkten hinzu und sieh deinen aktuellen Prozentsatz und die Notenstufe.",
    h1: "Aktuelle-Note-Rechner",
    lede: "Trage die bereits bewerteten Leistungen ein und sieh deine Note im Kurs heute.",
    steps: [
      "Liste jede bewertete Leistung auf: Test, Aufsatz, Prüfung.",
      "Trage erreichte und mögliche Punkte ein.",
      "Füge so viele Zeilen hinzu, wie du brauchst.",
      "Klicke auf Berechnen für Prozent und Notenstufe.",
    ],
    formula: "Aktuelle Note = (erreichte Punkte gesamt ÷ mögliche Punkte gesamt) × 100",
    example:
      "Test 18/20, Aufsatz 42/50 und Prüfung 76/100 ergeben 136 von 170 Punkten, also 80%. Der Durchschnitt der Prozentsätze (90, 84, 76) wäre 83,3% — die Punktmethode nutzen die meisten Kurse.",
    sections: [
      {
        h: "Punkte oder Gewichtung?",
        p: "Dieser Rechner arbeitet mit Punkten, ideal wenn jede Aufgabe eine Punktzahl hat. Gewichtet der Lehrplan Kategorien (Hausaufgaben 20%, Tests 40%), nutze den Rechner für gewichtete Noten — die Ergebnisse unterscheiden sich.",
      },
      {
        h: "Was nicht enthalten ist",
        p: "Nur die eingetragenen Leistungen zählen. Offene Aufgaben und die Abschlussprüfung fehlen, deine Note kann sich also noch deutlich bewegen.",
      },
    ],
    faqs: [
      {
        q: "Warum ist meine Note höher als im Portal?",
        a: "Portale enthalten oft eine Null für eine fehlende Aufgabe oder gewichten Kategorien anders. Trage die fehlende Leistung mit 0 Punkten ein.",
      },
      {
        q: "Kann ich damit meine Endnote prognostizieren?",
        a: "Nutze sie für den aktuellen Stand und gehe dann mit dem Gewicht der Abschlussprüfung in den Endnoten-Rechner.",
      },
    ],
  },

  "attendance-calculator": {
    name: "Anwesenheits-Rechner",
    short: "Verfolge deine Anwesenheitsquote und wie oft du noch fehlen darfst.",
    title: "Anwesenheits-Rechner — Quote und erlaubte Fehlstunden",
    description:
      "Berechne deine Anwesenheitsquote aus besuchten und stattgefundenen Stunden und sieh, wie oft du noch fehlen darfst.",
    h1: "Anwesenheits-Rechner",
    lede: "Sieh deine Anwesenheitsquote und wie viel Spielraum dir bis zum Minimum bleibt.",
    steps: [
      "Trage die besuchten Stunden ein.",
      "Trage die stattgefundenen Stunden ein.",
      "Gib die Mindestanwesenheit deiner Schule in Prozent an.",
      "Klicke auf Berechnen für Quote und erlaubte Fehlstunden.",
    ],
    formula:
      "Anwesenheit = (besuchte Stunden ÷ stattgefundene Stunden) × 100\n\nErlaubte Fehlstunden bei Ziel T% = ⌊Stunden × (1 − T ÷ 100)⌋",
    example:
      "34 von 40 Stunden sind 85%. Bei 90% Pflicht sind ⌊40 × 0,10⌋ = 4 Fehlstunden erlaubt, du hast 6 — also zwei zu viel.",
    sections: [
      {
        h: "So wird die Quote berechnet",
        p: "Meist ist es das Verhältnis von besuchten zu stattgefundenen Stunden. Manche Schulen zählen Verspätungen anteilig, andere nur unentschuldigte Fehlzeiten. Der Rechner nutzt deine Zahlen — passe sie an die Regeln deiner Schule an.",
      },
      {
        h: "Warum sich die Zahl ständig ändert",
        p: "Jede besuchte Stunde erhöht Zähler und Nenner und zieht die Quote Richtung 100%. Fehlen erhöht nur den Nenner, deshalb schmerzt eine Stunde spät im Semester weniger — nahe einer Grenze kann sie aber trotzdem die Zulassung kosten.",
      },
    ],
    faqs: [
      {
        q: "Beeinflusst Anwesenheit meine Note?",
        a: "Das hängt von Schule und Fach ab. Manche Kurse bewerten Mitarbeit, andere verlangen eine Mindestanwesenheit für die Prüfungsteilnahme.",
      },
      {
        q: "Wie oft darf ich insgesamt fehlen?",
        a: "Bei 90% Pflicht bis zu 10% der stattgefundenen Stunden. Der Rechner zeigt die genaue, abgerundete Zahl.",
      },
    ],
  },

  "required-assignment-score-calculator": {
    name: "Nötige Note für offene Leistung",
    short: "Die Note, die du in den restlichen Leistungen für dein Ziel brauchst.",
    title: "Nötige Note für offene Leistung — Was brauche ich noch?",
    description:
      "Gib aktuelle Note, Gewichtung der offenen Leistungen und Zielnote ein und sieh, welche Note du in den nächsten Arbeiten brauchst.",
    h1: "Nötige Note für offene Leistung",
    lede: "Berechne die Note, die du in dem brauchst, was noch kommt: Projekt, Hausarbeit, Test oder Rest des Kurses.",
    steps: [
      "Trage deine aktuelle Kursnote ein.",
      "Trage die Gewichtung der offenen Leistungen ein.",
      "Trage deine Zielnote ein.",
      "Klicke auf Berechnen für die nötige Note.",
    ],
    formula: "Nötige Note = (Zielnote − aktuelle Note × (1 − offenes Gewicht)) ÷ offenes Gewicht",
    example:
      "Du stehst bei 82%, das Projekt zählt 25% und du willst 88%: (88 − 82 × 0,75) ÷ 0,25 = 106%. Das Projekt allein reicht nicht — senke das Ziel oder verbessere eine andere Kategorie.",
    sections: [
      {
        h: "Gleiche Formel, andere Frage",
        p: "Es ist die Endnoten-Formel für beliebige offene Leistungen. Nur die Bezeichnung ändert sich: statt des Prüfungsgewichts trägst du das Gewicht dessen ein, was noch bewertet wird.",
      },
      {
        h: "Wenn die Antwort unmöglich ist",
        p: "Über 100% bedeutet: diese eine Leistung kann dich nicht zum Ziel bringen. Prüfe, ob andere Kategorien sich noch verbessern können oder ob es Zusatzleistungen gibt.",
      },
    ],
    faqs: [
      {
        q: "Was, wenn mehrere Arbeiten offen sind?",
        a: "Addiere ihre Gewichtungen und trage die Summe ein. Das Ergebnis ist der Durchschnitt, den du über alle brauchst.",
      },
      {
        q: "Ist bereits Bewertetes enthalten?",
        a: "Ja, deine aktuelle Note spiegelt es. Ins Gewicht kommt nur, was noch bewertet wird.",
      },
    ],
  },

  "percentage-calculator": {
    name: "Prozentrechner",
    short: "Prozent von einer Zahl, Anteil zweier Werte und prozentuale Veränderung.",
    title: "Prozentrechner — Prozentwert, Anteil und Veränderung",
    description:
      "Prozentrechner mit drei Modi: Prozent von einer Zahl, ein Wert als Prozent eines anderen und prozentuale Zu- oder Abnahme.",
    h1: "Prozentrechner",
    lede: "Drei alltägliche Prozentfragen, exakt beantwortet.",
    steps: [
      "Wähle die Frage: Prozentwert, Anteil oder Veränderung.",
      "Trage die beiden Zahlen ein.",
      "Klicke auf Berechnen — das Ergebnis erscheint mit Rechenweg.",
    ],
    formula:
      "Prozent von einer Zahl: (Prozent ÷ 100) × Wert\nAnteil: (Teil ÷ Ganzes) × 100\nVeränderung: ((neu − alt) ÷ |alt|) × 100",
    example: "25% von 80 sind 0,25 × 80 = 20. 20 von 80 sind 25%. Von 80 auf 96 sind ((96 − 80) ÷ 80) × 100 = 20%.",
    sections: [
      {
        h: "Prozentpunkte und Prozent",
        p: "Von 80% auf 90% ist ein Plus von 10 Prozentpunkten, aber eine Steigerung um 12,5%. Prüfungsordnungen und Nachrichten vermischen beides — achte darauf, was gemeint ist.",
      },
      {
        h: "Wo Schüler es am häufigsten brauchen",
        p: "Um zu sehen, wie stark eine Kategorie zur Note beiträgt, wie sehr sich ein Ergebnis verbessert hat oder wie viel Rabatt ein Buch hat. Der Anteilsmodus ist dieselbe Rechnung wie die Prozentnote.",
      },
    ],
    faqs: [
      {
        q: "Wie berechne ich eine Abnahme?",
        a: "Nutze den Veränderungsmodus mit der größeren Zahl zuerst. Von 96 auf 80 ergibt −16,7%, also eine Abnahme um 16,7%.",
      },
      {
        q: "Was, wenn der Ausgangswert null ist?",
        a: "Eine prozentuale Veränderung ab null ist nicht definiert, weil man nicht durch null teilen kann. Der Rechner zeigt dann kein Ergebnis.",
      },
    ],
  },

  "cumulative-gpa-calculator": {
    name: "Kumulierter-GPA-Rechner",
    short: "Verbinde deinen bisherigen GPA mit einem neuen Semester.",
    title: "Kumulierter-GPA-Rechner — GPA mit neuem Semester kombinieren",
    description:
      "Kombiniere bisherigen GPA und Credits mit denen eines neuen Semesters und sieh deinen kumulierten GPA, bevor die Noten offiziell sind.",
    h1: "Kumulierter-GPA-Rechner",
    lede: "Sieh, wie dein Gesamt-GPA nach diesem Semester aussieht — vor dem offiziellen Zeugnis.",
    steps: [
      "Trage deinen aktuellen kumulierten GPA ein.",
      "Trage die Credits hinter diesem GPA ein.",
      "Trage den erwarteten GPA dieses Semesters und seine Credits ein.",
      "Klicke auf Berechnen für den neuen kumulierten GPA.",
    ],
    formula: "Neuer kumulierter GPA = (GPA₁ × Credits₁ + GPA₂ × Credits₂) ÷ (Credits₁ + Credits₂)",
    example:
      "3,40 GPA auf 60 Credits plus 3,80 aus 15 Credits ergeben (204 + 57) ÷ 75 = 3,48. Das starke Semester hebt den Schnitt nur um 0,08, weil 60 alte Credits 15 neue überwiegen.",
    sections: [
      {
        h: "Warum alte Credits dominieren",
        p: "Der kumulierte GPA mittelt alle Credits. Je mehr du hast, desto schwerer bewegt er sich. Deshalb verfolgt ein schwaches Semester früh Studierende länger als ein starkes später.",
      },
      {
        h: "Nutze Qualitätspunkte, wenn vorhanden",
        p: "Zeigt dein Zeugnis Qualitätspunkte und versuchte Credits, ist die Rechnung exakt. Kennst du nur den GPA, liefert diese Formel dasselbe Ergebnis.",
      },
    ],
    faqs: [
      {
        q: "Ersetzt das den offiziellen GPA?",
        a: "Nein. Es ist eine Prognose mit deinen Zahlen. Deine Hochschule wendet eigene Regeln für Wiederholungen, Anrechnungen und Rundung an.",
      },
      {
        q: "Welche Credits nehme ich für das Semester?",
        a: "Die eingeschriebenen Credits, nicht die Zahl der Kurse. Ein Vollzeitsemester liegt meist bei 12 bis 18 Credits.",
      },
    ],
  },

  "grade-point-converter": {
    name: "Notenpunkte-Umrechner",
    short: "Rechne zwischen Notenstufen, Prozenten und Notenpunkten um.",
    title: "Notenpunkte-Umrechner — Stufen, Prozente und Punkte",
    description:
      "Rechne eine Notenstufe in Punkte, einen Prozentsatz in eine Stufe oder Punkte zurück in eine Stufe um — mit editierbarer Skala.",
    h1: "Notenpunkte-Umrechner",
    lede: "Wechsle zwischen Stufen, Prozenten und Punkten, ohne die Skala deiner Schule zu raten.",
    steps: [
      "Wähle die Richtung der Umrechnung.",
      "Trage Stufe, Prozent oder Punkte ein.",
      "Öffne die Skala, um Grenzen und Punkte anzupassen.",
      "Die Umrechnung aktualisiert sich mit der Skala.",
    ],
    formula:
      "Notenpunkte stammen aus der Skala deiner Schule, nicht aus einer allgemeinen Formel. Prozente werden über die Mindestprozente je Stufe zugeordnet.",
    example:
      "Auf einer US-Standardskala ist B+ 3,3 Punkte und umfasst 87–89%. Auf einer gewichteten 5,0-Skala sind es 4,3 Punkte — gleiche Stufe, andere Punkte.",
    sections: [
      {
        h: "Es gibt keine allgemeine Umrechnung",
        p: "Ein Prozentwert ist überall gleich, aber was als A gilt, schwankt zwischen 90% und 93%, und Punkte reichen von 4,0 bis 5,0. Nutze die editierbare Tabelle passend zur Schulordnung.",
      },
      {
        h: "Warum A+ oft 4,0 bleibt",
        p: "Viele Hochschulen deckeln bei 4,0 und behandeln A+ wie A. Andere geben 4,3. Beides ist zulässig — es sind unterschiedliche Regeln.",
      },
    ],
    faqs: [
      {
        q: "Wie rechne ich Prozent in einen 4,0-GPA um?",
        a: "Suche die Stufe, die deine Schule diesem Prozentwert zuordnet, und lies die Punkte ab. Eine direkte Formel gibt es nicht, weil die Zuordnung eine Regel ist.",
      },
      {
        q: "Kann ich meine Skala speichern?",
        a: "Ja. Die bearbeitete Skala wird in deinem Browser gespeichert und von den GPA-, Prozent- und Umrechnungsrechnern genutzt.",
      },
    ],
  },

  "study-time-calculator": {
    name: "Lernzeit-Rechner",
    short: "Plane, wie viel Lernzeit du vor einer Prüfung brauchst.",
    title: "Lernzeit-Rechner — Wie viele Stunden muss ich lernen?",
    description:
      "Schätze die gesamte Lernzeit und sieh, wie viele Minuten pro Tag und wie viele Lerneinheiten bis zur Prüfung nötig sind.",
    h1: "Lernzeit-Rechner",
    lede: "Mach aus deiner Themenliste einen realistischen Tagesplan vor der Prüfung.",
    steps: [
      "Trage ein, wie viele Themen oder Kapitel du abdecken musst.",
      "Schätze die Minuten pro Thema.",
      "Trage die Tage bis zur Prüfung ein.",
      "Ergänze Einheitenlänge und Einheiten pro Woche.",
    ],
    formula:
      "Gesamtzeit = Themen × Minuten pro Thema\nPro Tag = Gesamtzeit ÷ Tage bis zur Prüfung\nEinheiten = ⌈Gesamtzeit ÷ Einheitenlänge⌉",
    example:
      "12 Themen à 25 Minuten sind 300 Minuten, also 5 Stunden. Bei 7 Tagen sind das etwa 43 Minuten täglich — zwei Pomodoro-Einheiten mit kurzer Pause.",
    sections: [
      {
        h: "Aktives Lernen schlägt Nachlesen",
        p: "Ein realistischer Plan lässt Raum zum Abrufen: Buch schließen, aufschreiben, was du erinnerst, dann prüfen. 25 Minuten Selbsttest bringen meist mehr als eine Stunde Markieren.",
      },
      {
        h: "Plane Puffer ein",
        p: "Plane, einen Tag früher fertig zu sein. Zeitpläne verrutschen, und der letzte Abend vor einer Prüfung ist für eine leichte Wiederholung besser als für neuen Stoff.",
      },
    ],
    faqs: [
      {
        q: "Wie lang sollte eine Lerneinheit sein?",
        a: "Die meisten lernen am besten in Blöcken von 25 bis 50 Minuten mit 5 bis 10 Minuten Pause. Längere Einheiten funktionieren mit echten Pausen und Abwechslung.",
      },
      {
        q: "Was, wenn ich weniger Zeit habe?",
        a: "Priorisiere die wahrscheinlichsten und die am schlechtesten verstandenen Themen. Der Rechner zeigt die ehrliche Gesamtzeit, damit du entscheiden kannst, was wegfällt.",
      },
    ],
  },

  "study-timer": {
    name: "Lerntimer",
    short: "Ein Pomodoro-Timer mit einstellbaren Lern- und Pausenzeiten.",
    title: "Lerntimer — Kostenloser Pomodoro-Timer zum Lernen",
    description:
      "Kostenloser Pomodoro-Lerntimer mit einstellbaren Fokus- und Pausenzeiten, Rundenzähler und optionalem Ton. Ohne Konto, ohne Installation.",
    h1: "Lerntimer",
    lede: "Ein Fokus-Timer im Browser: Zeiten wählen, starten und die Zeit laufen lassen.",
    steps: [
      "Stelle die Lernzeit ein — 25 Minuten ist der klassische Pomodoro.",
      "Stelle eine kurze Pause ein, meist 5 Minuten.",
      "Klicke auf Start und lerne, bis der Timer endet.",
      "Nimm die Pause und starte die nächste Runde.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "So funktioniert die Pomodoro-Technik",
        p: "Du arbeitest in kurzen, festen Blöcken und machst dazwischen Pause. Das feste Ende macht das Anfangen leichter, die Pause hält die Aufmerksamkeit frisch. Nach vier Runden folgt eine längere Pause von 15 bis 30 Minuten.",
      },
      {
        h: "Passe den Timer an dich an",
        p: "Sind 25 Minuten zu kurz, probiere 50 mit 10 Minuten Pause. Verlierst du oft den Fokus, geh auf 15. Die richtige Länge ist die, die du fünfmal ohne Widerwillen wiederholst.",
      },
    ],
    faqs: [
      {
        q: "Läuft der Timer weiter, wenn ich den Tab schließe?",
        a: "Nein. Der Timer läuft auf der Seite, also lass den Tab offen. Am Handy hilft es, den Bildschirm anzulassen.",
      },
      {
        q: "Kann ich den Ton ausschalten?",
        a: "Ja, über den Ton-Schalter oben rechts im Timer. Die Änderung gilt sofort.",
      },
    ],
  },

  "study-planner": {
    name: "Lernplaner",
    short: "Plane Aufgaben nach Fach und Datum — auf deinem Gerät gespeichert.",
    title: "Lernplaner — Schulaufgaben nach Fach und Datum organisieren",
    description:
      "Ein einfacher Lernplaner: Aufgaben anlegen, Fach und Datum zuweisen, abhaken und ohne Konto im Browser speichern.",
    h1: "Lernplaner",
    lede: "Eine kurze Liste dessen, was als Nächstes ansteht — nach Fach und Datum sortiert.",
    steps: [
      "Formuliere die Aufgabe konkret, z. B. «Aufgaben zu Kapitel 4 fertigstellen».",
      "Trage das Fach ein, um später filtern zu können.",
      "Setze ein Datum, wenn es eine Frist gibt.",
      "Hake Aufgaben ab — sie bleiben auf diesem Gerät gespeichert.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Kleine Aufgaben werden erledigt",
        p: "«Biologie lernen» ist schwer anzufangen. «Seiten 40–52 lesen und fünf Fragen notieren» ist leicht zu starten und leicht zu beenden. Teile jedes Fach in Aufgaben, die du in einem Durchgang schaffst.",
      },
      {
        h: "Lokal gespeichert, nicht online",
        p: "Dein Planer liegt nur in diesem Browser. Nichts wird hochgeladen und es gibt kein Konto — dafür wandert er nicht auf andere Geräte und überlebt das Löschen der Browserdaten nicht.",
      },
    ],
    faqs: [
      {
        q: "Wo liegen meine Aufgaben?",
        a: "Im lokalen Speicher deines Browsers auf diesem Gerät. Sie werden nie an einen Server gesendet.",
      },
      {
        q: "Funktioniert der Planer am Handy?",
        a: "Ja, auf jeder Bildschirmgröße. Aufgaben werden pro Gerät und Browser getrennt gespeichert.",
      },
    ],
  },

  "exam-countdown": {
    name: "Prüfungs-Countdown",
    short: "Zähle die Tage bis zu jeder Prüfung auf deiner Liste.",
    title: "Prüfungs-Countdown — Tage bis zur nächsten Prüfung",
    description:
      "Trage deine Prüfungstermine ein und sieh, wie viele Tage jeweils bleiben. Countdowns werden im Browser gespeichert, ohne Konto.",
    h1: "Prüfungs-Countdown",
    lede: "Alle Prüfungen auf einer Liste, mit den verbleibenden Tagen direkt sichtbar.",
    steps: [
      "Gib den Namen der Prüfung ein und wähle das Datum.",
      "Füge so viele Prüfungen hinzu, wie du brauchst.",
      "Lies die verbleibenden Tage neben jeder Prüfung.",
      "Lösche eine Prüfung, wenn sie vorbei ist.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Warum ein Countdown hilft",
        p: "Ein Datum im Lehrplan lässt sich leicht ignorieren, eine Zahl verbleibender Tage nicht. «Noch 6 Tage» macht aus einer vagen Absicht einen Plan für heute.",
      },
      {
        h: "Rückwärts vom Termin planen",
        p: "Teile die verbleibenden Tage in Blöcke auf, ein Thema pro Block, und halte den letzten Block für Übungsklausuren frei. Der Lernzeit-Rechner macht daraus Minuten pro Tag.",
      },
    ],
    faqs: [
      {
        q: "Wie werden die Tage gezählt?",
        a: "Der Countdown vergleicht das heutige Datum mit dem Prüfungstermin: morgen ergibt 1 Tag, heute ergibt «Heute».",
      },
      {
        q: "Werden meine Prüfungen gespeichert?",
        a: "Ja, im Browser auf diesem Gerät. Sie werden nirgendwo hochgeladen.",
      },
    ],
  },
};

export default tools;