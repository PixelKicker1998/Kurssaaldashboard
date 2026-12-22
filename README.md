# Kursboard für GitHub Pages

Die fertige PWA enthält das 3D-Modell mit 63 Plätzen, die Zeitachse mit Heatmap, den Excel-Import, den PDF-Export sowie alle benötigten Bibliotheken und Schriften. Du kannst sie direkt als statische Website veröffentlichen. Ein Build oder eigener Server ist dafür nicht nötig.

## Veröffentlichen

1. Entpacke die ZIP-Datei. Öffne den Ordner, in dem **index.html** liegt.
2. Erstelle auf GitHub ein leeres Repository, z. B. **kursboard**. Bei GitHub Free wähle dafür ein öffentliches Repository. Beachte, dass die App und das 3D-Modell dann öffentlich abrufbar sind.
3. Wähle im leeren Repository **uploading an existing file** oder **Add file → Upload files**. Ziehe den gesamten entpackten Inhalt einschließlich des Ordners **lizenzen** hinein. Die Datei **index.html** muss direkt im Hauptverzeichnis liegen. Behalte Groß- und Kleinschreibung bei.
4. Zum Paket gehört die leere Datei **.nojekyll**. Auf dem Mac blendet **⌘ + Umschalt + .** versteckte Dateien ein. Falls der Browser die Datei beim Upload auslässt, lege sie über **Add file → Create new file** unter dem Namen **.nojekyll** im Hauptverzeichnis an.
5. Speichere die Dateien mit **Commit changes** im Branch **main**. Wähle unter **Settings → Pages** die Quelle **Deploy from a branch**, anschließend **main** und **/ (root)**. Klicke auf **Save**.
6. Öffne nach der Bereitstellung den Link unter **Settings → Pages → Visit site**. Bei einem Projekt namens kursboard lautet er normalerweise `https://DEIN-NAME.github.io/kursboard/`. Der Name des Repositorys ist frei wählbar.

Die [GitHub-Anleitung zur Veröffentlichung aus einem Branch](https://docs.github.com/de/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) beschreibt die Einstellungen im Detail.

## Erststart und Offline-Nutzung

Öffne die HTTPS-Adresse zunächst mit Internetverbindung. Warte, bis der Saal geladen ist und das Zahnradmenü die Offline-Verfügbarkeit meldet. Im Browser kannst du die App dann installieren oder zum Home-Bildschirm hinzufügen. Für die 3D-Darstellung wird WebGL 2 benötigt. Ohne WebGL zeigt die App einen vereinfachten Grundriss.

## Kursdaten übernehmen

Die App speichert Daten im jeweiligen Browserprofil. Sie hat kein gemeinsames Benutzerkonto und synchronisiert keine Daten zwischen Geräten. Eine neue Webadresse hat einen eigenen Datenbestand gegenüber der bisherigen lokalen App.

1. Wähle in deiner bisherigen lokalen App **Zahnrad → Sicherung herunterladen**.
2. Öffne die neue App dort, wo du sie dauerhaft nutzen möchtest. Falls du die PWA installieren möchtest, installiere sie vor dem Import.
3. Wähle **Zahnrad → Sicherung einlesen** und öffne die gespeicherte JSON-Datei. Prüfe den Inhalt vor der Bestätigung. Die Wiederherstellung ersetzt die Daten der Ziel-App.

**Lade keine Sicherungen, ausgefüllten Excel-Dateien oder Berichte ins Repository.** Die Datei Platzbelegung.xlsx im Paket ist eine leere Vorlage. Bewahre Sicherungen geschützt auf. Andere Projekte auf derselben Webadresse unter verschiedenen Unterpfaden teilen sich den Browserspeicher. Verwende für echte Kursdaten eine vertrauenswürdige, dafür freigegebene Umgebung.

## Aktualisierungen

Ersetze geänderte Dateien im selben Repository. Wenn du selbst Änderungen vornimmst, erhöhe auch die Versionsnummer in sw.js, damit die Offline-Kopie erneuert wird. Öffne die App online und lade sie nach der Aktualisierung erneut. Bei einer Fehlerseite prüfe zuerst, ob **index.html** direkt im gewählten Veröffentlichungsordner liegt.
