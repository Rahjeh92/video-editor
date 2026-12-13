# Brand Z · Zain Rahjeh

Portfolio site for Zain Rahjeh, video editor and AI creator.

Live: https://rahjeh92.github.io/video-editor/

A multi-page site in a neon graffiti style with a cartoon Zain, 3D glass shapes (three.js), a 3D Shorts carousel, page transitions, a custom cursor and scroll animations. Plain HTML, CSS and JavaScript, no build step.

## Pages

`index.html` (home), `work.html`, `project.html?k=<key>`, `client.html`, `ai.html`, `ads.html`, `about.html`, `contact.html`.

## Structure

- `shared/data.js`: all portfolio content (projects, Shorts, episodes, ads, cover images). Edit content here once.
- `shared/kit.js`: shared helpers.
- `js/app.js`: header, footer, language switch, page transitions, cursor.
- `js/i18n.js`: UI text in English, Arabic and German.
- `js/render.js`, `js/glass.js`, `js/tools.js`: cards, 3D shapes, tool logos.
- `css/site.css`: the stylesheet.
- `assets/`: images, thumbnails and videos.

## Languages

English by default, German automatically for visitors in a German time zone, plus Arabic (right to left). Switch with EN / ع / DE in the header, or add `?lang=ar` / `?lang=de` to any link. A language chosen by hand is remembered.

## Previous version

The earlier single-page site is kept in the `classic` branch.
