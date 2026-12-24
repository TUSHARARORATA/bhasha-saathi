# Bhasha Saathi ಭಾಷಾ ಸಾಥಿ

**Everyday Kannada for your first month in Bengaluru.**

Lakhs of people move to Bengaluru every year for work and study. Most textbooks teach grammar first, but on day one
you need to tell an auto driver to put the meter on, ask a vendor the price of tomatoes, and tell your landlord the
water isn't coming. Bhasha Saathi teaches those lines first, in the way people actually speak.

## What it does

- **38 spoken phrases in 6 real situations:** first words, auto ride, shop and market, landlord and home, darshini and food, neighbours and office. Each one shows Kannada script, an easy romanised reading and the meaning.
- **Role-play scenes:** get an auto to MG Road, buy tomatoes, call the landlord, order breakfast. The other person speaks and you pick the right reply.
- **Spaced repetition (Leitner boxes):** phrases you miss come back in 10 minutes, phrases you know come back after 1 day, then 3 days, 1 week and 3 weeks.
- **Listen and speak:** 🔊 plays the phrase with the device's Kannada voice. 🎙️ listens to you and scores how close you were (Chrome speech input, `kn-IN`).
- **Works offline and stays private:** it's an installable web app (PWA) with no sign-up, no server and no tracking. Progress stays in your browser.
- Daily streak, progress per situation, dark mode, and big tap targets for phones.

## Try it

- Live: _add the GitHub Pages link here after publishing_
- Locally: `npm start` and open http://127.0.0.1:8139 (Node 18+, no installs needed)
- Tests: `npm test` (Node's built-in test runner, 8 tests)

## How it's built

| File | What it does |
|---|---|
| `app/engine.js` | Pure learning engine: Leitner review, due queue, seeded quiz builder, speech similarity (edit distance), streaks |
| `app/phrases.js` | Phrases, situations and role-play scenes |
| `app/main.js` | The UI in plain DOM, Web Speech API, localStorage |
| `app/sw.js` | Offline cache |
| `test/engine.test.mjs` | Engine and content checks: every scene points at real phrases, no duplicate answers |

It uses no frameworks and no build step, so the whole app is about 30 KB.

## Honest limits

- Phrases use colloquial Bengaluru Kannada. They still need a review by a native speaker before wide release, and corrections are welcome.
- 🔊 needs a Kannada text-to-speech voice on the device (usually present on Android and ChromeOS, often missing on macOS and Windows). Without one, the app says so and shows the romanised reading.
- 🎙️ needs Chrome with internet, because the browser's speech service does the recognition.

## Roadmap

More situations (hospital, bank, BMTC bus), audio recorded by native speakers, Hindi and Tamil reading support, and a "phrase of the day" notification.

## Licence

MIT
