# narcotic-bay-website

Webseite zum Spiel **Narcotic Bay** von 740 Publishing. Statische Seite (HTML/CSS), gehostet über GitHub Pages.

- `index.html` – Startseite (Deutsch/Englisch umschaltbar)
- `impressum.html`, `datenschutz.html`
- `i18n.js` – alle Texte in DE, EN, ES, FR, IT
- `img/` – Bilder (Steam-Screenshots, neue Spielaufnahmen, Oberflaechen)
- `video/trailer.mp4` – Trailer (720p, aus docs/steam/trailer_1080p30.mp4)

Steam-Link nachtragen: in `index.html` nach `STEAM-LINK` suchen.

Platzhalter für Videosequenzen: in `index.html` nach `PLATZHALTER: Videosequenzen` suchen.
SEO: `robots.txt`, `sitemap.xml`, Canonical/Open Graph/JSON-LD im Kopf von `index.html`.
Domain narcoticbay.de muss per DNS/Weiterleitung auf narcoticbay.com zeigen (CNAME hier: narcoticbay.com).
