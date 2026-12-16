# Unfallzentrale – Instagram-Kit (Referenzseite)

Projektseite zur Kundenreferenz „Unfallzentrale – Instagram-Kit“ (wöchentlicher Instagram-Ablauf in ChatGPT mit Freigabe und Veröffentlichung über Metricool), statisch, ohne externe Requests. Das Kit selbst ist nicht in diesem Repo; die Seite verlinkt nur auf https://www.instagram.com/unfallzentrale/ (neuer Tab).
Project page for the client reference “Unfallzentrale – Instagram kit”, static, no external requests. The kit itself is not in this repo; this page only links to https://www.instagram.com/unfallzentrale/ (new tab).

- Wird als GitHub Project Page unter https://luport.de/unfallzentrale-referenz/ ausgeliefert und auf https://consulting.luport.de/ im Viewer geöffnet, also **cross-origin**. Die Seite meldet ihre Höhe per `postMessage` an `https://consulting.luport.de` und nimmt die Sprache nur von dort an.
- Direktaufruf auf luport.de leitet auf `https://consulting.luport.de/#unfallzentrale` um (lokal nicht).
- Aufbau wie die anderen Detailseiten (z. B. `file-aggregator`, `yakup-referenz`): Kopf mit Schlagwörtern, nummerierte Abschnitte 01–04, gleiche `css/detail-base.css`.
- Dateien: `index.html`, `css/`, `media/` (die drei Stilreferenzen aus dem Kit, WebP). Alle Pfade relativ.
- Lokal ansehen: `python3 -m http.server` im Ordner. Tests: `npm test`.

Adresse / URL: https://luport.de/unfallzentrale-referenz/

Impressum und Datenschutz: https://luport.de/impressum.html, https://luport.de/datenschutz.html

© Luport. Alle Rechte vorbehalten. Der Code und die Inhalte dieses Repos sind öffentlich einsehbar, aber nicht frei lizenziert.
© Luport. All rights reserved. The code and content of this repo are publicly viewable but not freely licensed.
