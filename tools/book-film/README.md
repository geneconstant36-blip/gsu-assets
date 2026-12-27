# GSU book film kit (for Claude)

Gene, Dec 27 2026, 2:49 pm PT: a 40-second silent film is a standard part of every new book page.
("I am VERY, VERY impressed with your silent film idea! I do hope you find different ways to utilize this.")

What the film is: 40 seconds, 1280 x 720, no sound, H.264, about 1 MB. The book's cover at the left with five
progress bars; a title card; five scenes of one gold heading and up to four short lines; an end card that says
"Read Chapter 1 free" with the book's free-page address. It plays only when the visitor presses Play
(a still picture with Play: no animated banner, no large download). The same words are printed under it.

Rules the template keeps for you: no text under 50 px on the 720 px frame (it stops with "too wide at 50 px"
if a line cannot fit: shorten the line, do not shrink it); the real GENO head only; GSU addresses only; no sound;
no promise of a result; say only what the book and its free pages really hold.

## Make a film for a book

1. Copy the book's cover next to these files: `cp ../../covers/SLUG-cover-900.jpg .`
2. Copy `teach-one.json` to `SLUG.json` and edit it: `cover` (the file from step 1), `kicker`, `title`
   (one to three short lines), five `scenes` (`h` = heading, `lines` = up to four lines, optional `accent` =
   the number of the line to light, counted from 0), and `end` (`head`, `url` lines, `notes`).
3. Test frames, then LOOK at them: `SPEC=SLUG.json python3 film3.py still 2 6 12 18 24 30 37`
4. The film: `SPEC=SLUG.json OUT=SLUG-film.mp4 python3 film3.py film` (about two minutes)
5. The poster (the title frame): `SPEC=SLUG.json OUT=SLUG-film-poster.jpg python3 film3.py poster`
6. Move the two finished files to `/img/` in this repository. Do not commit test frames or the cover copy.

Needs: Python with Playwright, Google Chrome at /usr/bin/google-chrome, ffmpeg, the Liberation Sans font.

## Put it on the pages

A. The free Chapter 1 page on the read site (`SLUG-book.html`): insert this block just before `<article id="ch">`
   and write the "In words" line from the film's own scenes.

    <section id="book-film" aria-labelledby="book-film-h" style="margin:0 0 26px"><h2 id="book-film-h" style="text-align:center">The book in 40 seconds</h2>
    <video controls muted playsinline preload="none" poster="/img/SLUG-film-poster.jpg" width="1280" height="720" aria-describedby="book-film-t" style="display:block;width:100%;height:auto;background:#000;border:2px solid var(--gold);border-radius:14px"><source src="/img/SLUG-film.mp4" type="video/mp4"></video>
    <p id="book-film-t" style="color:var(--dim);font-size:16px;line-height:1.5">In words: ... The film has no sound.</p></section>

B. The main-site book page (www /books/SLUG): add ONE row to `/data/book-films.json`:

    ["/books/SLUG", "Book name", "/img/SLUG-film.mp4", "/img/SLUG-film-poster.jpg", "In words: ... The film has no sound."]

   Nothing else. The site script (gsuadsaccountsetup 1.5.52, live since Dec 27 2026 3:11 pm PT) loads
   `/js/gsu-book-film-1.0.1.js` on every /books/ page; it reads that list and puts the film just above Chapter 1.
   No Webflow change and no site publish are needed for a new film. To keep the film off one book page,
   put `data-gsu-nofilm` on its body tag.

C. Check: the mp4 and poster answer on read.globalsovereignuniversity.org; open both pages at phone and desktop
   width; press Play; the film runs 40 seconds; no script errors; nothing scrolls sideways.

A film play is counted in Google Analytics only (event `book_film_play`). It is not counted as an ad result.

The first three films (Dec 27 2026): Teach One, ASVAB in Plain Words Book 1 and Book 2.
The Teach It page films (English and Spanish) were made with an older one-off page, not this template.
