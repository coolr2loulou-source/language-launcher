# LinguaVault

An offline-first language study suite — Japanese, Latin and Spanish. No accounts, no backend, no build step, no external CDNs: just open the page and study. Progress is stored in the browser.

**Live site:** https://coolr2loulou-source.github.io/language-launcher/

## The suite

| Page | What it is |
| --- | --- |
| `index.html` | The hub: a living time-of-day scene, daily quote, concentration timer, lo-fi player and language picker. |
| `japanese.html` | KotoNoHa — kana dojo, SM-2 flashcards, grammar lessons, reading and a conjugator (JLPT N4 path). |
| `latin.html` | Lingua Latina — dashboard, SM-2 vocabulary, 100-question quiz, declension & conjugation labs, guided readings. |
| `spanish.html` | LinguaVault Español — dashboard, SM-2 vocabulary, 100-question quiz, grammar & conjugation labs, graded readings. |

Every app links back to the hub. The whole suite works offline after the first visit.

## Hub highlights

- **French by default** — the hub opens in French (`lv_lang` remembers an `en` switch), with a FR/EN toggle in the top bar.
- **Scene follows your local time.** Morning (05–10), midday (11–15), sunset (16–19) and night (20–04) each have their own sky, sun/moon position, stars, birds, sea reflection and `theme-color`. Transitions are animated and reduced-motion friendly.
- **Daily quote** that changes on every visit, in French or English.
- **Two rail tabs.** *Langues* holds the three course cards; *Minuteur* is its own panel with the concentration timer (15 / 25 / 45 minutes, pause/resume/reset, soft chime, last preset remembered, countdown in the tab title) plus focus shortcuts. The open tab and the timer session survive a reload.
- **Lo-fi player with one station per language** — `Sunset` (shared lo-fi), `Koto` (Japanese), `Forum` (Latin) and `Sevilla` (Spanish). The station is remembered and tints the cover art.
- **Keyboard shortcuts:** `M` music, `S` next station, `T` timer, `R` reset timer, `L` switch language, `1` Japanese, `2` Latin, `3` Spanish, `?` shortcut help.
- **PWA-ready:** installable, service-worker cached, works offline.

## Spanish highlights

The Spanish studio reuses the Latin shell with Spanish content and a warm terracotta accent:

- **Dashboard** — level and XP, streak, 14-day activity chart, smart next-step suggestions, weak-spot list, per-skill accuracy.
- **Vocabulaire SRS** — 96 built-in cards (nouns, verbs, adjectives, expressions, grammar) plus cards mined from readings. SM-2 scheduling with four ratings, interval previews, due/new/mature counts, searchable deck, type filters, TTS (`es-ES`) and mined-card deletion.
- **Exercices** — the 100-question QCM split into vocabulaire / genre & articles / conjugaison / traduction / grammaire (category + length filters, replay mistakes), a grammar lab of 42 prompts (articles, gender, plural, adjective agreement — typed or multiple choice, accent-insensitive), and a conjugation lab (11 verbs × presente / indefinido / imperfecto / futuro, write the form or identify tense + person).
- **Grammaire** — memo cards for articles, gender rules, plurals, ser vs estar and pronouns, detachable as floating windows.
- **Conjugaison** — endings table for the three groups, full conjugation tables for regular and irregular verbs, spoiler mode with click-to-reveal forms.
- **Lecturas** — four graded Spanish texts with clickable glossary, show/hide translation, text-to-speech, comprehension questions and "mark as read" XP.
- **Quality of life** — dark / light / rose themes, French UI, toasts, keyboard shortcuts, responsive sidebar + mobile bottom nav, deep links (`#dashboard`, `#vocabulaire`, …).
- **Your data** — JSON export/import, confirmed reset, everything local; Latin and Spanish progress are stored separately.

## Latin highlights

Latin now matches the Japanese app's feature level:

- **Dashboard** — level and XP, streak, daily activity chart (14 days), smart next-step suggestions, weak-spot list, per-skill accuracy.
- **Vocabulaire SRS** — 92 built-in cards (nouns, verbs, adjectives, grammar) plus cards mined from readings. SM-2 scheduling with four ratings (`À revoir / Difficile / Bien / Facile`), interval previews, due/new/mature counts, searchable deck, type filters, audio, and delete for mined cards.
- **Exercices** — the full 100-question QCM (category + length filters, replay mistakes), a declension lab (write the form or identify the case), and a conjugation lab (write the form or analyse it). Results feed XP, accuracy and the weak-spot list.
- **Déclinaisons & Conjugaisons** — memo cards, full tables, spoiler mode with click-to-reveal endings, and detachable floating cards.
- **Lectiones** — four graded Latin texts with clickable glossary, show/hide translation, text-to-speech, comprehension questions and "mark as read" XP.
- **Quality of life** — dark / light / rose themes, French UI, TTS via `speechSynthesis` (Italian voice fallback), toast notifications, keyboard shortcuts, responsive sidebar + mobile bottom nav, deep links (`#dashboard`, `#vocabulaire`, …).
- **Your data** — JSON export/import, confirmed reset, everything local.

