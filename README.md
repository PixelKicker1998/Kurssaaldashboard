# Argos für GitHub Pages

Die fertige PWA enthält das 3D-Modell mit 63 Plätzen, Studentenprofile, Winkelstücke, Abgaben, Straftestate, Statistiken, die Zeitachse und Heatmaps, den Excel-Import, den PDF-Export sowie alle benötigten Bibliotheken und Schriften. Du kannst sie direkt als statische Website veröffentlichen. Ein Build oder eigener Server ist dafür nicht nötig.

**Update einer bestehenden Installation** – Zuerst eine Sicherung herunterladen. Die Dateien im bestehenden Repository bei gleicher Adresse ersetzen. Nach der Bereitstellung die Website bei Bedarf zweimal online neu laden, bis Argos erscheint.

## Assistenz, Technik und optionale Synchronisierung

Beide Unterordner **assistenz/** und **companion/** unverändert mit hochladen. Alle drei Apps gemeinsam aktualisieren. In der Assistenz werden Defekte erfasst, Main gibt Aufträge frei und die Technik bestätigt Reparaturen. Unter **GitHub-Sync.md** findest du die Einrichtung für das separate private Daten-Repository. Editor und Keydateien niemals mit veröffentlichen.

## Veröffentlichen

1. Entpacke die ZIP-Datei. Öffne den Ordner, in dem **index.html** liegt.
2. Erstelle auf GitHub ein leeres Repository, z. B. **argos**. Bei GitHub Free wähle dafür ein öffentliches Repository. Beachte, dass die App und das 3D-Modell dann öffentlich abrufbar sind.
3. Wähle im leeren Repository **uploading an existing file** oder **Add file → Upload files**. Ziehe den gesamten entpackten Inhalt einschließlich des Ordners **lizenzen** hinein. Die Datei **index.html** muss direkt im Hauptverzeichnis liegen. Behalte Groß- und Kleinschreibung bei.
4. Zum Paket gehört die leere Datei **.nojekyll**. Auf dem Mac blendet **⌘ + Umschalt + .** versteckte Dateien ein. Falls der Browser die Datei beim Upload auslässt, lege sie über **Add file → Create new file** unter dem Namen **.nojekyll** im Hauptverzeichnis an.
5. Speichere die Dateien mit **Commit changes** im Branch **main**. Wähle unter **Settings → Pages** die Quelle **Deploy from a branch**, anschließend **main** und **/ (root)**. Klicke auf **Save**.
6. Öffne nach der Bereitstellung den Link unter **Settings → Pages → Visit site**. Bei einem Projekt namens argos lautet er normalerweise `https://DEIN-NAME.github.io/argos/`. Der Name des Repositorys ist frei wählbar.

