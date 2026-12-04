import type { PageTranslation } from '../../data/types';

/** Deutsch (du): Zoom, Discord und die Anleitung „Mikrofon funktioniert nicht“. */
export const deMore: Record<string, PageTranslation> = {
  'zoom-mic-test': {
    slug: 'mikrofon-test-zoom',
    nav: 'Zoom-Mikrofontest',
    blurb: 'Prüfe dein Mikrofon vor einem Zoom-Meeting und gleiche dann die Zoom-Einstellungen ab.',
    title: 'Zoom-Mikrofontest: Mikrofon vor dem Meeting prüfen',
    description:
      'Teste dein Mikrofon, bevor du Zoom beitrittst. Prüfe hier, ob es funktioniert, und nutze dann Mikrofontest und Audioeinstellungen von Zoom.',
    h1: 'Zoom-Mikrofontest',
    lede: 'Stell sicher, dass dein Mikrofon funktioniert, bevor dein Zoom-Meeting beginnt, ohne Zoom zu öffnen oder einem Anruf beizutreten.',
    introTitle: 'Erst testen, dann Zoom einrichten',
    intro: [
      'Die schnellste Mikrofonprüfung für Zoom hat zwei Teile. Bestätige zuerst hier, dass dein Mikrofon überhaupt funktioniert, und notier dir seinen Namen im Bereich „Dein Mikrofon“. Stell dann sicher, dass Zoom dasselbe Mikrofon verwendet. Die meisten „Man hört mich in Zoom nicht“-Probleme entstehen, weil Zoom ein anderes Gerät abhört als das, in das du sprichst.',
      'Zoom hat auch einen eigenen Test. Öffne in der Desktop-App die Einstellungen, wähl Audio und klick auf Mikrofon testen. Zoom nimmt ein paar Sekunden auf und spielt sie über den ausgewählten Lautsprecher ab.',
    ],
    stepsTitle: 'So testest du dein Mikrofon für Zoom',
    steps: [
      {
        title: 'Starte den Test auf dieser Seite',
        body: 'Klick auf „Mikrofon testen“, sprich und prüfe, ob sich die Anzeige bewegt. Merk dir den im Bereich angezeigten Mikrofonnamen.',
      },
      {
        title: 'Öffne die Audioeinstellungen von Zoom',
        body: 'Klick in der Zoom-Desktop-App auf dein Profilbild, dann auf Einstellungen und Audio. In einem Meeting klickst du auf den Pfeil neben der Schaltfläche Stummschalten und wählst Audioeinstellungen.',
      },
      {
        title: 'Wähl dasselbe Mikrofon aus',
        body: 'Wähl unter Mikrofon das Gerät, das hier funktioniert hat. „Wie System“ folgt dem Standard deines Computers, der sich ändern kann, wenn du ein Headset ansteckst.',
      },
      {
        title: 'Nutze den Mikrofontest von Zoom',
        body: 'Klick auf Mikrofon testen, sprich und hör dir die Wiedergabe an. Lass „Mikrofonlautstärke automatisch anpassen“ eingeschaltet, außer du hast einen Grund, den Pegel von Hand einzustellen.',
      },
      {
        title: 'Tritt einem Testmeeting bei, wenn du sichergehen willst',
        body: 'Geh auf zoom.us/test, um einem privaten Übungsmeeting beizutreten. Zoom führt dich durch einen Lautsprecher- und einen Mikrofontest, bevor dich jemand anderes hören kann.',
      },
    ],
    faqs: [
      {
        q: 'Mein Mikrofon funktioniert hier, aber nicht in Zoom. Warum?',
        a: 'Sehr wahrscheinlich verwendet Zoom ein anderes Mikrofon oder hat keine Berechtigung. Wähl in den Einstellungen unter Audio das richtige Gerät. Öffne auf einem Mac außerdem Systemeinstellungen, Datenschutz & Sicherheit, Mikrofon und prüfe, ob Zoom eingeschaltet ist. Prüfe unter Windows Einstellungen, Datenschutz & Sicherheit, Mikrofon.',
      },
      {
        q: 'Warum sehe ich in Zoom „Audio beitreten“ statt einer Stummschalten-Taste?',
        a: 'Du bist dem Meeting ohne Audioverbindung beigetreten, daher hört dich niemand und du hörst niemanden. Klick auf Audio beitreten und wähl dann Mit Computer-Audio beitreten.',
      },
      {
        q: 'Man sagt mir, ich klinge in Zoom abgehackt oder roboterhaft. Liegt das an meinem Mikrofon?',
        a: 'Nimm hier einen 5-Sekunden-Clip auf. Klingt die Wiedergabe sauber, ist dein Mikrofon in Ordnung und das Problem liegt an deiner Internetverbindung oder der Rauschunterdrückung von Zoom. Stell in den Audioeinstellungen von Zoom die Unterdrückung von Hintergrundgeräuschen auf Niedrig.',
      },
      {
        q: 'Kann ich diesen Test für Zoom im Browser verwenden?',
        a: 'Ja, und er passt dort besonders gut. Der Web-Client von Zoom nutzt denselben Browser-Mikrofonzugriff wie diese Seite. Denk daran, dass die Berechtigung pro Website erteilt wird, du musst das Mikrofon also auch für die Zoom-Seite zulassen.',
      },
      {
        q: 'Was ist der „Originalton“ in Zoom?',
        a: 'Das ist eine Option, die den Großteil der Audioverarbeitung von Zoom abschaltet. Sie ist für Musik oder professionelle Mikrofone in ruhigen Räumen gedacht. Lass sie bei alltäglichen Anrufen aus, damit Zoom Echo und Hintergrundgeräusche entfernen kann.',
      },
    ],
  },

  'discord-mic-test': {
    slug: 'mikrofon-test-discord',
    nav: 'Discord-Mikrofontest',
    blurb: 'Finde heraus, ob das Mikrofonproblem an deiner Hardware oder an den Discord-Einstellungen liegt.',
    title: 'Discord-Mikrofontest: Mikrofon und Spracheinstellungen prüfen',
    description:
      'Teste dein Mikrofon für Discord. Bestätige hier, dass es funktioniert, und korrigiere dann Eingabegerät, Eingabeempfindlichkeit und Push-to-Talk in Discord.',
    h1: 'Discord-Mikrofontest',
    lede: 'Deine Freunde hören dich im Voice-Chat nicht? Prüfe zuerst hier dein Mikrofon und behebe dann die Discord-Einstellung, die im Weg steht.',
    introTitle: 'Liegt es am Mikrofon oder an Discord?',
    intro: [
      'Discord legt mehrere Schichten zwischen dein Mikrofon und deine Freunde: eine Einstellung für das Eingabegerät, ein Empfindlichkeits-Gate, optionales Push-to-Talk und die Rauschunterdrückung. Jede davon kann ein einwandfreies Mikrofon stummschalten. Ein Test hier nimmt Discord aus dem Spiel. Bewegt sich die Anzeige auf dieser Seite, ist deine Hardware in Ordnung, und die Lösung liegt in den Einstellungen unter Sprache & Video in Discord.',
      'Discord hat außerdem eine eingebaute Prüfung. Öffne die Benutzereinstellungen, geh zu Sprache & Video und klick unter Mikrofontest auf Los geht’s. Discord spielt dir deine Stimme ab, bis du es stoppst.',
    ],
    stepsTitle: 'So testest du dein Mikrofon für Discord',
    steps: [
      {
        title: 'Teste dein Mikrofon auf dieser Seite',
        body: 'Klick auf „Mikrofon testen“ und sprich. Merk dir den Mikrofonnamen im Bereich. Bewegt sich hier nichts, liegt das Problem nicht an Discord.',
      },
      {
        title: 'Stell das Eingabegerät in Discord ein',
        body: 'Klick in Discord auf das Zahnrad neben deinem Benutzernamen, dann auf Sprache & Video. Stell Eingabegerät auf das Mikrofon, das hier funktioniert hat. „Standard“ kann auf das falsche verweisen.',
      },
      {
        title: 'Prüfe die Eingabeempfindlichkeit',
        body: 'Schalte bei ausgewählter Sprachaktivierung die automatische Eingabeempfindlichkeit ein oder zieh den Regler so, dass deine normale Sprechstimme im grünen Teil der Leiste landet.',
      },
      {
        title: 'Starte den Mikrofontest von Discord',
        body: 'Klick auf Los geht’s und sprich. Wenn du dich hörst, hören dich auch deine Freunde.',
      },
    ],
    faqs: [
      {
        q: 'Mein Mikrofon funktioniert hier, aber niemand hört mich in Discord. Was soll ich prüfen?',
        a: 'Prüf der Reihe nach vier Dinge: das Eingabegerät unter Sprache & Video, ob du stummgeschaltet oder vom Server stummgeschaltet bist (roter Strich am Mikrofonsymbol), ob Push-to-Talk ohne zugewiesene Taste aktiv ist und ob die Eingabeempfindlichkeit so hoch steht, dass deine Stimme das Gate nie öffnet.',
      },
      {
        q: 'Warum schneidet Discord den Anfang oder das Ende meiner Wörter ab?',
        a: 'Die Schwelle der Eingabeempfindlichkeit ist zu hoch, deshalb zählen leise Silben nicht als Sprache. Zieh den Regler herunter oder schalte die automatische Empfindlichkeit ein. Wenn du die Krisp-Rauschunterdrückung nutzt, probier zum Vergleich, sie auszuschalten.',
      },
      {
        q: 'Funktioniert dieser Test auch für Discord im Browser?',
        a: 'Ja. Discord im Browser nutzt denselben Mikrofonzugriff wie diese Seite. Du musst das Mikrofon für die Discord-Seite separat zulassen, weil Browser die Berechtigung pro Website erteilen.',
      },
      {
        q: 'Warum ist mein Mikrofon in Discord so leise?',
        a: 'Erhöhe die Eingabelautstärke unter Sprache & Video und prüf den Mikrofonpegel in den Sound-Einstellungen deines Systems. Prüf außerdem, ob die automatische Verstärkungsregelung in den Sprachverarbeitungsoptionen von Discord eingeschaltet ist. Nimm hier einen Clip auf, um festzustellen, ob das Mikrofon selbst leise ist.',
      },
      {
        q: 'Warum hören meine Freunde mein Spiel oder meine Lautsprecher über mein Mikrofon?',
        a: 'Dein Mikrofon nimmt deine Lautsprecher auf. Nutze Kopfhörer, lass die Echounterdrückung in Discord eingeschaltet und stell sicher, dass das Eingabegerät kein „Stereomix“ oder Loopback-Gerät ist, das den gesamten Ton deines Computers sendet.',
      },
    ],
  },

  'fix/mic-not-working': {
    slug: 'mikrofon-funktioniert-nicht',
    updated: '2026-12-04',
    nav: 'Mikrofon funktioniert nicht',
    blurb: 'Eine Schritt-für-Schritt-Checkliste für ein Mikrofon, das stumm bleibt.',
    title: 'Mikrofon geht nicht? 5 Lösungen für PC, Headset und Handy',
    description:
      'Mikrofon geht nicht oder funktioniert nicht mehr? Teste es hier und folge 5 Lösungen: Stummschaltung, richtiges Mikrofon, Berechtigungen, Headset und Handy.',
    h1: 'Mikrofon funktioniert nicht: So behebst du es',
    lede: 'Starte den Test unten und arbeite dann die Checkliste ab. Egal ob dein Mikrofon gar nicht geht oder plötzlich nicht mehr funktioniert: Die meisten Fälle sind nach den ersten drei Schritten gelöst.',
    introTitle: 'Finde zuerst heraus, wo das Problem liegt',
    intro: [
      'Ein Mikrofon, das „nicht funktioniert“, arbeitet meist einwandfrei und wird irgendwo unterwegs gestoppt: von einem Stummschalter, einem falsch gewählten Gerät, einer Berechtigung oder einer anderen App. Der Test oben hilft dir, das schnell einzugrenzen.',
      'Startet der Test nicht, sagt dir die angezeigte Meldung, ob das Mikrofon blockiert, nicht vorhanden oder belegt ist. Startet der Test, aber die Anzeige bleibt flach, sieht dein Computer ein Mikrofon und bekommt nur Stille von ihm. Das deutet auf einen Stummschalter, eine Lautstärkeeinstellung oder das falsche Gerät hin.',
    ],
    stepsTitle: 'Ein Mikrofon reparieren, das nicht funktioniert',
    steps: [
      {
        title: 'Prüfe die physische Stummschaltung und die Verbindung',
        body: 'Such nach einer Stummtaste am Headset, am Kabel oder am Mikrofon selbst und nach einer Mikrofon-Stummtaste auf der Tastatur deines Laptops. Zieh das Mikrofon ab und steck es fest wieder an. Probier einen anderen USB-Anschluss. Ein 3,5-mm-Stecker gehört in die Mikrofon- oder Headset-Buchse, nicht in die reine Kopfhörerbuchse.',
      },
      {
        title: 'Wähl das richtige Mikrofon aus',
        body: 'Starte den Test und lies den Gerätenamen im Bereich „Dein Mikrofon“. Ist es nicht das Mikrofon, in das du sprichst, wähl das richtige im Mikrofonmenü oder ändere die Standardeingabe in den Sound-Einstellungen deines Systems.',
      },
      {
        title: 'Dreh die Eingangslautstärke hoch',
        body: 'Öffne unter Windows 11 Einstellungen, System, Sound und klick unter Eingabe auf dein Mikrofon. Öffne auf einem Mac Systemeinstellungen, Ton, Eingabe. Stell sicher, dass die Eingangslautstärke nicht auf null steht.',
      },
      {
        title: 'Prüfe die Berechtigungen im Browser und im System',
        body: 'Klick auf das Symbol links neben der Adressleiste und stell Mikrofon auf Zulassen. Prüf dann im Bereich Mikrofon der Datenschutzeinstellungen, ob dein Betriebssystem deinem Browser die Nutzung des Mikrofons erlaubt.',
      },
      {
        title: 'Schließ andere Apps und starte neu',
        body: 'Beende Zoom, Teams, Discord, Aufnahmesoftware und andere Browser-Tabs, die das Mikrofon belegen könnten. Ändert sich nichts, starte den Browser neu, danach den Computer. Das löst hängende Audiogeräte öfter, als man denkt.',
      },
    ],
    guide: [
      {
        heading: 'Mikrofon wird erkannt, funktioniert aber nicht',
        body: [
          'Zeigt dein Computer das Mikrofon an, aber niemand hört dich, dann wird das Mikrofon erkannt und der Ton geht unterwegs verloren. Fast immer steckt eine dieser drei Ursachen dahinter:',
          '- Lautstärke auf null: Die Eingangslautstärke steht ganz unten oder das Gerät ist in den Sound-Einstellungen deaktiviert.',
          '- Falsche Eingabe: Die App hört auf ein anderes Mikrofon, zum Beispiel das der Webcam statt das des Headsets.',
          '- Berechtigung: Windows oder macOS verbietet dieser App, das Mikrofon zu nutzen.',
          'Ob überhaupt Ton ankommt, siehst du in Sekunden auf der Seite [Funktioniert mein Mikrofon?](/is-my-mic-working): Bewegt sich die Anzeige, ist das Mikrofon in Ordnung und das Problem liegt in der App.',
        ],
      },
      {
        heading: 'Mikrofon geht nicht am PC (Windows 10 und 11)',
        body: [
          '- Datenschutz: Öffne Einstellungen, Datenschutz und Sicherheit, Mikrofon (unter Windows 10: Einstellungen, Datenschutz, Mikrofon). Schalte den Mikrofonzugriff ein, den Zugriff für Apps und weiter unten auch den Zugriff für Desktop-Apps.',
          '- Mikrofon deaktiviert: Öffne Einstellungen, System, Sound und dann Weitere Soundeinstellungen. Klick auf der Registerkarte Aufnahme mit rechts in die Liste, setz den Haken bei Deaktivierte Geräte anzeigen und aktiviere dein Mikrofon, wenn es grau erscheint.',
          '- Treiber: Öffne den Geräte-Manager, Bereich Audioeingänge und -ausgänge, klick mit rechts auf das Mikrofon und wähl Gerät deinstallieren. Starte neu: Windows installiert es automatisch wieder.',
          '- Nach einem Update: Ein Windows-Update kann die Berechtigungen zurücksetzen oder das Standardmikrofon ändern. Das ist eine häufige Ursache, wenn das Mikrofon von heute auf morgen nicht mehr funktioniert.',
        ],
      },
      {
        heading: 'Headset-Mikrofon funktioniert nicht',
        body: [
          '- Nur ein Klinkenstecker: Ein Headset mit einem einzigen 4-poligen Klinkenstecker braucht eine kombinierte Headset-Buchse. Hat dein PC zwei getrennte Buchsen (rosa für das Mikrofon, grün für den Ton), brauchst du einen Y-Adapter, sonst ist das Mikrofon nicht verbunden.',
          '- Bluetooth: Das Mikrofon läuft über das Profil „Freisprechen“. Nutzt der Computer nur das Stereo-Profil, gibt es für ihn kein Mikrofon. Wähl den Eintrag Freisprechen oder Headset als Eingabe.',
          '- Stummschaltung am Headset: Viele Gaming-Headsets haben eine Stummtaste oder ein Rädchen, und manche schalten das Mikrofon stumm, wenn du den Bügel hochklappst.',
          'Wenn du dich beim Sprechen im Headset hören willst, probier den [Mikrofontest zum Selbsthören](/hear-yourself-mic-test).',
        ],
      },
      {
        heading: 'Mikrofon funktioniert nicht am Handy',
        body: [
          '- iPhone: Öffne Einstellungen, Datenschutz & Sicherheit, Mikrofon und schalte die betroffene App ein. Nimm die Hülle ab und reinige die Mikrofonöffnungen vorsichtig.',
          '- Android: Öffne Einstellungen, Apps, wähl die App, dann Berechtigungen, Mikrofon, und erlaube den Zugriff. Prüf ab Android 12 außerdem, ob der Mikrofonzugriff in den Schnelleinstellungen ausgeschaltet ist.',
          '- Verbundene Kopfhörer: Bluetooth-Kopfhörer können das Mikrofon des Handys übernehmen. Trenne sie, um das eingebaute Mikrofon zu testen.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Warum funktioniert mein Mikrofon plötzlich nicht mehr?',
        a: 'Meist hat ein System- oder Treiber-Update das Standardmikrofon geändert oder die Berechtigungen zurückgesetzt. Starte den Test, um zu sehen, welches Mikrofon verwendet wird, und prüf dann die Mikrofon-Datenschutzeinstellungen. Auch ein Headset, das angesteckt und wieder abgezogen wurde, kann das System auf der falschen Eingabe lassen.',
      },
      {
        q: 'Wie kann ich mein Mikrofon aktivieren?',
        a: 'Unter Windows 11: Einstellungen, System, Sound, dein Mikrofon unter Eingabe auswählen und zulassen, dann Einstellungen, Datenschutz und Sicherheit, Mikrofon prüfen. Auf dem Mac: Systemeinstellungen, Datenschutz & Sicherheit, Mikrofon, und die App erlauben. Denk auch an Stummtasten am Headset und am Laptop.',
      },
      {
        q: 'Der Test sagt „Dein Mikrofon wird gerade verwendet“. Was bedeutet das?',
        a: 'Dein Browser hat das Mikrofon gefunden, konnte es aber nicht öffnen, meist weil ein anderes Programm es exklusiv belegt. Schließe Meeting-Apps, Voice-Chat und Aufnahmesoftware und klick dann auf Erneut versuchen. Unter Windows gibt ein Neustart des Computers ein hängendes Mikrofon frei.',
      },
      {
        q: 'Der Test sagt „Kein Mikrofon gefunden“. Was soll ich tun?',
        a: 'Dein Browser sieht kein Eingabegerät. Schließ das Mikrofon neu an, probier einen anderen Anschluss oder ein anderes Kabel und schau in den Sound-Einstellungen deines Systems nach, ob es dort erscheint. Listet es das System auch nicht, liegt das Problem am Mikrofon, am Kabel oder am Anschluss.',
      },
      {
        q: 'Woran erkenne ich, ob mein Mikrofon kaputt ist?',
        a: 'Probier es an einem zweiten Gerät, etwa an einem anderen Computer oder einem Smartphone. Versagt es überall, ist das Mikrofon defekt. Funktioniert es woanders, liegt das Problem in den Einstellungen, am Anschluss oder an den Treibern des ersten Geräts.',
      },
      {
        q: 'Mein Mikrofon funktioniert in einer App, aber in einer anderen nicht. Warum?',
        a: 'Jede App wählt ihr eigenes Mikrofon und braucht ihre eigene Berechtigung. Öffne die Audioeinstellungen der betroffenen App, wähl das Mikrofon mit Namen aus und prüf, ob dein Betriebssystem dieser App die Nutzung erlaubt.',
      },
      {
        q: 'Das Mikrofon meines Bluetooth-Headsets funktioniert nicht. Tipps?',
        a: 'Stell sicher, dass es als Headset verbunden ist und nicht nur als Kopfhörer. Viele Geräte zeigen zwei Einträge für ein Headset, und nur der Eintrag „Freisprechen“ oder „Headset“ enthält das Mikrofon. Bluetooth aus- und wieder einzuschalten oder neu zu koppeln stellt es meist wieder her.',
      },
    ],
  },

  'webcam-test': {
    slug: 'webcam-test',
    updated: '2026-12-04',
    nav: 'Webcam-Test',
    blurb: 'Sieh deine Kamera live und prüfe Bildausschnitt, Licht und Schärfe.',
    title: 'Webcam-Test: Kamera online prüfen (kostenlos, privat)',
    description:
      'Teste deine Webcam online mit einem Klick: Live-Vorschau, Auflösung, Bildausschnitt und Licht prüfen. Nichts wird aufgezeichnet oder hochgeladen.',
    h1: 'Webcam-Test',
    lede: 'Klick auf die Schaltfläche, um zu sehen, was deine Kamera sieht. Die Vorschau bleibt auf deinem Bildschirm, nichts wird aufgezeichnet oder hochgeladen.',
    introTitle: 'Prüf deine Kamera, bevor andere sie sehen',
    intro: [
      'Dieser Webcam-Test öffnet deine Kamera im Browser und zeigt eine Live-Vorschau, damit du das Bild vor einem Meeting, einem Stream oder einem Vorstellungsgespräch prüfen kannst. Er funktioniert mit eingebauten Laptop-Kameras, USB-Webcams, Handykameras und virtuellen Kameras.',
      'Neben dem Video zeigt der Test auch einen Mikrofonpegel an, weil viele Videoprobleme in Wahrheit Kamera- und Mikrofonprobleme zugleich sind. Wenn dich nur das Bild interessiert, kannst du die Anzeige ignorieren.',
    ],
    stepsTitle: 'So testest du deine Webcam online',
    steps: [
      {
        title: 'Auf „Kamera und Mikrofon testen“ klicken',
        body: 'Dein Browser fragt nach der Erlaubnis, die Kamera zu verwenden. Wähle Zulassen. Erscheint auch eine Mikrofonabfrage, lass sie zu oder ignoriere sie, wenn du nur das Bild prüfen möchtest.',
      },
      {
        title: 'Die Vorschau ansehen',
        body: 'Du solltest dich nach ein bis zwei Sekunden sehen. Die Vorschau ist gespiegelt, wie in den meisten Meeting-Apps. Andere sehen dich seitenrichtig.',
      },
      {
        title: 'Die Auflösung prüfen',
        body: 'Das Feld unter dem Tool zeigt die Auflösung, die dein Browser erhalten hat. Eine moderne Webcam liefert normalerweise 720p oder 1080p. Ein deutlich kleinerer Wert kann auf eine einfache Kamera oder einen zu langsamen USB-Anschluss hinweisen.',
      },
      {
        title: 'Die richtige Kamera wählen',
        body: 'Hast du mehrere Kameras, kannst du über ein Menü wechseln. So findest du heraus, welche die externe Webcam und welche die eingebaute Laptop-Kamera ist.',
      },
      {
        title: 'Den Test beenden',
        body: 'Klick auf Stopp oder verlass die Seite. Die Kamera-LED deines Geräts sollte sofort ausgehen.',
      },
    ],
    guide: [
      {
        heading: 'So sieht ein gutes Webcam-Bild aus',
        body: [
          '- Licht: Stell ein Fenster oder eine Lampe vor dich. Licht von hinten macht dich zur Silhouette, egal wie gut die Kamera ist.',
          '- Höhe: Das Objektiv sollte ungefähr auf Augenhöhe sein. Leg einen Laptop auf ein paar Bücher.',
          '- Abstand: Sitz etwa eine Armlänge entfernt, Kopf und Schultern im Bild.',
          '- Schärfe: Wisch das Objektiv mit einem weichen Tuch ab. Ein Fingerabdruck ist die häufigste Ursache für ein unscharfes Bild.',
          '- Hintergrund: Die Vorschau zeigt genau, was andere hinter dir sehen.',
        ],
      },
      {
        heading: 'Wenn das Bild schwarz bleibt',
        body: [
          'Such zuerst nach einer physischen Abdeckung. Viele Laptops haben einen Schieber oder eine Taste zum Ausschalten der Kamera, und eine externe Webcam hat manchmal eine Objektivkappe.',
          'Schließ dann alles, was die Kamera nutzen könnte: Zoom, Teams, FaceTime, OBS oder eine Kamera-App. Unter Windows kann eine Webcam immer nur von einer App verwendet werden.',
          'Prüf schließlich die Berechtigungen. Dein Browser braucht Kamerazugriff für diese Website, und dein Betriebssystem muss dem Browser die Kameranutzung erlauben.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Ist mein Webcam-Test privat?',
        a: 'Ja. Das Video wird nur auf deinem eigenen Bildschirm angezeigt und geht nirgendwohin. Nichts wird aufgezeichnet, gespeichert oder an einen Server gesendet. Die Kamera schaltet sich aus, wenn du auf Stopp klickst oder die Seite verlässt.',
      },
      {
        q: 'Warum funktioniert meine Webcam im Test nicht?',
        a: 'Übliche Ursachen sind eine Abdeckung oder Kamera-aus-Taste, eine andere App, die die Kamera schon nutzt, oder blockierte Berechtigungen. Schließ andere Kamera-Apps, prüf die Website-Berechtigungen im Browser und die Kamera-Datenschutzeinstellungen deines Betriebssystems.',
      },
      {
        q: 'Warum ist das Bild gespiegelt?',
        a: 'Die Vorschau ist wie ein Spiegel umgedreht, damit sich eine Bewegung nach links natürlich anfühlt. Bei einem Videoanruf sehen andere dich seitenrichtig.',
      },
      {
        q: 'Wie teste ich eine externe Webcam?',
        a: 'Schließ sie an, starte den Test und wähle sie im Kamera-Menü aus. Erscheint sie nicht, versuch einen anderen USB-Anschluss und prüf, ob eine andere App sie verwendet.',
      },
      {
        q: 'Kann ich die Kamera meines Handys testen?',
        a: 'Ja. Öffne diese Seite im Browser deines Handys. Sie nutzt die Frontkamera, und über das Kamera-Menü kannst du meist zur Rückkamera wechseln.',
      },
      {
        q: 'Welche Auflösung hat meine Webcam?',
        a: 'Das Feld unter dem Tool zeigt die Auflösung, die dein Browser von der Kamera erhalten hat. Der Test fordert 720p an, daher kann eine leistungsfähigere Kamera hier trotzdem 720p anzeigen. Meeting-Apps wählen ihre eigene Auflösung.',
      },
    ],
  },

  'is-my-mic-working': {
    slug: 'funktioniert-mein-mikrofon',
    updated: '2026-12-04',
    nav: 'Funktioniert mein Mikrofon?',
    blurb: 'Ein Klick zeigt, ob dein Mikrofon an ist und dich aufnimmt.',
    title: 'Funktioniert mein Mikrofon? Prüfen, ob es an ist',
    description:
      'Finde in Sekunden heraus, ob dein Mikrofon an ist und funktioniert. Sprich und beobachte die Pegelanzeige. Kostenlos, direkt im Browser.',
    h1: 'Funktioniert mein Mikrofon?',
    lede: 'Klick auf die Schaltfläche und sag ein paar Worte. Bewegt sich die Anzeige, ist dein Mikrofon an und funktioniert.',
    introTitle: 'Eine schnelle Ja-Nein-Antwort',
    intro: [
      'Klick auf „Mikrofon testen“, erlaube den Mikrofonzugriff und sprich. Die Pegelanzeige folgt deiner Stimme. Bewegt sie sich, ist dein Mikrofon an und dein Computer oder Handy hört es. Bleibt sie flach, zeigt dir die Seite, wo du weitersuchen kannst.',
      'Eine bewegte Anzeige beweist nur, dass dein Gerät das Mikrofon hört. Sie beweist nicht, dass eine App wie Zoom oder Discord dasselbe nutzt. Die schnellen Prüfungen unten decken auch das ab.',
    ],
    stepsTitle: 'So prüfst du, ob dein Mikrofon an ist',
    steps: [
      {
        title: 'Test starten und sprechen',
        body: 'Klick auf „Mikrofon testen“, wähle Zulassen, wenn der Browser fragt, und sag einen Satz in normaler Lautstärke.',
      },
      {
        title: 'Die Pegelanzeige beobachten',
        body: 'Die Anzeige sollte mit deiner Stimme steigen und fallen und beim Sprechen etwa die mittlere bis obere Hälfte erreichen. Eine flache Anzeige bedeutet, dass kein Ton ankommt.',
      },
      {
        title: 'Aufnehmen und abspielen',
        body: 'Nimm 5 Sekunden auf und spiel sie ab. Hörst du dich deutlich, funktioniert dein Mikrofon und nimmt auf, was du erwartest.',
      },
      {
        title: 'Bei flacher Anzeige die Stummschaltung prüfen',
        body: 'Such einen Stummschalter an deinem Headset, eine Mikrofon-aus-Taste am Laptop und ein stummgeschaltetes Mikrofon in den Soundeinstellungen des Systems.',
      },
      {
        title: 'Prüfen, ob du das richtige Mikrofon verwendest',
        body: 'Hast du mehrere, erscheint ein Mikrofon-Menü. Wähl das, in das du tatsächlich sprichst, etwa dein Headset, und versuch es erneut.',
      },
    ],
    faqs: [
      {
        q: 'Woran erkenne ich, ob mein Mikrofon an ist?',
        a: 'Starte den Test und sprich. Bewegt sich die Pegelanzeige, ist das Mikrofon an und dein Gerät empfängt Ton. Manche Headsets haben auch eine LED oder einen Schalter, aber die Anzeige ist die zuverlässigste Prüfung.',
      },
      {
        q: 'Die Anzeige bewegt sich nicht. Was nun?',
        a: 'Prüf den Stummschalter am Headset und eine Mikrofon-aus-Taste am Laptop. Stell dann sicher, dass im Menü das richtige Mikrofon gewählt ist und dass Browser und Betriebssystem den Mikrofonzugriff erlauben. Hilft das nicht, geh die Anleitung [Mikrofon funktioniert nicht](/fix/mic-not-working) durch.',
      },
      {
        q: 'Mein Mikrofon funktioniert hier, aber in meiner Anruf-App hört man mich nicht.',
        a: 'Die App nutzt wahrscheinlich ein anderes Mikrofon oder hat keine Berechtigung. Öffne die Audioeinstellungen der App, wähl das Mikrofon, das hier funktioniert hat, und prüf die Mikrofon-Datenschutzeinstellungen deines Systems für diese App.',
      },
      {
        q: 'Warum fragt der Browser immer wieder nach der Berechtigung?',
        a: 'Browser fragen einmal pro Website und können sich deine Wahl merken, wenn du zulässt. Fragt er jedes Mal, löschen deine Datenschutzeinstellungen möglicherweise beim Schließen die Website-Berechtigungen.',
      },
      {
        q: 'Kann dieser Test mich aufnehmen?',
        a: 'Nur für die 5-Sekunden-Wiedergabe und nur auf deinem eigenen Gerät. Nichts wird hochgeladen oder anderswo gespeichert, und die Aufnahme ist weg, wenn du die Seite verlässt.',
      },
    ],
  },
};