## Japanese highlights

Kana Dojo, SM-2 flashcards, 28 grammar lessons, reading, conjugator, audio speed, themes, backups and shortcuts — plus a **← Hub** link in the top bar.

## Privacy & local data

Nothing leaves the device.

| Key | Used by | Contents |
| --- | --- | --- |
| `kotonoha_jp_studio_v1` | Japanese | Full Japanese progress |
| `linguavault_latin_v1` | Latin | XP, streak, SRS, misses, readings, prefs |
| `linguavault_spanish_v1` | Spanish | XP, streak, SRS, misses, readings, prefs |
| `lv_latin_theme` / `lv_spanish_theme` | Latin / Spanish | `dark` / `light` / `rose` |
| `lv_lang` | Hub | `en` / `fr` |
| `lv_timer_min` | Hub | Last timer preset (15 / 25 / 45) |
| `lv_rail_tab` | Hub | `lang` / `focus` |
| `lv_music_station` | Hub | `sunset` / `jp` / `la` / `es` |

Latin and Spanish progress can be exported and re-imported from the sidebar or dashboard. Resetting one app never touches the others.

## Run locally

```powershell
cd language_launcher
python -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/>. Opening the HTML files directly also works for most features, but the service worker and audio need HTTP.

There is no build step. Edit the HTML files directly.

## Offline cache

`sw.js` is cache-first. After changing any cached file, bump `CACHE_NAME` (currently `linguavault-v8`) so returning visitors receive the update. `ASSETS` lists every file that must be available offline.

## Files

```
index.html          Hub (scene, tabbed rail, timer, music stations, i18n, shortcuts)
japanese.html       KotoNoHa Japanese studio
latin.html          Lingua Latina studio
spanish.html        LinguaVault Español studio
manifest.json       PWA metadata
sw.js               Service worker / offline cache
assets/             Four lo-fi tracks + cover art
HANDOFF.md          Compact resume notes for a fresh chat
README.md           This file
```

## Changelog

### 2026-12-15 — Spanish studio, tabbed hub rail, language stations

- Added `spanish.html`: dashboard, 96-card SM-2 deck, 100-question quiz, 42-item grammar lab, 11-verb conjugation lab (4 tenses), five memo cards, four graded readings, themes, export/import and reset — stored under `linguavault_spanish_v1`.
- Hub rail split into **Langues** and **Minuteur** tabs (persisted in `lv_rail_tab`; arrow keys switch, `T`/`R` open the timer tab).
- Hub defaults to French, with all new copy translated (FR/EN) and `1`–`3` course shortcuts.
- Lo-fi player gained four stations — Sunset, Koto, Forum, Sevilla — each with its own track, cover tint and remembered station (`lv_music_station`, `S` cycles).
- Synthesised three seamless 60-second ambient loops (`assets/lofi-japanese.mp3`, `lofi-latin.mp3`, `lofi-spanish.mp3`).
- Added the Spanish course card to the hub, bumped the service-worker cache to `v8` and refreshed this README + `HANDOFF.md`.

### 2026-12-15 — Latin parity + hub time-of-day

- Rebuilt `latin.html` around a persistent app shell: top bar, sidebar, mobile bottom nav, six views and deep links.
- Added dashboard, XP/level/streak, 14-day chart, recommendations and weak spots.
- Added a 92-card SM-2 deck, review sessions, deck search/filter, mining from readings and mined-card deletion.
- Added four graded readings with glossary popovers, translations, TTS, quizzes and completion XP.
- Added themes, export/import/reset, toasts, keyboard shortcuts, help dialog and responsive layouts.
- Wired QCM and both drills into persistent accuracy and weak-spot tracking.
- Hub scene now changes with time of day (morning / midday / sunset / night), including scene label and `theme-color`.
- Added hub shortcut help (`?`), `1`/`2` course shortcuts, persisted timer preset, timer-done title and visibility refresh.
- Updated Latin card copy on the hub, added the hub link to Japanese, bumped the service-worker cache.

### Earlier

- Initial hub, Japanese studio, lo-fi player and offline support.

## Conventions

- Keep everything client-side and offline-capable.
- Preserve existing `localStorage` keys and progress; never reset data silently.
- Keep files UTF-8 (French accents and emoji).
- Don't commit or push unless explicitly asked.
- `HANDOFF.md` is the short, token-efficient way to resume work in a new chat.
