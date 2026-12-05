# Beyond the Game

Exploring sports through physics, math, chemistry & biology. Uncovering the science behind every move.

A small newspaper-style static site with sections for Physics, Math, Chemistry and Biology.

- `index.html`: the page shell
- `articles.js`: all site content (sections and articles)
- `app.js`: renders the front page, section pages and article pages from `articles.js`
- `styles.css`: the design, with light and dark themes
- `img/`, `vendor/katex/`: the lead photo and the math typesetting styles and fonts

To add a story, add an object to the `articles` list in `articles.js`.

Run it locally with `python3 -m http.server 8765` and open http://localhost:8765.
