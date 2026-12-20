# narcotic-bay-website

Webseite zum Spiel **Narcotic Bay** von 740 Publishing. Statische Seite (HTML/CSS), gehostet über GitHub Pages.

- `index.html` – Startseite (Deutsch/Englisch umschaltbar)
- `impressum.html`, `datenschutz.html`
- `i18n.js` – alle Texte in DE, EN, ES, FR, IT
- `img/` – Bilder (Steam-Screenshots, neue Spielaufnahmen, Oberflaechen)
- `video/trailer_de.mp4`, `trailer_en.mp4` (1080p) und `_720` (Handy) – Trailer, startet stumm beim Öffnen; Master in masters/trailer, Bauskripte in masters/trailer/_vorlagen
- `video/aufbau_de.mp4`, `aufbau_en.mp4` und `_720` – Aufbau-Trailer im Abschnitt `#aufbau`, lädt erst auf Klick; Bauskripte in masters/trailer/_vorlagen-aufbau

Steam-Link nachtragen: in `index.html` nach `STEAM-LINK` suchen.

SEO: `robots.txt`, `sitemap.xml`, Canonical/Open Graph/JSON-LD im Kopf von `index.html`.
Domain narcoticbay.de muss per DNS/Weiterleitung auf narcoticbay.com zeigen (CNAME hier: narcoticbay.com).