Die [GitHub-Anleitung zur Veröffentlichung aus einem Branch](https://docs.github.com/de/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) beschreibt die Einstellungen im Detail.

## Erststart und Offline-Nutzung

Öffne die HTTPS-Adresse zunächst mit Internetverbindung. Warte, bis der Saal geladen ist und das Zahnradmenü die Offline-Verfügbarkeit meldet. Im Browser kannst du die App dann installieren oder zum Home-Bildschirm hinzufügen. Für die 3D-Darstellung wird WebGL 2 benötigt. Ohne WebGL zeigt die App einen vereinfachten Grundriss.

## Kursdaten übernehmen

Die App speichert Daten im jeweiligen Browserprofil. Sie hat kein gemeinsames Benutzerkonto und synchronisiert nur bei eingerichteter GitHub-Verbindung die technischen Reparaturstände, Hinweise der Assistenz und eingetragene Namen oder Kürzel der Mitarbeitenden. Eine neue Webadresse hat einen eigenen Datenbestand gegenüber der bisherigen lokalen App.

1. Wähle in deiner bisherigen lokalen App **Zahnrad → Datensatz exportieren** (in früheren Versionen **Sicherung herunterladen**).
2. Öffne die neue App dort, wo du sie dauerhaft nutzen möchtest. Falls du die PWA installieren möchtest, installiere sie vor dem Import.
3. Wähle **Zahnrad → Datensatz importieren** und öffne die gespeicherte JSON-Datei. Prüfe den Inhalt vor der Bestätigung. Die Wiederherstellung ersetzt die Daten der Ziel-App.

**Lade keine Sicherungen, ausgefüllten Excel-Dateien oder Berichte ins Repository.** Die Datei Platzbelegung.xlsx im Paket ist eine leere Vorlage. Bewahre Sicherungen geschützt auf. Andere Projekte auf derselben Webadresse unter verschiedenen Unterpfaden teilen sich den Browserspeicher. Verwende für echte Kursdaten eine vertrauenswürdige, dafür freigegebene Umgebung.

## Aktualisierungen

Ersetze geänderte Dateien im selben Repository. Wenn du selbst Änderungen vornimmst, erhöhe auch die Versionsnummer in sw.js, damit die Offline-Kopie erneuert wird. Öffne die App online und lade sie nach der Aktualisierung erneut. Bei einer Fehlerseite prüfe zuerst, ob **index.html** direkt im gewählten Veröffentlichungsordner liegt.

## WebMCP im Browser

1. **Einstellungen → WebMCP** öffnen. „Verfügbar“ bedeutet, dass dieses Fenster die WebMCP-API bereitstellt. Der Agent muss ebenfalls WebMCP unterstützen und mit genau diesem Fenster arbeiten. Ob ein Agent verbunden ist, erkennt Argos erst an einer Anfrage.
2. Für Kursübersicht und Abgabestatistik reichen die Standardeinstellungen. Weitere Bereiche bei Bedarf anhaken und **WebMCP aktivieren** wählen. Die Freigabe gilt für Agenten mit Zugriff auf diese Seite und ist nicht auf Codex beschränkt. Inhalte können vom jeweiligen KI-Anbieter verarbeitet werden. Keine vertraulichen Angaben in Aufgabentiteln oder freigegebenen Defekttexten verwenden.
3. Das Zahnrad mit grünem Punkt zeigt eine aktive KI-Freigabe an. Über **WebMCP → WebMCP beenden** kannst du den Zugriff widerrufen oder unter WebMCP die Anzahl der Aufrufe und die registrierten Werkzeuge prüfen. Die Freigabe endet nach 30 Minuten, beim Neuladen und beim Datensatzwechsel. Sie wird nicht exportiert.
4. Wenn „Nicht verfügbar“ erscheint, unterstützt das aktuelle Fenster die API nicht oder sie ist abgeschaltet. Für die alternative Verbindung **Codex verbinden** wählen. Diese benötigt den lokalen Helfer. WebMCP selbst benötigt keinen MCP-Server oder Code. Die installierte App und andere Browserprofile können unterschiedliche Datenbestände haben.

| Freigabe | Beispiel |
| --- | --- |
| Übersicht | „Vergleiche die Bestehensquoten von Test A und Test B.“ |
| Geräte und Defekte | „Welche Lampen hatten im letzten Monat Defekte?“ |
| Saal steuern | „Zeige Platz 17.“ |
| Geräte und Saal | „Öffne eine kumulative Heatmap für Plätze mit mindestens zwei Defekten im letzten Monat.“ Die Karte bezieht sich auf das Meldedatum. Beim Schließen der Zeitachse wird der Filter entfernt. |
| Studenten und Saal | „Zeige die Straftestate auf den damaligen Sitzplätzen.“ |
| Entwürfe | „Bereite eine Defektmeldung für die Lampe an Platz 8 vor.“ Reparaturentwürfe benötigen zusätzlich Gerätezugriff. |

Defektmeldungen und Reparaturen müssen in Argos geprüft und gespeichert werden. PDF-Berichte öffnen sich zur Vorschau. Der Download bleibt eine manuelle Aktion. Eine Freigabe für WebMCP ändert die Einstellungen des lokalen MCP-Servers nicht.

## Codex verbinden

Unter **Einstellungen → Codex verbinden** die angezeigte Webadresse ablesen. In Codex im eingerichteten Projekt mit „Verwende argos_verbinden für meine Argos-Adresse und zeige mir den Code“ einen Code anfordern. Die Adresse angeben und den Code innerhalb von fünf Minuten selbst in Argos eingeben. Die Verbindung läuft höchstens 30 Minuten. Freigaben für Geräte, Profile und Bedienung sind optional. Antworten können im Codex-Chat verarbeitet werden. Änderungen an Defekten und Reparaturen müssen in Argos bestätigt werden.

Benötigt den separaten lokalen Argos-MCP-Helfer auf demselben Rechner wie der Browser. Nur das Website-Paket veröffentlichen. Die App funktioniert auch ohne Codex.

## Studenten und Winkelstücke

- Unter **Studenten** über **Student hinzufügen** ein Profil anlegen oder die Belegung aus Excel importieren. Matrikelnummer, Foto und Notizen lassen sich über **Bearbeiten** ergänzen. Fotos werden lokal quadratisch zugeschnitten und als JPEG gespeichert.
- Profile haben eine feste interne Kennung. Ändere einen Namen im Profil, wenn es sich um dieselbe Person handelt. Bei einem Platzwechsel im Profil einen freien Platz wählen oder am Zielplatz **Profil zuordnen** bzw. **Profil wechseln** nutzen. Gleichnamige Personen nach dem Excel-Import über die Matrikelnummer prüfen. Ein Excel-Blatt mit nur Namen und Plätzen kann sie nicht eindeutig unterscheiden.
- **Alle Namen zurücksetzen** gibt die Plätze frei. Profile und die Ausgabe von Winkelstücken bleiben erhalten. Wer den Kurs verlässt, kann über **Bearbeiten** archiviert werden, sobald alle Geräte zurückgebucht sind.
- Unter **Winkelstücke** ein Gerät mit eindeutiger Nummer anlegen. **Ausgegeben** erfordert ein aktives Profil. **Defekt**, **Im Lager** und **In Reparatur** lösen die Zuordnung auf. Ausgabe, Rückgabe und Änderungen stehen im Geräteprotokoll und bei den beteiligten Personen. Im Profil lassen sich Geräte aus dem Lager direkt ausgeben.
- Die Suche richtet sich nach dem geöffneten Bereich. Im Saal funktionieren Name, Platz- und Gerätenummer, bei Winkelstücken Nummer, Status oder Person und bei Studenten Name oder Matrikelnummer.
- Im geöffneten Platz führt **Gerätenummern** zu Phantomkopf und Knieanlasser. **←** und **→** wechseln den Platz, sofern kein Eingabefeld und kein Dialog aktiv ist. Die Einstellung für reduzierte Bewegung des Betriebssystems wird berücksichtigt.

## Excel-Import für Profile und Winkelstücke

- Unter **Studenten → Excel-Import** oder **Winkelstücke → Excel-Import** die jeweilige Vorlage herunterladen. Auch eigene Tabellen mit Spaltenüberschriften funktionieren. Tabellenblatt, Spalten und erste Datenzeile in der Vorschau prüfen. Korrekturen werden erst beim Übernehmen gespeichert.
- Für Studenten die Spalten **Name**, **Matrikelnummer**, **Platz**, **Foto** und **Notiz** verwenden. Vorname und Nachname dürfen getrennt stehen. Für neue Profile ist der Name erforderlich. Die Matrikelnummer identifiziert vorhandene Profile. Ein eindeutiger Name kann ein Profil ohne Nummer ergänzen. Leere Felder behalten bestehende Werte. Platzwechsel und Tausch innerhalb einer Liste werden unterstützt.
- In einer **.xlsx** das Bild in der Fotozelle einbetten oder die linke obere Bildecke in der zugehörigen Datenzeile positionieren. Alternativ unter **Fotos auswählen** lokale JPEG-, PNG- oder WebP-Dateien gemeinsam wählen. Die Spalte **Foto** enthält dann den Dateinamen, z. B. anna.jpg. Ohne Dateinamen ordnet Argos die Bilder per Matrikelnummer zu, z. B. 00123.jpg. Online-Bilder werden nicht abgerufen. Bei alten **.xls**-Dateien die Fotos separat wählen.
- Für Winkelstücke reicht die Spalte **Winkelstücknummer**. Neue Geräte ohne Zuordnung starten im Lager. Die optionalen Spalten **Status**, **Matrikelnummer** und **Notiz** ergänzen Zuordnung und Verlauf. Zulässig sind „Im Lager“, „Ausgegeben“ und „In Reparatur“. Für die Ausgabe zuerst die Profile importieren, dann deren Matrikelnummern verwenden.
- Nummern mit führenden Nullen in Excel als Text erfassen. Argos meldet Konflikte wie doppelte Nummern oder unbekannte Empfänger vor der Übernahme.

## Straftestate

Im Profil **Straftestate → Eintragen** wählen. Farbe, Datum, Platz und Notiz prüfen. Ohne zugeordneten Platz lässt sich der Eintrag auch ohne Sitznummer speichern. Zum Korrigieren oder Zurücknehmen den Eintrag öffnen. Das persönliche Protokoll behält den Vorgang.

Unter **Studenten → Straftestate** sind alle Einträge nach Datum aufgelistet und nach Farbe filterbar. Die Heatmap zeigt die Plätze beim Eintrag oder die aktuellen Plätze. Bei beiden Farben an einem Platz hat Rot Vorrang. Über die Platznummer sieht man die einzelnen Meldungen. Einträge ohne passenden Platz bleiben in der Liste. Straftestate verändern keine Noten oder Bestehensquoten.

## Abgaben und Statistik

1. **Studenten → Abgaben & Testate → Abgabe anlegen** öffnet die gemeinsame Aufgabe für alle aktiven Profile. Auch später hinzugefügte Personen erscheinen darin. Wähle Punkte und Bestehensgrenze, eine Note von 1 bis 6 oder ein Testat. Solange Ergebnisse vorliegen, bleibt die Bewertungsart fest. Titel, Datum und Grenzwerte lassen sich bearbeiten.
2. **Ergebnisse eintragen** erlaubt die Sammelerfassung. Gemeinsames Ergebnis wählen und **Alle setzen** oder **Nur offene** anklicken. Einzelne Werte anschließend ändern und **Ergebnisse speichern** wählen. Leere Felder lassen bestehende Ergebnisse unverändert. Ein Klick auf eine Person in der Auswertung oder auf eine Aufgabe im Profil öffnet die Einzelbewertung mit Datum und Rückmeldung. Für eine Rücknahme Ergebnis und Rückmeldung leeren. Änderungen bleiben im Profilprotokoll erhalten.
3. Die Statistik umfasst aktive Profile und archivierte Profile mit einem Ergebnis für diese Aufgabe. Die Suche filtert die Liste. Die Kennzahlen gelten weiterhin für den gesamten Kurs. Die Bestehensquote bezieht sich auf bewertete Personen. Null Punkte zählen als Ergebnis. Bei numerischen Werten zeigt Argos zusätzlich Mittelwert, Median, Minimum, Maximum und Standardabweichung der bewerteten Gruppe. **CSV** exportiert Kennzahlen, Verteilung und Einzelergebnisse mit Namen und Matrikelnummer.
4. Über **Heatmap** die Ergebnisse im Saal oder Grundriss ansehen. Rot bis Grün zeigt niedrige bis hohe Leistung. Bei Noten ist 1 grün und 6 rot. Der Verlauf zeigt das relative Ergebnis, während die Bestehensgrenze für den Status in der Liste gilt. Bereiche ohne Ergebnisse bleiben unverändert. Ein Klick auf die Platznummer öffnet die exakten Werte.
5. Zwischen **Aktuelle Plätze** und **Bei Bewertung** wechseln. Letzteres nutzt den bei der ersten Erfassung gespeicherten Platz, auch nach Korrekturen. Bei mehreren Ergebnissen am selben Platz wird der Mittelwert abgebildet. Ergebnisse ohne Platz fließen in die Statistik ein.

## Wechsel vom Kursboard

Lade vor dem Wechsel im bisherigen Kursboard unter **Einstellungen → Sicherung herunterladen** eine Sicherung herunter. Öffne Argos möglichst unter derselben Adresse im selben Browserprofil. Argos liest den vorherigen lokalen Bestand ein, solange noch kein Argos-Bestand gespeichert wurde. Die bisherigen Kursboard-Daten bleiben unverändert. Alte Sicherungsdateien kannst du auch über **Datensatz importieren** übernehmen. Dabei wird der aktuelle Bestand nach Bestätigung ersetzt. Zurückliegende Defekte ohne eindeutige Personenzuordnung bleiben im Geräte- und Platzverlauf.

Argos arbeitet lokal mit IndexedDB. Die optionale GitHub-Synchronisierung überträgt technische Reparaturstände, Assistenzhinweise und die angegebenen Namen oder Kürzel. Es gibt keine eigene Benutzerverwaltung. Sichere Kursdaten regelmäßig und nutze für echte Fotos, Matrikelnummern und Bewertungen nur eine dafür freigegebene Umgebung. Speichere Sicherungsdateien und personenbezogene Berichte außerhalb des veröffentlichten Projektordners.

## Im Kurs

- **Excel-Import** – Oben „Belegung“ oder im Menü „Einstellungen → Excel-Import und Belegung“ wählen. Dort gibt es eine Excel-Vorlage mit 63 Platznummern. Die Namen kommen in die gelbe Spalte. Auch eigene .xlsx- und .xls-Dateien bis 20 MB funktionieren. Die Datei wird lokal verarbeitet. Bei Bedarf Blatt, erste Datenzeile und Spalten wählen. Vor- und Nachname können getrennt stehen. Die Vorschau zeigt bisherige und neue Namen. Doppelte und ungültige Platznummern werden gemeldet. Leere Namen und fehlende Plätze ändern die Belegung nicht.
- **Kurswechsel** – Unter „Belegung → Alle Namen zurücksetzen“ mit Bestätigung alle Plätze freigeben. Namen in früheren Protokolleinträgen, Defekte, Reparaturen und Lampeneinstellungen bleiben erhalten.
- **Offene Defekte** – Über „Liste“ neben „Defekte“, das Menü oder „Protokoll → Offene Platzdefekte“ alle offenen Meldungen anzeigen. Jede Meldung öffnet das zugehörige Gerät. Der PDF-Export aus dieser Liste enthält nur offene Defekte.
- **Weitergabe** – In **Protokoll → Nicht gemeldet** stehen Platzdefekte und defekte Winkelstücke mit hinterlegten Nummern. Geräte einzeln als gemeldet markieren oder Winkelstücke zur Reparatur abgeben. Mehrere Einträge mit den Kontrollkästchen auswählen und die gemeinsame Weitergabe bestätigen. Nur freigegebene Fälle erscheinen nach dem Abgleich in Technik.
- **Platz öffnen** – Einen Arbeitsplatz direkt anklicken oder mit **⌘ K** nach Name oder Platznummer suchen. Die Pfeiltasten und Enter wählen einen Treffer. Der Stuhl fährt zurück. Alle anderen Plätze erscheinen grau, bis du zur Übersicht zurückkehrst. Die Pfeile wechseln zum vorherigen oder nächsten Platz. **Esc** schließt einen Dialog oder führt zur vorherigen Raumansicht.
- **Belegen** – Namen eingeben und mit dem Häkchen oder Enter bestätigen. Der Papierkorb hebt die Zuordnung nach Bestätigung auf. Die bisherigen Einträge bleiben im Verlauf.
- **Beschriftung** – Aus, Platznummer oder Name. Bei engem Abstand zeigt die App Kurzformen. Der vollständige Name steht am Platz, bei größerem Zoom und beim Überfahren der Beschriftung. Im Innenraum haben nähere Beschriftungen Vorrang.
- **Filter** – Besetzt färbt belegte Arbeitsplätze blau. Defekte färbt betroffene Geräte rot. Beide Filter lassen sich miteinander kombinieren. Kleine rote Markierungen zeigen betroffene Plätze auch bei ausgeschalteter Beschriftung. Die Zahl neben Defekte zählt offene Meldungen. In der Einzelansicht sind offene Defekte immer rot.
- **Ansicht und Licht** – Ziehen zum Drehen, mit der rechten Maustaste ziehen zum Verschieben, Mausrad oder zwei Finger zum Zoomen. Das Fadenkreuz setzt die Ansicht zurück. Der Sonnenregler steuert das Umgebungslicht. Der Lampenschalter schaltet in der Übersicht alle Arbeitslampen und am Arbeitsplatz nur die zugehörige Lampe.
- **Defekt erfassen** – Gerät im Modell oder in der Liste auswählen, **Defekt erfassen**, Datum und Beschreibung eintragen. Das gleiche Gerät erneut auswählen, um eine offene Meldung mit Reparaturdatum und optionaler Notiz abzuschließen. Mehrere Meldungen pro Gerät sind möglich.
- **Verläufe** – Das Gerät hat einen eigenen Verlauf. Am Platz zeigt **Verlauf** zusätzlich die Belegung und die Ereignisse aller sieben Geräte. **Protokoll** oben umfasst den gesamten Saal und bietet eine Liste aller offenen Defekte. Ein Klick auf eine Meldung öffnet das zugehörige Gerät.
- **PDF-Export** – Das Meldedatum muss zwischen Anfangs- und Enddatum einschließlich beider Tage liegen. Der Export enthält den aktuellen Status einschließlich späterer Reparaturen. Namen aus der Platzzuordnung werden ausgelassen. Freitext wird unverändert ausgegeben.

## Anzeige anpassen

Über das Zahnrad oben rechts unter **Steuerelemente ein- und ausblenden** lassen sich zwölf Bedienelemente einzeln schalten. Der Regler **Nachbarplätze abdunkeln** verändert die Helligkeit der ausgegrauten Plätze. Die App merkt sich die Einstellungen lokal. **Standardwerte** blendet alle Elemente ein und setzt die Abdunklung auf 58 % zurück. Der ausgewählte Platz behält seine Farben, auch bei aktivem Filter „Besetzt“.

## Zeitachse und Heatmap

- Unten **Zeitachse** wählen oder über **Einstellungen → Zeitachse und Heatmap** öffnen. Den Regler ziehen, ein Datum eingeben oder mit den Pfeilen von Ereignis zu Ereignis springen. Bei mehreren Einträgen am selben Tag zeigt das Datum den Tagesabschluss. Die Pfeile führen einzeln durch die Meldungen und Reparaturen.
- **Alle Ereignisse** öffnet die vollständige Liste. Ein Klick auf einen Eintrag springt zum entsprechenden Zeitpunkt. **Offen** und **Repariert** zeigen die Listen zum gewählten Zeitpunkt. Bei ausgeschalteter Heatmap markiert Rot offene Defekte und Grün die ausgewählte Reparatur.
- Oben links in **Saal** oder **Grundriss** die Heatmap einschalten. Die Zahlen im Saal sind Platznummern. Ein Klick öffnet den bisherigen Verlauf dieses Platzes. Die Karte legt eine durchgehende Farbfläche über den Saal. Ein einzelner Defekt hat einen roten Kern, der über Orange und Gelb ins Blau der unbelasteten Bereiche übergeht. Die Beiträge benachbarter Plätze addieren sich. So können größere zusammenhängende rote Zonen entstehen. Die Farbskala bleibt beim Verschieben der Zeitachse gleich. Die genaue Anzahl pro Platz findest du im Verlauf.
- **Kumulativ** zählt jede Meldung bis zum gewählten Zeitpunkt, auch wenn sie bereits behoben wurde.
- **Cooldown** zählt jeden offenen Defekt mit dem Gewicht 1. Ab dem Reparaturtag sinkt sein Gewicht gleichmäßig auf null. Die Dauer ist zwischen 7, 14, 30, 60 und 90 Tagen wählbar. Bei 30 Tagen zählt eine 15 Tage zurückliegende Reparatur noch zur Hälfte.
- **Heute** springt ans Ende der Zeitachse. **×** schließt die Zeitachse und stellt die aktuelle Ansicht mit den bisherigen Filtern wieder her. Die historische Ansicht verändert keine Einträge.

## Daten sichern

Die App startet leer. Profile, Fotos, Winkelstücke, Bewertungen, Verlauf, Lichtschalter und Meldungen werden lokal im Speicher des verwendeten Browserprofils bzw. der installierten App abgelegt. Ohne Keydatei bleiben alle Daten lokal. Ein anderer Browser, ein anderer Port oder eine separat installierte Web-App kann einen eigenen Datenbestand haben.

Unter **Einstellungen → Datensatz exportieren** eine vollständige JSON-Datei mit Profilen, Fotos, Belegungen, Geräten, Abgaben, Ergebnissen, Straftestaten, Defekten, Protokollen und Anzeigeeinstellungen speichern. Über **Datensatz importieren** die Datei auswählen, die Vorschau prüfen und das Ersetzen des bisherigen Bestands bestätigen. Die Anzeigeeinstellungen lassen sich dabei optional übernehmen. Die JSON-Datei enthält personenbezogene Angaben im Klartext und sollte geschützt aufbewahrt werden. Vor dem Löschen von Websitedaten oder einem Wechsel unbedingt sichern. Der PDF-Bericht lässt sich nicht als Sicherung einlesen.

