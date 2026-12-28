# GSU typing practice in other languages

Pages: `typing-<slug>.html` (one per language) and `typing-languages.html` (the hub). Never edit them by hand.
Engine: `js/gsu-typing-lang-1.0.0.js`. Data: `data/<code>.json`. Keyboard layouts: `layouts/*.json` (from Unicode CLDR release 43).

## Add a language
1. Read `FORMAT.md`. Write `data/<code>.json` in that format. A native-level reader should check the wording.
2. If the layout is not in `layouts/`, get the CLDR release-43 file `keyboards/windows/<id>.xml` and run
   `python3 tools/typing-lang/cldr2keys.py <file.xml>`. Never type a layout from memory.
3. `python3 tools/typing-lang/validate.py tools/typing-lang/data/<code>.json` until it prints OK.
4. `python3 tools/typing-lang/build.py tools/typing-lang/data/<code>.json`. It writes the page, rewrites the hub, and prints
   the sitemap rows. Add the new row to `sitemap.xml` yourself.
   A mode "spell" language also needs its line in `ABC` and `SHORT` at the top of `build.py`.
5. `python3 tools/typing-lang/test.py <slug>` (needs node, Python Playwright and Chrome). It must end with ALL TESTS PASSED.
   Look at the pictures it saves (`TL_SHOTS`, default `/tmp/typing-shots`).

## Change wording
Edit the data file, then steps 3 to 5. To rebuild every page: `python3 tools/typing-lang/build.py tools/typing-lang/data/*.json`.

## Change the engine
Published engine files are cached: copy to a new version number, change `ENGINE`, `DATE` and `LASTMOD` in `build.py`
(and the "engine v" text there, and the file name in `test_core.js`), rebuild every page, run every test.

## Good to know
- The Google tag and the `gsu:tool-used` listener are copied from `typing-practice.html` at build time. The build stops if they are missing.
- A key that types several letters at once (Arabic lam-alef, Hindi joined letters) is lit only after its text appears in a key lesson.
  Typing the single letters is always right too.
- Pinyin and romaji choices such as `nn|n`: one n waits; a second n completes it, and so does the first key of the next unit.
