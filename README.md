# Level 19 — Interactive Birthday Card

A one-page, six-scene birthday card built with HTML, CSS, and vanilla JavaScript. It uses GSAP for card/page turns and canvas-confetti for celebrations. The portrait and song both load from the local `assets` folder, so the song starts directly from the opening-button click without waiting for an external player.

## Personalize

Edit `js/config.js` to change the name, age, photo path, song path, birthday wishes, or final sign-off. The current card is personalized for Muhammad Saad Wasim. The cover is a teaser; the birthday reveal appears only after opening the card.

## Run

Open `index.html` in a modern browser, or serve this folder with any static file server (for example, `python -m http.server 8000`) and visit `http://localhost:8000`. A local server is recommended so the YouTube IFrame API can initialize consistently.

The animation libraries and fonts load from CDNs. If the local song cannot be decoded by the browser, the music control reports that playback failed while the rest of the card remains usable.
