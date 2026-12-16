export const de = {
  site: {
    name: "CritterCorp",
    description:
      "Selbst gehostete Web-Apps für dich und die Menschen, mit denen du sie teilst. Open Source.",
  },
  apps: {
    leeroy: "Leeroy",
    "budget-budget": "Budget Budget",
    cats: "CATS",
    hampster: "Hampster",
    orly: "Orly",
  },
  nav: {
    apps: "Apps",
    about: "Über",
    github: "GitHub ↗",
    home: "Startseite",
    language: "Sprache",
  },
  home: {
    title: "CritterCorp – Seriöse Software. Fragwürdiges Management.",
    meta: "Selbst gehostete Open-Source-Apps für dich und die Menschen, mit denen du sie teilst: Aufgaben, Budget, Lesezeichen, Medien und Nachrichten.",
    headline: ["Seriöse", "Software.", "Fragwürdiges", "Management."],
    sub: "Open-Source-Apps für dich und die Menschen, mit denen du sie teilst. Gehostet auf deinem eigenen Server.",
    cta: "Zu den Apps",
    alt: "Die Büroküche von CritterCorp. Das Eichhörnchen vom Management steht oben auf der Überschrift und zeigt streng auf die Belegschaft, die sich nicht stören lässt: Das Huhn Leeroy hebt mit offenem Schnabel eine Tasse, der Dachs führt ein Kassenbuch, die Katze CATS lümmelt mit drei Lesezeichen in der Klaue im roten Drehstuhl, der Hamster hebt belehrend den Finger, und die Eule starrt entgeistert in ihre Zeitung.",
    team: "Das Team",
    platform: "Was jede App mitbringt",
    intro:
      "Alle Apps laufen auf derselben Plattform. Deshalb funktionieren die Grundlagen überall gleich, auf Deutsch und auf Englisch.",
    points: [
      {
        title: "Konten mit zweitem Faktor",
        text: "Starke Passwörter, optional ein zweiter Faktor und eine Übersicht deiner Sitzungen.",
      },
      {
        title: "Gemeinsam nutzen",
        text: "Teile deinen Bereich mit anderen, mit Rollen. Neue Leute kommen nur per Einladung dazu.",
      },
      {
        title: "Ein Container, eine Datenbank",
        text: "Jede App braucht nur sich selbst und PostgreSQL. Updates startest du auf der Seite „System“, vorher macht sie ein Datenbank-Backup.",
      },
      {
        title: "Signierte Images",
        text: "Die Images werden in der CI gebaut und per Sigstore signiert. Der Updater installiert nur signierte.",
      },
    ],
  },
  product: {
    cta: "{app} holen",
    heading: "Selbst hosten ist langweilig. Mit Absicht.",
    text: "{app} braucht eine App, eine PostgreSQL-Datenbank und ein „docker compose up“. Updates startest du auf der Seite „System“; vorher macht {app} ein Datenbank-Backup, und installiert werden nur signierte Images.",
  },
  products: {
    leeroy: {
      title: "Leeroy – selbst gehostete Aufgabenverwaltung | CritterCorp",
      meta: "Leeroy ist eine selbst gehostete Aufgabenverwaltung: Bereiche, eigene Typen und Status, Intake ohne Anmeldung, REST-API und MCP-Server. Open Source.",
      summary: "Aufgabenverwaltung, die nur macht, was sie soll.",
      headline: ["Weniger reden.", "Mehr erledigen."],
      sub: "Selbst gehostete Aufgabenverwaltung für alle, die den Punkt längst verstanden haben.",
      alt: "Leeroy rennt davon, mitten aus einer Besprechung, und lässt nur herumfliegende Blätter zurück. Das Eichhörnchen vom Management zeigt neben einem Flipchart streng auf die leere Stelle.",
      features: [
        {
          heading: "Für jede Aufgabe ein Nest.",
          text: "Ordne Arbeit in Bereiche und Unterbereiche, etwa Homelab, Haus oder Backup. Projekte holen Aufgaben aus verschiedenen Bereichen unter ein Ziel, ohne sie aus ihrem Zuhause zu reißen.",
          alt: "Leeroy sortiert begeistert bunte Zettel in drei geflochtene Nester, während Hampster einen einzelnen rosa Zettel nicht loslassen will.",
        },
        {
          heading: "Deine Regeln, dein Ablauf.",
          text: "Lege eigene Aufgabentypen, Status und Gewichtsskalen fest. Ein schneller Fix und ein großes Release bekommen so den Ablauf, den sie verdienen. Ohne Einrichtung geht es auch: Ein neuer Arbeitsbereich bringt brauchbare Typen, Status und Skalen schon mit.",
          alt: "Leeroy drückt einen großen roten Stempel auf ein Ei im Nest, daneben ein Klemmbrett mit zwei abgehakten Zeilen unterschiedlicher Länge. Hinter einer Topfpflanze schaut das Management missmutig zu.",
        },
        {
          heading: "Kein Konto? Kein Problem.",
          text: "Sammle Meldungen über einen öffentlichen Intake-Link, ohne dass sich jemand anmelden muss; sie landen in einem Status, in dem Mitglieder sie sichten. Eine REST-API mit Tokens bindet deine Werkzeuge an, und über den MCP-Server arbeitet dein KI-Assistent mit, innerhalb derselben Grenzen wie das Token.",
          alt: "Papierflieger segeln durchs Fenster, und Leeroy springt mit einem Kescher nach ihnen. CATS zeigt am Fenster mit einer Klaue in den Raum.",
        },
      ],
      portraitAlt:
        "Leeroy, das Huhn mit Visier und rotem Kamm, reißt den Schnabel auf und hält begeistert einen Zettel in der Flügelspitze.",
      why: "Redmine und Jira brauchen zu viel Konfiguration, Plane zu viele Ressourcen für Funktionen, die hier niemand nutzt, Vikunja kann zu wenig, und Todoist besteht auf einer Methode. Leeroy ist ein Container plus PostgreSQL, funktioniert ohne Einrichtung und passt sich an, wo der Ablauf es verlangt. Benannt ist es nach Leeroy Jenkins, der einen Plan hatte, irgendwie.",
      character:
        "Das Huhn hört den ersten umsetzbaren Satz und rennt los, ihn umzusetzen. Der Witz ist, wie begeistert Leeroy darüber ist, eine Aufgabe zu haben.",
    },
    "budget-budget": {
      title: "Budget Budget – selbst gehostetes Umschlag-Budget | CritterCorp",
      meta: "Budget Budget ist selbst gehostetes Umschlag-Budget: jedem Cent einen Job geben, Bankimport über Enable Banking und gemeinsame Budgets. Open Source.",
      summary: "Umschlag-Budget mit automatischem Bankimport.",
      headline: ["Jeder Cent", "hat einen Job."],
      sub: "Selbst gehostetes Umschlag-Budget, das sich wie ein Produkt anfühlt und nicht wie eine Datenbank mit Formular.",
      alt: "Das Management reicht dem Dachs stolz einen Beleg für zwölf Notfall-Croissants. Der Dachs lässt die Augen geschlossen und hebt nur eine Augenbraue.",
      features: [
        {
          heading: "Das Budget zuerst.",
          text: "Das Budget ist der Startbildschirm: Du weist jedem Cent seine Aufgabe zu, schiebst Geld zwischen Kategorien hin und her und setzt Ziele. Konten und Buchungen stehen im Dienst des Budgets, nicht umgekehrt.",
          alt: "Der Dachs verteilt Münzen auf Umschläge mit kleinen Symbolen und betrachtet die letzte Münze in der Pfote. Hampster schiebt hoffnungsvoll eine Schallplatte zum nächsten Umschlag.",
        },
        {
          heading: "Der Import läuft von allein.",
          text: "Budget Budget holt Buchungen über Enable Banking automatisch von deiner Bank, für deine eigenen Konten kostenlos und ohne Dubletten. Einrichten und Erneuern, wenn der Bankzugang abläuft, erledigst du in der App. Wer will, überwacht den Import von außen mit Healthchecks.",
          alt: "Ein Förderband bringt ordentliche Belege direkt ins Kassenbuch, während der Dachs mit geschlossenen Augen Tee trinkt. Eine doppelte Quittung, die das Management einschmuggelt, kippt eine kleine Klappe wieder vom Band.",
        },
        {
          heading: "Ein Budget, mehrere Köpfe.",
          text: "Lade andere in dein Budget ein, mit Rollen, und führe darin mehrere Konten. Konten müssen nicht angebunden sein: Auch manuelle Konten und Buchungen gehören dazu.",
          alt: "Dachs und Hamster beugen sich mit Bleistiften über dasselbe Kassenbuch. Hampster hat eine sehr große Zahl notiert, und der Dachs reißt zum ersten Mal die Augen auf.",
        },
      ],
      portraitAlt:
        "Der Dachs von Budget Budget mit eckiger Brille, geschlossenen Augen und einer hochgezogenen Augenbraue, den Bleistift über dem Kassenbuch.",
      why: "YNAB wurde teuer und verschlechterte bestehende Funktionen; Firefly III kann alles, fühlt sich aber an, als schriebe man Zeilen in eine Datenbank. Budget Budget will YNABs Komfort mit der Offenheit von Firefly III verbinden. Die App ist im täglichen Einsatz.",
      character:
        "Der Dachs hat jedem Cent längst einen Job zugewiesen. Mitten im Trubel trägt eine einzige hochgezogene Augenbraue die ganze Szene.",
    },
    cats: {
      title: "CATS – selbst gehostete Lesezeichenverwaltung | CritterCorp",
      meta: "CATS ist eine schlanke, selbst gehostete Lesezeichenverwaltung: Links per App, Bookmarklet oder Ablage-Link speichern, mit Tags und Suche. Open Source.",
      summary: "Lesezeichen schnell speichern, später sortieren, wiederfinden.",
      headline: ["Deine Lesezeichen", "gehören jetzt CATS."],
      sub: "Schlanke, selbst gehostete Lesezeichenverwaltung mit modernem Layout. Ein Container plus PostgreSQL, mehr nicht.",
      alt: "Das Management reicht der Katze CATS in ihrem roten Drehstuhl einen Zettel mit einem Link wie eine Bittschrift. CATS gewährt eine Audienz, mit einem einzigen langen Blick, die Lesezeichen in der Klaue.",
      features: [
        {
          heading: "Ein Handgriff genügt.",
          text: "Speichere einen Link direkt in der App oder per Bookmarklet aus dem Browser. CATS holt Titel, Beschreibung, Favicon und Vorschaubild der Seite, aber nie eine Kopie der Seite.",
          alt: "CATS schnippt mit der Klaue eine neue Seitenkarte mit Vorschaubild an die Wand voller Karten. In der Ecke hält Hampster einen Laptop mit viel zu vielen offenen Tabs und schaut schuldbewusst.",
        },
        {
          heading: "Einwerfen ohne Anmeldung.",
          text: "Über einen geheimen Ablage-Link kann jeder, der ihn kennt, Links in den Eingang legen, ohne sich anzumelden, aber nichts lesen. Praktisch an Rechnern, an denen dein Passwortmanager nicht griffbereit ist; ein Mitglied gibt jeden Link frei, bevor etwas damit passiert.",
          alt: "Das Management schiebt einen Zettel mit einem Link durch einen Briefschlitz in der Bürotür und sieht sich dabei um. Auf der anderen Seite wartet CATS mit der Metallklaue, um ihn zu prüfen.",
        },
        {
          heading: "Sortieren kann warten.",
          text: "Tags und Kategorien bringen Ordnung, wenn du Zeit dafür hast; die Suche läuft über Titel, Adresse, Beschreibung, Notizen und Tags. Optional ergänzt ein Sprachmodell über eine OpenAI-kompatible API Tags und schlägt Kategorien vor; ohne diese Anbindung verlassen keine Daten den Server.",
          alt: "CATS zieht ohne hinzusehen das richtige Lesezeichen aus einem wilden Stapel, vor farbigen Schubladen. Leeroy wühlt im selben Stapel und findet nur Papier.",
        },
      ],
      portraitAlt:
        "CATS, die Katze mit schmalem gelbem Auge und roter Linse, fächert drei Lesezeichen in ihrer Metallklaue auf.",
      why: "Die Alternativen sind entweder schwer (Karakeep bringt einen Headless-Browser, eine Suchmaschine und KI-Tagging mit) oder nicht selbst gehostet (Raindrop.io). CATS, kurz für Collected Articles, Tabs & Sites, ist ein Container plus PostgreSQL. Standardmäßig ist alles privat; über Sammlungen mit Rollen und Einladungen teilst du es mit dem Haushalt oder einem kleinen Team.",
      character:
        "Die Kapitänin behandelt eine Lesezeichensammlung wie eine eroberte Galaxie. Ein langsamer Blick genügt, um Management zurück auf den Flur zu schicken.",
    },
    hampster: {
      title: "Hampster – selbst gehostete Medienverwaltung | CritterCorp",
      meta: "Hampster ist eine selbst gehostete Medienverwaltung für den Haushalt: Bücher, Filme und Platten per Kamera erfassen, dazu eine Wunschliste. Open Source.",
      summary: "Bücher, Filme und Platten per Kamera erfassen.",
      headline: ["Hamstern", "mit System."],
      sub: "Selbst gehostete Medienverwaltung für den Haushalt: Bücher, Filme, Platten und alles, was sonst ins Regal passt.",
      alt: "Hampster hat die Eule vor dem Regal gestellt, den Finger erhoben, eine Platte unterm Arm, und ein Beiheft rollt sich über den Boden. Im Hintergrund schleicht sich Leeroy zur Tür.",
      features: [
        {
          heading: "Barcode in die Kamera halten.",
          text: "Halte Buch, Film oder Platte nacheinander vor die Laptop-Kamera; Hampster erkennt den Barcode und legt den Eintrag an. Was eine Entscheidung braucht, etwa kein oder mehrere Treffer, wartet in einer Warteschlange, statt den nächsten Scan aufzuhalten.",
          alt: "Hampster hält ein Buch vor eine Laptop-Kamera, ein Scanstrahl streift den Barcode. Dahinter wartet geduldig eine Schlange aus Film, Platte und Brettspiel, und der Dachs hebt eine Augenbraue.",
        },
        {
          heading: "Daten kommen aus Quellen.",
          text: "Hampster holt Buchdaten über die ISBN aus externen Quellen. Was du von Hand korrigiert hast, bleibt korrigiert, auch wenn die Quelle erneut gefragt wird.",
          alt: "Aus einer Rohrpost fällt eine fertig ausgefüllte Karteikarte, während eine Schreibmaschine unter einem Tuch verstaubt. Hampster legt schützend die Pfote auf eine selbst korrigierte Karte.",
        },
        {
          heading: "Die Wunschliste.",
          text: "Auf die Wunschliste kommt, was du gern hättest, mit Priorität, Wunschperson und Notiz. Ist es gekauft, wandert es in einem Schritt in die Sammlung.",
          alt: "Hampster hat eine Lücke im Regal, eine Rolle mit Herzchen in der Pfote und ein frisches Paket vor sich. Der Dachs beobachtet das Paket mit dem Kassenbuch unterm Arm.",
        },
      ],
      portraitAlt:
        "Hampster, der Hamster mit runden Backen und eckiger Brille, hebt mitten im Satz den Finger, eine Schallplatte unter dem Arm.",
      why: "Discogs und Goodreads decken je eine Medienart ab, CLZ braucht pro Art eine App und ein Abo, und Delicious Library, das mit der Laptop-Kamera scannte, gibt es nicht mehr. Hampster soll der selbst gehostete Ort für alles sein: eine Sammlung scannen, Daten aus Quellen holen, eine Wunschliste führen. Der Name: „hamstern“ ist deutsch für horten, und der Hampster Dance von 1998 wurde tatsächlich eine Single.",
      character:
        "Eine höfliche Frage zu einem Roman bringt dir eine Führung durch rumänischen Synthwave von 1993 ein. Die Begeisterung ist echt, das Publikum optional.",
      note: "In Planung: der aktuelle Neu- und Gebrauchtwert deiner Sammlung und öffentliche Schaufenster für alles, was zum Verkauf steht.",
    },
    orly: {
      title: "Orly – deine private, selbst gehostete Tageszeitung | CritterCorp",
      meta: "Orly ist deine private, selbst gehostete Tageszeitung: Feeds werden zu Ausgaben am Morgen und am Abend, nach deinen Regeln. Open Source.",
      summary: "Deine private Tageszeitung, morgens und abends.",
      headline: ["Eine Zeitung", "hat ein Ende."],
      sub: "Deine private Tageszeitung, selbst gehostet: eine Ausgabe am Morgen, eine am Abend, nach deinen Regeln.",
      alt: "Orly liest mit weit aufgerissenen Augen die Morgenausgabe, daneben dampft ein Kaffee, und ein kleiner Korrekturzettel schwebt vor den Schnabel. Vom Nachbarstuhl hebt der Dachs eine Augenbraue.",
      features: [
        {
          heading: "Quellen rein, Ausgabe raus.",
          text: "Orly liest deine Feeds (RSS, Atom, JSON Feed) und stellt zu festen Zeiten aus allem Neuen eine Ausgabe zusammen, standardmäßig um 6:30 Uhr und um 18 Uhr, auf Wunsch zu beliebigen Zeiten oder sofort.",
          alt: "Zweigeteilte Szene: bei Sonnenaufgang setzt Orly erschrocken eine Zeitung aus vielen Papierstreifen zusammen, bei Mondschein sitzt dieselbe Eule gelassen mit einer Tasse Tee da. Leeroy bringt begeistert den nächsten Stapel.",
        },
        {
          heading: "Deine Regeln, deine Seite eins.",
          text: "Orly sortiert nach Format (Nachricht, Kolumne, Video-Essay, Comic) und Thema. Du legst fest, wie oft ein Thema vorkommen soll, blendest Themen ganz aus und setzt Kontingente: jeder neue Comic, höchstens eine lange Kolumne, höchstens eine halbe Stunde Video. Was du von Hand festlegst, schlägt jede automatische Erkennung.",
          alt: "Orly schiebt an einem Mischpult Regler für Themen, der Comic-Stapel kommt ganz hinein, eine lange Kolumne, eine Stoppuhr für die Videozeit, ein Stapel Sport fliegt in den Papierkorb. Hampster schleppt eine zweite Kolumne heran, und Orly schüttelt den Kopf.",
        },
        {
          heading: "Gestern bleibt gestern.",
          text: "Eine fertige Ausgabe ist fest: Das Archiv zeigt jede frühere Ausgabe unverändert. Es gibt keinen Zähler für Ungelesenes, und was es nicht in eine Ausgabe geschafft hat, wartet auf die nächste oder fällt weg. Ist eine neue Ausgabe fertig, schickt Orly dir auf Wunsch einen Link, zum Beispiel über ntfy.",
          alt: "Orly lehnt sich mit der zusammengefalteten Zeitung zurück, ausnahmsweise mit ruhigen Augen, neben einem ordentlichen Stapel alter Ausgaben. Das Management platzt mit neuen Blättern herein, und Orly hebt abwehrend die Pfote.",
        },
      ],
      portraitAlt:
        "Orly, die Eule, den Kopf im Nacken, riesige gelbe Augen und die Lesebrille auf der Schnabelspitze, dazu Zeitung und Kaffee.",
      why: "Feedreader zeigen einen endlosen Strom mit Zählern für Ungelesenes. Eine Zeitung dagegen ist ausgewählt, hat ein Ende, und die von gestern bleibt die von gestern. Orly liest deine Quellen und stellt daraus Ausgaben nach deinen Regeln zusammen. Die App wird beim Benutzen weitergebaut: Entscheidungen fallen, wenn der Alltag zeigt, was fehlt.",
      character:
        "Jede Morgenausgabe überrascht die Eule vollständig. Bis zum Abend haben sich die Federn gelegt, und dieselben großen Augen sind wieder wach.",
    },
  },
  about: {
    title: "Über CritterCorp",
    meta: "CritterCorp ist eine Sammlung selbst gehosteter Web-Apps, gebaut von Pascal Greilach für den eigenen Haushalt und die Menschen, mit denen er sie teilt.",
    headline: ["Ein Mensch.", "Sechs Kollegen."],
    intro:
      "CritterCorp ist eine Sammlung selbst gehosteter Web-Apps. Gebaut hat sie Pascal Greilach, allein, für den eigenen Haushalt und die Menschen, mit denen er sie teilt.",
    alt: "Das Management stellt sich stolz vor fünf Schreibtische und zeigt mit dem Daumen auf sich selbst. Hinten steht ein einsamer Schreibtisch mit Tasse und Kopfhörer, und der Dachs hebt eine Augenbraue.",
    why: {
      heading: "Warum selbst gehostet und Open Source",
      text: "Jede App läuft auf deinem eigenen Server. CritterCorp betreibt keinen Dienst für andere: Die Apps als gehosteten Dienst anzubieten ist ausdrücklich kein Ziel. Mehrere Apps gibt es, weil die gehosteten Alternativen zu teuer wurden oder sich nicht selbst betreiben lassen. Damit Selbsthosten unspektakulär bleibt, sind alle Apps gleich gebaut: ein „docker compose up“, Updates mit vorherigem Backup, signierte Images. Der Quellcode ist offen.",
    },
    platform: {
      heading: "Eine Plattform für alle",
      text: "Alle Apps wachsen aus derselben Vorlage, der Plattform von Budget Budget. Sie bringt Konten mit starken Passwörtern und optionalem zweiten Faktor mit, gemeinsame Arbeitsbereiche mit Rollen und Einladungen, ein Docker-Deployment aus einem Container plus PostgreSQL und eine Oberfläche auf Deutsch und Englisch. Updates installierst du auf der Seite „System“, mit Datenbank-Backup davor; die Images sind per Sigstore signiert, und der Updater installiert nur signierte. Jede App nennt den gemeinsamen Arbeitsbereich anders: Arbeitsbereich in Leeroy, Budget in Budget Budget, Sammlung in CATS und Hampster, Zeitung in Orly. Orly ist dabei eine Ein-Personen-Zeitung; das Teilen ist dort ausgeschaltet.",
    },
    cast: "Das Team",
    castIntro: "Fünf Apps, fünf Gesichter, ein Management.",
    manager: "Management",
    managerAlt:
      "Porträt des Eichhörnchens vom Management mit grimmiger Miene, schwarzer Krawatte und ausgestrecktem Zeigefinger.",
    managerText:
      "Das Eichhörnchen setzt einen Termin an, um herauszufinden, warum niemand Zeit zum Arbeiten hat. Alle bekommen einen Vortrag, nur CATS bekommt ein zaghaftes Anklopfen.",
    work: {
      heading: "So wird gearbeitet",
      text: "CritterCorp plant sich mit Leeroy selbst. Jede App hat dort ihren eigenen Bereich, diese Webseite auch, und Projekte holen Aufgaben aus mehreren Bereichen unter ein Ziel. So zeigt die Firma an sich selbst, was die erste App kann.",
    },
    contact: {
      heading: "Kontakt",
      beforeEmail: "Fragen, Lob, Fehler: ",
      afterEmail: ". Den Quellcode findest du bei GitHub in der Organisation CritterCorp-HQ.",
      link: "CritterCorp auf GitHub",
    },
  },
  imprint: {
    bubble: "Das ist eine ernste Angelegenheit.",
    alt: "Das Eichhörnchen vom Management steht mit erhobenem Zeigefinger und finsterer Miene neben der Überschrift und sagt: „Das ist eine ernste Angelegenheit.“",
    title: "Impressum",
    provider: "Angaben gemäß § 5 DDG",
    country: "Deutschland",
    contact: "Kontakt",
    email: "E-Mail",
  },
  privacy: {
    bubble: "Ich wollte Tracking. Ich wurde überstimmt.",
    alt: "Das Eichhörnchen vom Management hält grimmig ein leeres Keksglas und eine unbenutzte Lupe, hinter ihm ein Vorhängeschloss. Aus dem Sessel schaut CATS nur kurz herüber.",
    title: "Datenschutzerklärung",
    controller: "Verantwortlich für die Datenverarbeitung",
  },
  footer: {
    copyright: "© CritterCorp",
    imprint: "Impressum",
    privacy: "Datenschutz",
    source: "Quellcode",
  },
};
