# GSU typing pages in other languages: the data format (v1, Dec 27 2026)

One JSON file per language: `tools/typing-lang/data/<code>.json` (UTF-8, NFC). The page generator and the
engine read ONLY this file plus the layout file it names. Check your file with
`python3 tools/typing-lang/validate.py tools/typing-lang/data/<code>.json` until it prints `OK`.

```
{
 "code": "ru",                  BCP-47 tag (used for lang="")
 "slug": "russian",             the page becomes typing-russian.html
 "english": "Russian",
 "native": "Русский",           the language's own name for itself
 "dir": "ltr",                  "rtl" for Arabic
 "join": false,                 true when letters join or stack (Arabic, Devanagari): the page never cuts a word into colored pieces
 "mode": "keys",                "keys" = typed with the language's own layout. "spell" = typed in Latin letters (pinyin, romaji) on a US keyboard
 "layout": "ru-t-k0-windows",   a file in tools/typing-lang/layouts/ (made from Unicode CLDR by tools/typing-lang/cldr2keys.py; never typed from memory).
                                mode "spell" uses "en-t-k0-windows"
 "layoutEnglish": "Russian (standard)",
 "layoutNote": "One plain English sentence about this layout.",
 "font": "CSS font-family list of fonts that ship with phones and computers (no web fonts, nothing to download)",
 "lessons": [ ... ],
 "ui": { ... }
}
```

## lessons
Three levels, Gene's Trifurcation Road: `good` (keys), `better` (words), `best` (sentences; the page deals them without end).

```
{"id":"k1","level":"good","english":"Home row","native":"<same, in the language>","items":["фыва олдж", "..."]}
{"id":"w1","level":"better","english":"Everyday words","native":"...","items":[{"t":"привет","en":"hello"}, ...]}
{"id":"s1","level":"best","english":"Sentences","native":"...","items":[{"t":"...","en":"..."}, ...]}
```
- good: 4 to 6 lessons that walk the keyboard in a teaching order (home row first, then the row above, the row below,
  then Shift and accents or marks). Each lesson 6 to 10 items; each item 10 to 30 characters; a plain string.
  Use only keys already taught in this or an earlier lesson.
- better: 80 or more words in all (1 to 3 lessons). Each item `{"t": word or two-word phrase, "en": English meaning}`.
- best: 24 or more sentences in one lesson. Each `{"t": sentence, "en": English meaning}`, 20 to 70 characters.
- mode "spell": an item's text is a list of units instead of a string: `{"u":[["你","ni","nǐ"],["好","hao","hǎo"]],"en":"hello"}`.
  A unit is `[what is shown, what may be typed (choices split by |, lower-case a-z only, or one punctuation key), the reading shown under it (optional)]`.
  Example Japanese: `["し","shi|si"]`, `["。","."]`. Good-level items are also unit lists.

### what the text may contain
- mode "keys": ONLY characters the named layout can type on a plain US-shape keyboard: the normal, Shift and AltGr levels
  and dead-key results. Keys that US-shape keyboards do not have (codes IntlBackslash, IntlRo) are NOT allowed. Space is allowed.
  The validator tells you which character fails.
- Original everyday sentences written for this page: home, work, learning, food, weather, family, travel, kindness.
  No lines from books, songs, poems, films, scripture or sayings. No real people, brands, politics, religion, money advice,
  health advice, web addresses or emoji. Suitable for a child and for an adult. About a 6th-grade reading level.
- Correct, natural, standard language a native teacher would accept. Arabic: Modern Standard Arabic, no short-vowel marks.
  Chinese: Simplified characters, Mainland usage. Hindi: standard Hindi in Devanagari, typed in logical order.
- NFC normalized. No tabs, no line breaks, no double spaces, no leading or trailing space.

## ui
The page is in plain English; these strings are shown beside the English so a native speaker can use it too.
Give every id, in the target language (short, plain):
h1 ("Typing Practice in <language>"), sub ("Learn the keys, then words, then sentences."), start ("Click here, then type"),
keys ("Keys"), words ("Words"), sentences ("Sentences"), good ("Good"), better ("Better"), best ("Best"),
endless ("It never ends"), wpm ("Words a minute"), right ("Right"), time ("Time"), slips ("Slips"),
nextkey ("Next key"), again ("Type it again"), next ("Next"),
showkeys ("Show me the keys (works on any keyboard)"), mykb ("My keyboard is already set to <language>"),
phone ("On a phone, switch the phone keyboard to <language>."), done ("Well done."), meaning ("In English"), more ("More languages")

## rules for everything on these pages (owner's standing rules)
American English. No emoji. No text under 7 pt. No web addresses except GSU's own. Nothing for the visitor to download.
Never say GENO reads books. Do not promise results (no "you will be fluent").
