# HANDOFF — LinguaVault

_Last updated: 2026-12-15. Read this first; it resumes the project in a new chat._

## Status

Work is complete and browser-tested. **Nothing is committed yet.** The user asked for a
commit + push to GitHub as the final step: `git add -A && git commit && git push origin main`,
then open `https://github.com/coolr2loulou-source/language-launcher` in their browser.
Git credentials are cached (`git ls-remote origin HEAD` works); no `gh` CLI.

Changed: `index.html`, `japanese.html`, `latin.html`, `manifest.json`, `sw.js`, `README.md`,
`HANDOFF.md`; new: `spanish.html`, `assets/` (4 mp3s + cover).

## Current feature set

### Hub — `index.html`
- Time-of-day scene (morning/midday/sunset/night), daily quote, PWA, service worker.
- **French by default**: `let lang = localStorage.getItem("lv_lang") === "en" ? "en" : "fr"`.
  All copy exists in FR + EN; FR button first.
- **Rail tabs** `Langues` / `Minuteur` (`#railPanelLang`, `#railPanelFocus`, `.rail-tabs`),
  persisted in `lv_rail_tab`; left/right arrows switch; `T`/`R` open the timer tab.
- Timer lives in the Minuteur panel (15/25/45, persisted `lv_timer_min`, chime, title countdown).
- **Music stations** in the player: `sunset` (`lofi-sunset.mp3`), `jp`, `la`, `es`;
  `STATIONS`, `applyStation()`, `cycleStation()`, chips `#musicStations`, tint via
  `data-station`, stored in `lv_music_station`; `S` cycles, `M` toggles play.
- Shortcuts: `M S T R L 1 2 3 ?`; 3 course cards (Japonais/Latin/Espagnol), count `03`.

### Spanish — `spanish.html` (new)
Clone of the Latin shell, French UI, terracotta accent (`--ac: #e98a63` dark / `#b3522c` light).
- Storage: `linguavault_spanish_v1`, theme `lv_spanish_theme`; TTS `es-ES`.
- Same view ids as Latin to reuse code: `dashboard`, `exercices` (`#tab-q`), `declinaisons`
  → **Grammaire** (`#tab-d`), `conjugaisons` (`#tab-c`), `vocabulaire` (`#view-vocab`),
  `lectiones` → **Lectures** (`#view-lect`).
- Deck `SPANISH_DECK`: 96 cards (46 noms, 20 verbes, 18 adjectifs, 7 expressions, 5 grammaire).
- `RAW_Q`: 100 questions (V30 / D18 / C26 / T16 / G10), correct answer always at index 0,
  shuffled at render; ends with `.map(row => ({ c, q, a: row.slice(2,6), e }))` — keep that line.
- Grammar lab (`GRAMMAR_ITEMS`: 42 = 12 articles, 18 accord, 12 pluriel), sections
  `gram-drill` (tab q) + memo cards `memo-articles|genre|pluriel|serestar|pronoms` (tab d).
- Conjugation lab: `VERBS` 11 entries × `P/F/I/X` (presente/indefinido/imperfecto/futuro),
  `PERSONS`, sections `conj-rec` + `conj-tables` (tab c). `.end` spans → spoiler mode works.
- Readings: 4 (`mercado`, `familia`, `madrid`, `viaje`) with vocab popovers, mining, TTS,
  translation toggle, comprehension answers, mark-read +15 XP.
- `awardDrill("dec"|"verb", …)` feeds dashboard "Grammaire" / "Conjugaison" stats.
- Data lives in `C:\Users\Raphael\AppData\Local\Temp\opencode\spanish_content.js`
  (already spliced into `spanish.html`; the build scripts `build_spanish.py` and
  `splice_spanish.py` live beside it — rerun only if rebuilding from Latin).

### Latin / Japanese
Unchanged this round (Latin is the template; Japanese only has the ← Hub link).

## Verified
- `node --check` on every extracted `spanish.html` script.
- Spanish, desktop + 390 px, no horizontal overflow, no console errors:
  dashboard, QCM (chips counts, keyboard 1–4/Enter, answer feedback), grammar lab
  (write/choose, hint, streak, XP + misses), conjugation lab (write/choose, 11 verb chips,
  7-row tables), SRS (new card → flip → rate, XP, next card), readings (open, glossary,
  mine-to-deck, answer, translation, mark read), spoiler, detach/dock + empty notes, themes.
- Hub: FR default, rail tabs + `lv_rail_tab`, stations + `lv_music_station`, `S` cycle,
  shortcuts sheet (9 rows), 3 cards, mobile 390 px.
- `sw.js` → `linguavault-v8` and `ASSETS` includes `spanish.html` + all four mp3s.

## Gotchas
- Client-side/offline only — no build step, no CDN.
- Never wipe `kotonoha_jp_studio_v1`, `linguavault_latin_v1`, `linguavault_spanish_v1`.
- `spanish.html` keeps Latin's internal ids (`tab-d`, `lectiones`, `VIEWS`) on purpose.
- Files are UTF-8; PowerShell may mangle accents — trust the read/edit tools.
- Cache-first SW: test with `?v=N` or bump `CACHE_NAME`.
- Update `README.md` + this file and bump `CACHE_NAME` after future changes.
