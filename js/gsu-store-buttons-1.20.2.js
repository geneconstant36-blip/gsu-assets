/* GSU Store Buttons 1.20.2 — Global Sovereign University
   1.20.2 (Dec 20 2026, Claude, main chat; the Chancellor said yes on a call, 12:04 pm PT): AMAZON PAPERBACK BUTTONS RETIRED.
     (1) No book page draws 'Paperback on Amazon — $price' any more (KDP closed Oct 22; the prices were Amazon-era and some
     disagreed with IngramSpark, e.g. Residential Framing $19.99 vs IngramSpark $24.99). PAPERBACK stays below as a record only.
     Pages with a Share & Sell link keep 'Buy the paperback from GSU'; the rest show the GSU ebook until a link exists.
     (2) residential-framing added to INGRAM (Share & Sell link from the Chancellor's own message, $24.99, as on /residential-framing-class).
     (3) Any Amazon paperback button left by an older copy is removed on every book page, not only INGRAM pages.
     (4) GSU AMAZON OFF 1.7.0-books runs here first, on /books/ pages only: same as bundle part 03 (1.6.0) except that no book
     page gets an Amazon title/cover link or Amazon button, and each page's own Amazon paperback link is removed. It sets
     window.__gsuAmazonOff, so the footer bundle's copy (loaded deferred) stands down on book pages; other pages unchanged.
     The old 1.9.0 copy was taken off the Books template the same day. Rollback: 1.20.1 (and re-add 1.9.0 to the template).
   1.20.1 (Dec 17 2026, Claude, the Chancellor's single chat): PAPERBACKS SOLD BY GSU. (1.20.1: the title/cover link styles get their own style element, because the 1.9.0 copy still on the template injects #gsu-store-css first; 1.20.0 lived nine minutes with an underlined title.) New INGRAM map, by /books/ slug: the
     IngramSpark Share & Sell purchase link the Chancellor created for each title (Ecommerce > Create Purchase Link, link name
     GSU + last four ISBN digits, priced at the title's own US list price). On a page in INGRAM the paperback button reads
     'Buy the paperback from GSU — $price' and opens the Share & Sell page; the Amazon paperback button is NOT drawn for that
     page (the Chancellor's Dec 17 ruling: one paperback path per title, Amazon removed where GSU can sell it), and the book's
     title and cover link to the same page, as they did to Amazon. AMAZON OFF 1.6.0 (site footer bundle 1.0.2) stops decorating
     these pages with Amazon. Pages not yet in INGRAM keep their Amazon paperback button until their link exists.
     Every 'Buy the paperback from GSU' click sends GA4 gsu_paperback_click (channel ingramspark) and the Google Ads 'Buy from GSU
     click' conversion with the paperback price. Table of record: read site data/gsu-paperback-links.json. Rollback: 1.19.35.
   1.19.34 (Dec 12 2026, Claude): ADD business-of-the-trade (Business of the Trade, new edition, ebook $3.99). No other change. Rollback: 1.19.31.
   1.19.31 (Dec 12 2026, Claude): ADD interior-painting (Interior Painting and Wall Refreshes: From Planning to a Flawless Finish, ebook $3.99). No other change. Rollback: 1.19.30.
   1.19.30 (Dec 12 2026, Claude): ADD karaoke-everything (KARAOKE Everything, ebook $3.99). No other change. Rollback: 1.19.29.
   1.19.29 (Dec 12 2026, Claude, the Chancellor's single chat): ADD two-ledgers (Two Ledgers: What Counts and What Matters, ebook $3.99) and concrete-and-masonry (Concrete and Masonry: From Mix to Cure, ebook $3.99). No other change. Rollback: 1.19.28.
   1.19.28 (Dec 11 2026, Claude, the Chancellor's single chat): ADD money-is-a-tool (Money Is a Tool for a Free Life, ebook $3.99). No other change. Rollback: 1.19.27.
   1.19.27 (Dec 11 2026, Claude, the Chancellor's single chat): FIX. The paperback button's AMAZON OFF mark is now the button's own href instead of 1. AMAZON OFF 1.5.0 (site footer) skips a link only when the mark equals its href, so paperbacks missing from its ALLOW list (all 20 added in 1.19.26) were being rewritten to a 'Read it free here' link. No other change. Rollback: 1.19.26.
   1.19.26 (Dec 11 2026, Claude, the Chancellor's single chat): 20 IngramSpark paperbacks newly seen on Amazon added to PAPERBACK. Source: the Chancellor's two saved Amazon search pages of Dec 11 ('gene constant book', 26 results), each line bylined Gene A Constant; ASIN read from each result's own product link and its search rank, price as Amazon shows it, ISBN-13 from the IngramSpark title list. Left out on purpose because Amazon shows them as Currently unavailable: SELF-RELIANT Issue 1, Moral Arithmetic, Trivium Rhetoric. Built on 1.19.25. No other change. Rollback: 1.19.25.
   1.19.25 (Dec 11 2026, Claude, the Chancellor's single chat): GSU Bookstore button added for The Educational Paradigm Shift (/books/the-educational-paradigm-shift, constantgene.gumroad.com/l/the-educational-paradigm-shift, $3.99). Built on 1.19.24. No other change. Rollback: 1.19.24.
   1.19.24 (Dec 10 2026, Claude, the Chancellor's single chat): GSU Bookstore button added for Civics Without Apology (/books/civics-without-apology, constantgene.gumroad.com/l/civics-without-apology, $3.99). Built on 1.19.23. No other change. Rollback: 1.19.23.
   1.19.23 (Dec 9 2026, Claude, the Chancellor's single chat): GSU Bookstore button added for Civics Is a Verb (/books/civics-is-a-verb, constantgene.gumroad.com/l/civics-is-a-verb, $3.99). Built on 1.19.22. No other change. Rollback: 1.19.22.
   1.19.22 (Dec 9 2026, Claude, the Chancellor's single chat): GSU Bookstore button added for Genetics: Homeschool Edition (/books/genetics-homeschool-edition, constantgene.gumroad.com/l/genetics-homeschool-edition, $3.99). Built on 1.19.21. No other change. Rollback: 1.19.21.
   1.19.21 (Dec 9 2026, Claude, the Chancellor's single chat): GSU Bookstore button added for SELF-RELIANT, Issue 1 (/books/self-reliant-issue-1, constantgene.gumroad.com/l/self-reliant-issue-1, $3.99). No other change.
   1.19.20 (Dec 7 2026, Reading Claude): 2 IngramSpark paperbacks newly seen on Amazon added to PAPERBACK: Fractured Words, Fractured Worlds (/books/fractured-words-fractured-worlds, B0HPDQN45F, $14.99) and Freedom's Ring and Light (/books/freedoms-ring-and-light, B0HTSWRNX4, $23.99). Source: the Chancellor's three saved Amazon search pages of Dec 7, 10:11 AM ('gene constant'), ASIN from each line's own product link. All 33 other paperbacks on those pages already listed, prices unchanged. Math as a Language (B0HQBLMVLL) shows 'See options', no Amazon price: not added. Built on 1.19.18. No other change. Rollback: 1.19.18.
   1.19.18 (Dec 4 2026, Reading Claude): Basic Principles of Logic added to STORE (/books/basic-principles-of-logic, Gumroad basic-principles-of-logic, $3.99). Built on 1.19.17. No other change. Rollback: 1.19.17.
   1.19.17 (Dec 4 2026, Reading Claude): The Little Economy added to STORE (/books/the-little-economy, Gumroad the-little-economy, $3.99). Built on 1.19.16. No other change. Rollback: 1.19.16.
   1.19.16 (Dec 3 2026, Reading Claude): Freedom's Ring and Light added to STORE (/books/freedoms-ring-and-light, Gumroad freedoms-ring-and-light, $3.99). Built on 1.19.15. No other change. Rollback: 1.19.15.
   1.19.15 (Dec 3 2026, Reading Claude): two new /books pages that had Gumroad listings but no page: fractured-words-fractured-worlds and morals-character-values added to STORE ($3.99). Built on 1.19.14. No other change. Rollback: 1.19.14.
   1.19.14 (Dec 3 2026, Reading Claude): Moral Arithmetic added to STORE (/books/moral-arithmetic, Gumroad moral-arithmetic, $3.99; PDF and EPUB). Paperback not yet on Amazon. Built on 1.19.13. No other change. Rollback: 1.19.13.
   1.19.13 (Dec 3 2026, Reading Claude): three new /books pages the Chancellor asked to finish: Raising a Little Communist, 50 Ways to Master the Digital Age, 50 Essential Tools to Think for Yourself. Added to STORE (Gumroad raising-a-little-communist, 50-ways-to-master-the-digital-age, think-for-yourself, $3.99) and PAPERBACK (B0HTH868XV $29.99, B0HRQNRRN3 $17.99, B0HS8ZHBDT $39.99, from the Chancellor's Amazon search pages of Dec 3). Built on 1.19.12. Rollback: 1.19.12.
   1.19.12 (Dec 3 2026, Reading Claude): 2 IngramSpark paperbacks newly seen on Amazon added to PAPERBACK: The Dignity of the Deal (B0HTGYT42Q, $19.99), The Efficiency Classroom (B0HTGMT6W1, $16.99). Source: the Chancellor's four saved Amazon search pages of Dec 3, 12:16-12:18 PM ('gene constant'), ASIN from each line's own product link, price as Amazon shows it. All 44 earlier ASINs (46 with these two) are on those pages; prices unchanged. Not added (no /books page yet): 50 Essential Tools to Think for Yourself (B0HS8ZHBDT $39.99), 50 Ways to Master the Digital Age (B0HRQNRRN3 $17.99), Raising a Little Communist (B0HTH868XV $29.99). Math as a Language shows Out of Print on Amazon: not added. Built on 1.19.11. Rollback: 1.19.11.
   1.19.11 (Dec 3 2026, Reading Claude): The HVAC Apprentice's Field Guide added to STORE (/books/hvac-apprentices-field-guide, Gumroad hvac-apprentices-field-guide, $3.99; PDF and EPUB). Built on 1.19.10. No other change. Rollback: 1.19.10.
   1.19.10 (Dec 3 2026, Reading Claude): Beyond the Sword added to STORE (/books/beyond-the-sword, Gumroad beyond-the-sword, $3.99; PDF and EPUB). Built on 1.19.9. No other change. Rollback: 1.19.9.
  1.19.9 (Dec 3 2026, Plumbing Book Claude): Principles of Professional Plumbing added to STORE (/books/principles-of-professional-plumbing, Gumroad principles-of-professional-plumbing, $3.99; PDF and EPUB, published Dec 3 on the Chancellor's word). Built on 1.19.8. No other change. Rollback: 1.19.8.
   1.19.8 (Dec 3 2026, Reading Claude): Science Explorer's Guide added to STORE (/books/science-explorers-guide, Gumroad science-explorers-guide, $3.99; PDF and EPUB, published by the Chancellor Dec 3). Built on 1.19.7. No other change. Rollback: 1.19.7.
   1.19.7 (Dec 3 2026, Trilogy Claude): The Sovereign Patient Trilogy added to STORE (/books/the-sovereign-patient, /books/the-sovereign-caregiver, /books/the-sovereign-household; Gumroad same slugs, $3.99; PDF and EPUB, published on the Chancellor's word Dec 2). Rollback: 1.19.6.
   1.19.6 (Dec 2 2026, Rumination/Arguing Claude): Entrepreneurship Basics added to STORE (/books/entrepreneurship-basics, Gumroad entrepreneurship-basics, $3.99; PDF and EPUB, published Dec 2 on the Chancellor's word).
   1.19.5 (Dec 1 2026, Rumination/Arguing Claude): Arguing Like Free People added to STORE (/books/arguing-like-free-people, Gumroad arguing-like-free-people, $3.99; PDF and EPUB, published on the Chancellor's word Dec 1). Built on 1.19.4. No other change. Rollback 1.19.4 asset 6b0e7f0a1e6432c7d8c66aae.
   1.19.4 (Dec 1 2026, Reading Claude): Phonemic Awareness: The Sounds Inside the Words added to STORE (/books/phonemic-awareness, Gumroad phonemic-awareness, $3.99; PDF and EPUB, published by the Chancellor Dec 1). Built on 1.19.3. No other change. Rollback 1.19.3 asset 6b0e74dfa36c291cd3ff1531.
   1.19.3 (Nov 30 2026, Math Claude): The Art and Mechanics of Barter added to STORE (/books/the-art-and-mechanics-of-barter, Gumroad the-art-and-mechanics-of-barter, $3.99; PDF and EPUB, published Nov 30 on the Chancellor's word). Built on 1.19.2. No other change. Rollback 1.19.2 asset 6b0e34a4fe9e390f350f6976.
   1.19.2 (Nov 30 2026, Math Claude): Applied Trades Geometry added to STORE (/books/applied-trades-geometry, Gumroad applied-trades-geometry, $3.99; PDF and EPUB, published Nov 30 on the Chancellor's word). Built on 1.19.1. No other change. Rollback 1.19.1 asset 6b0dc6a01197b9997d24115b.
   1.19.1 (Nov 30 2026, Math Claude): Job-Site Math added to STORE (/books/job-site-math, Gumroad job-site-math, $3.99; PDF and EPUB, published Nov 30 on the Chancellor's word). Built on 1.19.0. No other change. Rollback 1.19.0 asset 6b0d25efbb5b9270d53257b5.
   1.19.0 (Nov 29 2026, Reading Claude): 21 more IngramSpark paperbacks seen on Amazon added to PAPERBACK (26 /books pages, because
     five books have two pages, mapped the same way as STORE). Source: the Chancellor's three saved Amazon search pages of Nov 29,
     11:18 PM ('gene constant'), each line bylined Gene A Constant, ASIN read from the page's own product link, price as Amazon shows it.
     Added: 50 Ways to Master Human Communication, AI + TPM, Anxiety and Fear, Asymmetrical Local Marketing, Creating Tomorrow's
     Opportunities, Critical Thinking for Kids, ISO 9000, Modern TPM, Predatory Human Behavior, Read the Room, Risk-Based
     Manufacturing, SHE TPM, TPM 2.0, The Ceiling Tile Installer's Blueprint, The Knowledge Worker's TPM, The Stonemason's
     Discipline, The Ultimate Guide to Understanding Blueprints, The Unschooling High School Handbook, Thought Soup, TQMain,
     Translating the Divide. The 23 existing lines were checked against the same pages: ASINs and prices unchanged.
     Not added (no /books page): 50 Essential Tools to Think for Yourself, 50 Ways to Master the Digital Age; Fractured Words has
     its own page /fractured-words. FIX: when an older copy (1.9.0) had already drawn the button box, this script added only the
     ebook button, so a paperback missing from 1.9.0's list never showed; it now adds the paperback button to that box too.
     No other change. Rollback 1.18.3 asset 6b0d2341d31a924853e13bcd.
   1.18.3 (Nov 29 2026, Math Claude): Trades Algebra added to STORE (/books/trades-algebra, Gumroad trades-algebra, $3.99; PDF and EPUB, published Nov 29 on the Chancellor's word). No other change. Rollback 1.18.2 asset 6b0d100e30a40ad4d5c01ec9.
   1.18.2 (Nov 29 2026, Book Builder chat): Dictionary of Equivalence added to STORE (/books/dictionary-of-equivalence, new page; Gumroad dictionary-of-equivalence, $3.99; PDF and EPUB, published Nov 29). No other change. Rollback 1.18.1 asset 6b0d06250fd102e345faba99.
   1.18.1 (Nov 29 2026, Book Builder chat): Digital Farm note now says PDF and EPUB, like The 12 Freedoms. No other change. Rollback 1.18.0 asset 6b0d05ae1504e27a4e18b79a.
   1.18.0 (Nov 29 2026, Book Builder chat): Digital Farm added to STORE (/books/digital-farm-7, Gumroad digital-farm, $3.99; PDF and EPUB, published by the Chancellor Nov 29). No other change. Rollback 1.17.0 asset 6b0c588224b77ceac511699c.
   1.17.0 (Nov 29 2026, Math Claude): seven older TPM /books pages had no Buy button although their books sell on Gumroad. Added: safety-health-and-environment-she-tpm -> she-tpm, autonomous-maintenance-am and autonomous-maintenance-am-2 -> autonomous-maintenance, office-tpm-total-productive-maintenance -> knowledge-workers-tpm, total-productive-maintenance-book-7 -> iso-9000-quality-management, total-productive-maintenance (Book 6, Total Quality Maintenance) -> tqmain-duo-core-model, risk-based-thinking-rbt -> risk-based-manufacturing. $3.99 each. No other change. Rollback 1.16.0 asset 6b0b208118c930623406a803.
   1.16.0 (Nov 28 2026, website-SEO chat): the five History of the Americans /books pages had no Buy button although all five books are live on Gumroad at $3.99 (checked in a browser Nov 28). Added: /books/history-of-the-americans-vol-1-of-5 -> volume-1, /books/history-of-the-americans-ii -> volume-2, /books/history-of-the-americans (page title says Volume III) -> volume-3, /books/history-of-the-americans-iv -> volume-4, /books/history-of-the-americans-for-kids -> for-kids. No other change. Rollback 1.15.1 asset 6b0a89c9faeb92e84e21f1a7.
   1.15.1 (Nov 27 2026): fix. The old 1.9.0 copy still applied to the Books template can draw a paperback-only box first; 1.15.0 then saw the box and stopped, so Every Way We Speak and 60 Resources showed no ebook button. Now, if the box exists without a Buy from GSU button, the ebook button and its note are added at the top of that box. No other change. Rollback 1.15.0 asset 6b0a88fc4a16a54c847e5ade.
   1.15.0 (Nov 27 2026): four /books pages that had a Gumroad listing but no Buy button: The Shellbreaker Protocol (/books/the-shellbreaker-protocol, Gumroad shellbreaker-protocol), Every Way We Speak (/books/every-way-we-speak), Critical Thinking for Kids (/books/critical-thinking-for-kids), 60 Resources to Create or Grow Your Business (/books/60-resources-to-create-or-grow-your-business, Gumroad 60-resources). $3.99 each, all published. Found by a live audit of every Gumroad title. No other change. Rollback 1.14.0 asset 6b0a85cceddb0b21c3bdfb6e.
   1.14.0 (Nov 27 2026): Resilience and Coping with Failure added to STORE (/books/resilience-and-coping-with-failure, Gumroad resilience-and-coping-with-failure, $3.99; PDF and EPUB, published Nov 27). No other change. Rollback 1.13.0 asset 6b091f8bb158874955f5ba58.
   1.13.0 (Nov 26 2026): The Reading Climb (rebuilt 160-page edition) added to STORE (/books/the-reading-climb, Gumroad the-reading-climb, $3.99; PDF and EPUB, published by the Chancellor Nov 26) and to PAPERBACK (ASIN B0HST9S6G4, $14.99, read from the Chancellor's Amazon search page of Nov 24). No other change. Rollback 1.12.0 asset 6b0357898d677b5359212cf4.
   1.12.0 (Nov 22 2026): Envy and the Poison of a Victim Mentality (/books/envy-and-the-poison-of-a-victim-mentality) and The 12 Freedoms (/books/the-12-freedoms) added to STORE, $3.99 each; both ebooks published on Gumroad Nov 22 by the Chancellor. No other change. Rollback 1.11.0 asset 6afe0d3ef9ca47fe5b76e5b5.
   1.11.0 (Nov 18 2026): TPM Books 6 to 10 added to STORE by their Gumroad slugs (knowledge-workers-tpm, she-tpm, tqmain-duo-core-model, risk-based-manufacturing, iso-9000-quality-management), $3.99 each, so each gets its Buy button the day its /books page is published. Book 6's page published Nov 18. Rollback 1.10.0 asset 6afe0769cd06ebb7491f033d.
   1.10.0 (Nov 18 2026): The Efficiency Classroom, Book 11 of the TPM series, added to STORE (/books/the-efficiency-classroom, Gumroad the-efficiency-classroom, $3.99); ebook published Nov 18. Rollback 1.9.0 asset 6afccc602db3d3f8e7f9df9f.
   1.9.0 (Nov 17 2026): Translating the Divide added to STORE (/books/translating-the-divide, Gumroad translating-the-divide, $3.99). Rollback 1.8.0 asset 6afcb6a145c281e5530bfa28.
   1.8.0 (Nov 17 2026): Thought Soup: Recipes for a Sovereign Life added to STORE (/books/thought-soup, Gumroad thought-soup,
     $3.99); its /books page was published Nov 17. Paperback accepted by IngramSpark Nov 16; add its PAPERBACK line only after
     it is seen on Amazon. Rollback: 6af9fe4a73cad3669b0b25d2_gsu-store-buttons-1.7.0.js
     sha384-IVUibbVWWZ6nEK7RA5tX0IqtjGu0DByZ/ir/ULbL93ruvFZ/XjQSvvnrMTZZNtG/
   1.7.0 (Nov 15 2026): The Industry 5.0 Field Manual, Book 12 of the TPM series, added to STORE (/books/industry-5-field-manual,
     Gumroad industry-5-field-manual, $3.99), its ebook published on Gumroad Nov 15 on the Chancellor's word. Paperback
     accepted by IngramSpark Nov 14; add its PAPERBACK line only after it is seen on Amazon.
     Rollback: 6af9f201f610cfffbef754d1_gsu-store-buttons-1.6.0.js
     sha384-36MAU/YhPAi2Lf+7u08RckU5F6apePFLnlkc3thZmiheHP/LRrNB3TxMRNZLMMSY
   1.6.0 (Nov 15 2026): Autonomous Maintenance, Book 5 of the TPM series, added to STORE (/books/autonomous-maintenance,
     Gumroad autonomous-maintenance, $3.99), its ebook published on Gumroad Nov 15 on the Chancellor's word. Paperback
     accepted by IngramSpark Nov 15; add its PAPERBACK line only after it is seen on Amazon.
     Rollback: 6af89861848599f43feec98d_gsu-store-buttons-1.5.0.js
     sha384-q8WacBcvvKUnOO6wNR1pIVrLxbuOuCfxKszjlNBPMPWBi5q3Ph1khT29NjTVdAm4
   1.5.0 (Nov 14 2026): Asymmetrical Local Marketing added to STORE (/books/asymmetrical-local-marketing,
     Gumroad asymmetrical-local-marketing, $3.99), its ebook published on Gumroad Nov 14. Paperback is at IngramSpark;
     add its PAPERBACK line only after it is seen on Amazon. Rollback: 6af8811084c793d7549a6116_gsu-store-buttons-1.4.0.js
     sha384-ZG5bmm1OouxnxrVUPf1zMRVJyuye8LBrhOpPOMpGijX0MDDDC5klXF0AtTGNghkc
   1.4.0 (Nov 14 2026): seven paperbacks seen on Amazon (the Chancellor's saved search page, Nov 14, 7:27 AM, each line
     bylined Gene A Constant, ASIN from the page's own links) added to PAPERBACK with Amazon's prices: The Broken Mirror
     $24.99, Desirable Difficulty $19.99, Surprise Is Constant $27.99, 28 Ways to Learn to Read $13.99, 50 Ways to Learn a
     Trade $19.99, 60 Resources to Create or Grow Your Business $22.99 (slug reserved for its coming /books page), 50 Ways
     to Learn Math $17.99. Rollback: 6af8738b167512662b3939c4_gsu-store-buttons-1.3.0.js
     sha384-klvLNYFcLMWBllZB5jTr0on7i6BJusXu8lr3GIgllmvroqZV/mWZSO+DU7WUxlms
   1.3.0 (Nov 14 2026): two TPM titles published Nov 14 added to STORE: TPM 2.0 (/books/tpm-2-0,
     Gumroad tpm-2-0) and AI + TPM (/books/ai-tpm-a-profound-paradox, Gumroad ai-tpm), both $3.99.
     Paperbacks are at IngramSpark; add PAPERBACK lines only after each is seen on Amazon.
     Rollback: 6af0c17f47b93021ba3d23a7_gsu-store-buttons-1.2.0.js
     sha384-uM/nQp5tg5DScpQpeaH4PwgV4saj3rgVrwcPELzRtoNH6B0eijGt4kAeVMXIDyKv
   Adds a "Buy from GSU" button to /books/{slug} pages for books sold in GSU's own store,
   and (1.1.0) a "Paperback on Amazon" button for IngramSpark paperbacks that Amazon now sells.
   1.1.0 (Nov 8 2026): PAPERBACK list added. Chancellor, Nov 8: IngramSpark distributes the paperbacks
     to Amazon; link each book once it is actually on Amazon (there is a lag after IngramSpark).
     The link is Amazon's search for the book's ISBN-13 (from the IngramSpark title list), not an ASIN:
     an ISBN cannot send a buyer to another author's book. ADD A BOOK ONLY AFTER it is seen on Amazon.
     AMAZON OFF (site footer) removes every Amazon link on the site. This button is created with the
     element flag __gsuAmz=1 that AMAZON OFF uses to mark links it has already handled, so it skips
     this one and keeps cleaning every other (dead Kindle) link. If AMAZON OFF is ever rewritten,
     keep honoring that flag or this button disappears.
     Works on books with only a paperback, only a store ebook, or both.
   1.2.0 (Nov 8 2026): 15 paperbacks linked from the Chancellor's saved Amazon search page (Amazon_com___gene_constant.html):
     each line carries the ASIN read from that page's code (data-asin, every one bylined Gene A Constant), so the button opens
     the product page directly (amazon.com/dp/ASIN, no tag). Lines without an ASIN fall back to the ISBN search.
   Source of truth: the "GSU Store link" field (gsu-store-link) on each Books CMS record.
   This list mirrors that field; refresh it whenever a book joins or leaves the store.
   Price must always equal the Kindle price.
   1.0.1: also hides dead 'Read on Kindle' buttons (href="#") that the template draws when a
   record has no Kindle URL. They lead nowhere, so hiding them is safe on any /books/ page.
   1.0.2: seven books added Oct 23 2026; optional per-book note (printable editions).
   1.0.4/1.0.5: Old Glory, Raising a Little Economist, Trades Business Math and the Oct 24 store books added.
   1.0.19 (Nov 7 2026): 6th Grade Math Workbook added (/books/6th-grade-math-workbook), new 2026 workbook.
   1.0.22 (Nov 8 2026): 7th Grade Math Workbook added (/books/7th-grade-math-workbook), new 2026 workbook.
   1.0.23 (Nov 8 2026): 8th Grade Math Workbook added (/books/8th-grade-math-workbook), Revision 2 workbook, Gumroad ebook $3.99.
   1.0.21 (Nov 7 2026): 5th Grade Math Workbook added (/books/5th-grade-math-workbook).
   1.0.18 (Nov 5 2026): The Stonemason's Discipline added (/books/the-stonemasons-discipline), rebuilt Revision 2.
   1.0.17 (Nov 5 2026): hides the template's dead "Buy the ebook from GSU" buttons (href="#", class w-button)
     on every /books/ page with a CSS rule, so a later script cannot un-hide them. Only links that lead nowhere are hidden.
   1.0.16 (Nov 5 2026): Read the Room added (/books/read-the-room), rebuilt Revision 2.
   1.0.15 (Nov 3 2026): Dynamic Stability: The Gyroscope Life added (/books/dynamic-stability).
   1.0.14 (Nov 3 2026): Math as a Language, Creating Tomorrow's Opportunities and Word of Mouth added.
   1.0.13 (Nov 3 2026): From Risk to Reward and The Privacy Blueprint added.
   1.0.12 (Oct 31 2026): Igniting Change and There Can Be a Better Life added.
   1.0.11 (Oct 30 2026): The Forensic Equalizer added (/books/the-forensic-equalizer).
   1.0.10 (Oct 27 2026): Anxiety and Fear, Rumination Workbook, Basics of Home Wiring, The Tyranny of Debt
     (button waits until its book page is published) and The Great Lawgivers, Edition 2 (/books/the-great-lawgivers-2;
     the 4th & 5th Grade Edition at /books/the-great-lawgivers is a separate youth title and is NOT in the store).
   1.0.9 (Oct 26 2026): Math Anxiety for Adults added.
   1.0.8 (Oct 26 2026): The Rumination Book added.
   1.0.7 (Oct 26 2026): Solar Photovoltaic (PV) Installers and The Unschooling High School Handbook added.
   1.0.6 (Oct 25 2026): counts every "Buy from GSU" click.
     - GA4 event gsu_store_click (G-PDCY5W0CQN) with the book and price: live from the day this is published.
     - Google Ads conversion "Buy from GSU click" (AW-18179257989/VUKXCKii0qkdEIXtxdxD), category Outbound
       click, value $3.99, count One. Created by Gene Oct 25 2026. Not used for bidding: the Outbound click goal
       is not an account default and no campaign uses it. If ADS_LABEL is ever emptied, no Ads conversion is sent.
     Once per book per page view, so a double-click counts once. A click is not a sale: Gumroad's own
     sales report is the record of what sold. */
/* ---- GSU AMAZON OFF 1.7.0-books (1.20.2), from footer bundle 1.0.2 part 03 with the two changes noted above ---- */
try{
(function(){
 if(location.pathname.indexOf('/books/')!==0)return; /* 1.20.2: book pages only; every other page keeps the bundle's copy */
 if(window.__gsuAmazonOff)return;window.__gsuAmazonOff=1;
 var AMZ=/(^|\.)amazon\.[a-z.]+$|(^|\.)amzn\.(to|com)$|(^|\.)a\.co$/i;
 var ALLOW=["B0HQNKVM2J", "B0HQBLMVLL", "B0HPDY36JY", "B0HPQR3Y88", "B0HQG65VZ9", "B0HQGK63VJ", "B0HPF7PR7F", "B0HPF4PK1Q", "B0HQBQMSYS", "B0HQKCYDCZ", "B0HPFCKGP6", "B0HPPWZHNY", "B0HQVYYPCR", "B0HQB8CX99", "B0HPPX2MC2", "B0HPQ1DXZY", "B0HPPZLH9S", "B0HQ643DMZ", "B0HPSR63XD", "B0HPFFMDGF", "B0HPSHM6W5", "B0HPF5MGC2", "B0HP7GV97M", "B0HPDY8XJG", "B0HPDQN45F", "B0HR9Q6VH2", "B0HR9Z1J48", "B0HRB1N558", "B0HRHX3NQP", "B0HRHXQCJX", "B0HRHZ58YL", "B0HRMVK4F7", "B0HST9S6G4", "B0HRV18QVY", "B0HS37Y81V", "B0HS5QZ9KP", "B0HS9BJVQ8", "B0HSHJ1T73", "B0HS7CXZFW", "B0HSGBQ69T", "B0HSSQK8MT", "B0HSGLP8DJ", "B0HSM57LWL", "B0HST9DCNV", "B0HSHPWZP1", "B0HSSHS6PG", "B0HS8ZHBDT", "B0HRQNRRN3"];
 var PAGES={"/books/the-reading-climb": "B0HST9S6G4", "/books/surprise-is-constant": "B0HRB1N558", "/books/the-broken-mirror": "B0HR9Q6VH2", "/books/desirable-difficulty": "B0HR9Z1J48", "/books/28-ways-to-learn-to-read": "B0HRHX3NQP", "/books/50-ways-to-learn-a-trade": "B0HRHXQCJX", "/books/50-ways-to-learn-math": "B0HRHZ58YL", "/books/60-resources-to-create-or-grow-your-business": "B0HRMVK4F7", "/books/read-the-room": "B0HQNKVM2J", "/books/math-as-a-language": "B0HQBLMVLL", "/books/basic-appliance-repair": "B0HPDY36JY", "/books/word-of-mouth": "B0HPQR3Y88", "/books/the-privacy-blueprint": "B0HQG65VZ9", "/books/the-ultimate-guide-to-understanding-blueprints": "B0HQGK63VJ", "/books/carpentry-without-the-crew": "B0HPF7PR7F", "/books/every-way-we-speak": "B0HPF4PK1Q", "/books/dynamic-stability": "B0HQBQMSYS", "/books/from-risk-to-reward": "B0HQKCYDCZ", "/books/trades-geometry": "B0HPFCKGP6", "/books/residential-framing": "B0HPPWZHNY", "/books/catastrophizing-book": "B0HQVYYPCR", "/books/igniting-change": "B0HQB8CX99", "/books/the-unschooling-high-school-handbook": "B0HPPX2MC2", "/books/basics-of-home-wiring": "B0HPQ1DXZY", "/books/anxiety-and-fear": "B0HPPZLH9S", "/books/the-forensic-equalizer": "B0HQ643DMZ", "/books/solar-photovoltaic-pv-installers": "B0HPSR63XD", "/books/predatory-human-behavior": "B0HPFFMDGF", "/books/creating-tomorrows-opportunities": "B0HPSHM6W5", "/books/the-ceiling-tile-installers-blueprint": "B0HPF5MGC2", "/books/tpm-education-and-training": "B0HP7GV97M", "/books/modern-total-productive-maintenance-tpm": "B0HPDY8XJG", "/fractured-words": "B0HPDQN45F", "/books/50-ways-to-master-human-communication": "B0HRV18QVY", "/books/ai-tpm-a-profound-paradox": "B0HS37Y81V", "/books/asymmetrical-local-marketing": "B0HS5QZ9KP", "/books/critical-thinking-for-kids": "B0HS9BJVQ8", "/books/iso-9000-quality-management": "B0HSHJ1T73", "/books/total-productive-maintenance-book-7": "B0HSHJ1T73", "/books/risk-based-manufacturing": "B0HS7CXZFW", "/books/risk-based-thinking-rbt": "B0HS7CXZFW", "/books/she-tpm": "B0HSGBQ69T", "/books/safety-health-and-environment-she-tpm": "B0HSGBQ69T", "/books/tpm-2-0": "B0HSSQK8MT", "/books/knowledge-workers-tpm": "B0HSGLP8DJ", "/books/office-tpm-total-productive-maintenance": "B0HSGLP8DJ", "/books/the-stonemasons-discipline": "B0HSM57LWL", "/books/thought-soup": "B0HST9DCNV", "/books/tqmain-duo-core-model": "B0HSHPWZP1", "/books/total-productive-maintenance": "B0HSHPWZP1", "/books/translating-the-divide": "B0HSSHS6PG"};
 var INGRAM={'/books/hvac-apprentices-field-guide':1,'/books/principles-of-professional-plumbing':1,'/books/trades-business-math':1,'/books/job-site-math':1,'/books/trades-algebra':1,'/books/50-ways-to-learn-a-trade':1,'/books/the-stonemasons-discipline':1,'/books/solar-photovoltaic-pv-installers':1,'/books/basics-of-home-wiring':1,'/books/carpentry-without-the-crew':1,'/books/trades-geometry':1,'/books/the-ceiling-tile-installers-blueprint':1,'/books/the-ultimate-guide-to-understanding-blueprints':1,'/books/basic-appliance-repair':1};
 var P=location.pathname.replace(/\/+$/,'')||'/';
 var BOOKPAGE=P.indexOf('/books/')===0;
 var OWNAMZ=BOOKPAGE?(PAGES[P]||null):null; /* 1.20.2: every book page's own Amazon paperback link is removed */ /* 1.6.0: this page's Amazon paperback, to be removed, when GSU sells the paperback itself */
 var MINE=null; /* 1.20.2: no Amazon title/cover link and no Amazon paperback button on any book page */
 function dp(id){return 'https://www.amazon.com/dp/'+id}
 function css(){if(document.getElementById('gsu-amz-off-css'))return;var h=document.head||document.documentElement;if(!h)return;
  var st=document.createElement('style');st.id='gsu-amz-off-css';
  st.textContent='.gsr{display:none!important}a.gsu-free-read{text-decoration:none}'+
   'a.gsu-amz-title,a.gsu-amz-title:hover{color:inherit;text-decoration:none}a.gsu-amz-cover{display:inline-block;cursor:pointer}'+
   'a.gsu-amz-buy{display:inline-block;margin:10px 10px 0 0;padding:12px 22px;border-radius:8px;background:#000;color:#f4cf6b;border:2px solid #d4a63a;font-weight:700;text-decoration:none;font-family:inherit;line-height:1.2}'+
   'a.gsu-amz-buy:hover{background:#d4a63a;color:#000}';h.appendChild(st)}
 function amzId(a){try{var u=new URL(a.getAttribute('href'),location.href);if(!AMZ.test(u.hostname))return null;
   var m=u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);return m?m[1].toUpperCase():''}catch(e){return null}}
 function isAmz(a){try{var u=new URL(a.getAttribute('href'),location.href);return AMZ.test(u.hostname)&&!/\/images\//.test(u.pathname)}catch(e){return false}}
 function readerLink(){
  var as=document.querySelectorAll('a[href*="read.globalsovereignuniversity.org"]');
  for(var i=0;i<as.length;i++){var h=as[i].getAttribute('href');
   if(/grade-level-check|reading-room|barter|fluency-game|climb/i.test(h))continue;
   if(/\.html/.test(h))return h}
  return null}
 function unwrap(a){var p=a.parentNode;if(!p)return;while(a.firstChild)p.insertBefore(a.firstChild,a);p.removeChild(a)}
 function inSentence(a){var p=a.parentElement;if(!p)return false;
  var t=(p.textContent||'').trim(),own=(a.textContent||'').trim();
  return /^(P|LI|SPAN|EM|STRONG|TD|DD|BLOCKQUOTE)$/.test(p.tagName)&&t.length>own.length+25}
 var swapped=false;
 function fix(a){
  var hv=a.getAttribute('href');if(!hv||a.__gsuAmz===hv||!isAmz(a))return;
  var id=amzId(a);
  if(OWNAMZ&&id===OWNAMZ){var bg=a.querySelector('img,picture,svg,h1,h2,h3,h4,p,div');if(bg||inSentence(a)){unwrap(a);return}a.parentNode&&a.parentNode.removeChild(a);return}
  if(id&&ALLOW.indexOf(id)>-1){a.setAttribute('href',dp(id));a.setAttribute('target','_blank');a.setAttribute('rel','noopener');a.__gsuAmz=a.getAttribute('href');return}
  if(MINE&&!/\/(dp|gp\/product)\//.test(a.getAttribute('href'))&&/9798|paperback/i.test(a.getAttribute('href')+a.textContent)){
   a.setAttribute('href',dp(MINE));a.setAttribute('target','_blank');a.setAttribute('rel','noopener');a.__gsuAmz=a.getAttribute('href');return}
  var big=a.querySelector('img,picture,svg,h1,h2,h3,h4,p,div');
  if(big){unwrap(a);return}
  if(inSentence(a)){unwrap(a);return}
  if(BOOKPAGE&&!swapped){var r=readerLink();
   if(r){swapped=true;a.setAttribute('href',r);a.removeAttribute('target');a.setAttribute('rel','noopener');
    a.classList.add('gsu-free-read');a.textContent='Read it free here';return}}
  a.parentNode&&a.parentNode.removeChild(a)}
 function link(el,cls,label){var a=document.createElement('a');a.href=dp(MINE);a.target='_blank';a.rel='noopener';a.className=cls;
  a.setAttribute('aria-label',label);a.__gsuAmz=dp(MINE);el.parentNode.insertBefore(a,el);a.appendChild(el);return a}
 function decorate(){
  if(!MINE||document.querySelector('a.gsu-amz-buy'))return;
  var label='Buy the paperback on Amazon';
  var h1=document.querySelector('h1.bt-book-title')||document.querySelector('h1');
  var cov=document.querySelector('img.bt-cover-img');
  if(h1&&!h1.closest('a'))link(h1,'gsu-amz-title',label);
  if(cov&&!cov.closest('a'))link(cov,'gsu-amz-cover',label);
  var b=document.createElement('a');b.href=dp(MINE);b.target='_blank';b.rel='noopener';b.className='gsu-amz-buy';b.textContent=label;b.__gsuAmz=dp(MINE);
  var own=[].some.call(document.querySelectorAll('a[href="'+dp(MINE)+'"]'),function(x){return !/gsu-amz-(title|cover)/.test(x.className)&&x.offsetParent});
  if(own)return;
  var store=document.querySelector('a.gsu-store-btn');
  if(store&&store.parentNode){store.parentNode.insertBefore(b,store.nextSibling)}
  else{var t=(h1&&h1.closest('a'))||h1;if(t&&t.parentNode)t.parentNode.insertBefore(b,t.nextSibling)}}
 function run(root){css();if(!document.body)return;var as=(root||document).querySelectorAll?(root||document).querySelectorAll('a[href]'):[];
  for(var i=0;i<as.length;i++)fix(as[i]);decorate();dedupe()}
 function dedupe(){if(!MINE)return;var mine=document.querySelector('a.gsu-amz-buy');if(!mine)return;
  var other=[].some.call(document.querySelectorAll('a[href="'+dp(MINE)+'"]'),function(x){return x!==mine&&!/gsu-amz-(title|cover|buy)/.test(x.className)&&x.offsetParent});
  if(other)mine.parentNode.removeChild(mine)}
 var q=0;function sch(){if(q)return;q=1;setTimeout(function(){q=0;run(document)},60)}
 function watch(){if(window.MutationObserver&&document.documentElement){new MutationObserver(sch).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']})}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){watch();run(document)});else{watch();run(document)}
 addEventListener('load',function(){run(document);setTimeout(function(){run(document)},1500)});
 window.GSU_AMAZON_OFF={version:'1.7.0-books',run:run};
})();
}catch(e){try{console.error('GSU amazon-off books',e)}catch(_){}}
(function(){
 var STORE={
  'safety-health-and-environment-she-tpm':{url:'https://constantgene.gumroad.com/l/she-tpm',price:'3.99'},
  'autonomous-maintenance-am':{url:'https://constantgene.gumroad.com/l/autonomous-maintenance',price:'3.99'},
  'autonomous-maintenance-am-2':{url:'https://constantgene.gumroad.com/l/autonomous-maintenance',price:'3.99'},
  'office-tpm-total-productive-maintenance':{url:'https://constantgene.gumroad.com/l/knowledge-workers-tpm',price:'3.99'},
  'total-productive-maintenance-book-7':{url:'https://constantgene.gumroad.com/l/iso-9000-quality-management',price:'3.99'},
  'total-productive-maintenance':{url:'https://constantgene.gumroad.com/l/tqmain-duo-core-model',price:'3.99'},
  'risk-based-thinking-rbt':{url:'https://constantgene.gumroad.com/l/risk-based-manufacturing',price:'3.99'},
  'tpm-education-and-training':{url:'https://constantgene.gumroad.com/l/tpm-education-and-training',price:'3.99'},
  'modern-total-productive-maintenance-tpm':{url:'https://constantgene.gumroad.com/l/modern-tpm',price:'3.99'},
  'catastrophizing-book':{url:'https://constantgene.gumroad.com/l/catastrophizing-workbook',price:'3.99'},
  'surprise-is-constant':{url:'https://constantgene.gumroad.com/l/surprise-is-constant',price:'3.99'},
  'the-real-org-chart':{url:'https://constantgene.gumroad.com/l/the-real-org-chart',price:'3.99'},
  'the-smart-procurement-playbook-for-small-business':{url:'https://constantgene.gumroad.com/l/smart-procurement-playbook',price:'3.99'},
  'the-dignity-of-the-deal':{url:'https://constantgene.gumroad.com/l/dignity-of-the-deal',price:'3.99'},
  'make-24-game':{url:'https://constantgene.gumroad.com/l/make-24',price:'3.99',note:'Printable PDF: print the puzzles again and again. Every sale keeps GSU free.'},
  'basic-appliance-repair':{url:'https://constantgene.gumroad.com/l/basic-appliance-repair',price:'3.99'},
  'residential-framing':{url:'https://constantgene.gumroad.com/l/residential-framing',price:'3.99'},
  'old-glory':{url:'https://constantgene.gumroad.com/l/old-glory',price:'3.99'},
  'raising-a-little-economist':{url:'https://constantgene.gumroad.com/l/raising-a-little-economist',price:'3.99'},
  'trades-business-math':{url:'https://constantgene.gumroad.com/l/trades-business-math',price:'3.99'},
  'the-ultimate-guide-to-understanding-blueprints':{url:'https://constantgene.gumroad.com/l/understanding-blueprints',price:'3.99'},
  'the-ceiling-tile-installers-blueprint':{url:'https://constantgene.gumroad.com/l/ceiling-tile-installers-blueprint',price:'3.99'},
  'trades-geometry':{url:'https://constantgene.gumroad.com/l/trades-geometry',price:'3.99'},
  'predatory-human-behavior':{url:'https://constantgene.gumroad.com/l/predatory-human-behavior',price:'3.99'},
  'carpentry-without-the-crew':{url:'https://constantgene.gumroad.com/l/carpentry-without-the-crew',price:'3.99'},
 'solar-photovoltaic-pv-installers':{url:'https://constantgene.gumroad.com/l/solar-pv-installers',price:'3.99'},
 'the-unschooling-high-school-handbook':{url:'https://constantgene.gumroad.com/l/unschooling-high-school-handbook',price:'3.99'},
 'the-rumination-book':{url:'https://constantgene.gumroad.com/l/the-rumination-book',price:'3.99'},
 'math-anxiety-for-adults':{url:'https://constantgene.gumroad.com/l/math-anxiety-for-adults',price:'3.99'},
  'anxiety-and-fear':{url:'https://constantgene.gumroad.com/l/anxiety-and-fear',price:'3.99'},
  'rumination-workbook':{url:'https://constantgene.gumroad.com/l/the-rumination-workbook',price:'3.99'},
  'basics-of-home-wiring':{url:'https://constantgene.gumroad.com/l/basics-of-home-wiring',price:'3.99'},
  'the-tyranny-of-debt':{url:'https://constantgene.gumroad.com/l/the-tyranny-of-debt',price:'3.99'},
  'the-great-lawgivers-2':{url:'https://constantgene.gumroad.com/l/the-great-lawgivers',price:'3.99'},
  'digital-farm-7':{url:'https://constantgene.gumroad.com/l/digital-farm',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'trades-algebra':{url:'https://constantgene.gumroad.com/l/trades-algebra',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'job-site-math':{url:'https://constantgene.gumroad.com/l/job-site-math',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'applied-trades-geometry':{url:'https://constantgene.gumroad.com/l/applied-trades-geometry',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'the-art-and-mechanics-of-barter':{url:'https://constantgene.gumroad.com/l/the-art-and-mechanics-of-barter',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'dictionary-of-equivalence':{url:'https://constantgene.gumroad.com/l/dictionary-of-equivalence',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'phonemic-awareness':{url:'https://constantgene.gumroad.com/l/phonemic-awareness',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'arguing-like-free-people':{url:'https://constantgene.gumroad.com/l/arguing-like-free-people',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'entrepreneurship-basics':{url:'https://constantgene.gumroad.com/l/entrepreneurship-basics',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'the-sovereign-patient':{url:'https://constantgene.gumroad.com/l/the-sovereign-patient',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'the-sovereign-caregiver':{url:'https://constantgene.gumroad.com/l/the-sovereign-caregiver',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'the-sovereign-household':{url:'https://constantgene.gumroad.com/l/the-sovereign-household',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
  'reading-at-the-speed-of-thought':{url:'https://constantgene.gumroad.com/l/reading-at-the-speed-of-thought',price:'3.99'},
  'science-explorers-guide':{url:'https://constantgene.gumroad.com/l/science-explorers-guide',price:'3.99'},
  'beyond-the-sword':{url:'https://constantgene.gumroad.com/l/beyond-the-sword',price:'3.99'},
  'hvac-apprentices-field-guide':{url:'https://constantgene.gumroad.com/l/hvac-apprentices-field-guide',price:'3.99'},
  'moral-arithmetic':{url:'https://constantgene.gumroad.com/l/moral-arithmetic',price:'3.99'},
  'fractured-words-fractured-worlds':{url:'https://constantgene.gumroad.com/l/fractured-words-fractured-worlds',price:'3.99'},
  'morals-character-values':{url:'https://constantgene.gumroad.com/l/morals-character-values',price:'3.99'},'trivium-rhetoric':{url:'https://constantgene.gumroad.com/l/trivium-rhetoric',price:'3.99'},'self-reliant-issue-1':{url:'https://constantgene.gumroad.com/l/self-reliant-issue-1',price:'3.99'},'genetics-homeschool-edition':{url:'https://constantgene.gumroad.com/l/genetics-homeschool-edition',price:'3.99'},'civics-is-a-verb':{url:'https://constantgene.gumroad.com/l/civics-is-a-verb',price:'3.99'},'civics-without-apology':{url:'https://constantgene.gumroad.com/l/civics-without-apology',price:'3.99'},'money-is-a-tool':{url:'https://constantgene.gumroad.com/l/money-is-a-tool',price:'3.99'},'two-ledgers':{url:'https://constantgene.gumroad.com/l/two-ledgers',price:'3.99'},'karaoke-everything':{url:'https://constantgene.gumroad.com/l/karaoke-everything',price:'3.99'},'interior-painting':{url:'https://constantgene.gumroad.com/l/interior-painting',price:'3.99'},'business-of-the-trade':{url:'https://constantgene.gumroad.com/l/business-of-the-trade',price:'3.99'},'the-living-library':{url:'https://constantgene.gumroad.com/l/the-living-library',price:'3.99'},'the-burning-library':{url:'https://constantgene.gumroad.com/l/the-burning-library',price:'3.99'},'concrete-and-masonry':{url:'https://constantgene.gumroad.com/l/concrete-and-masonry',price:'3.99'},'the-educational-paradigm-shift':{url:'https://constantgene.gumroad.com/l/the-educational-paradigm-shift',price:'3.99'},
  'freedoms-ring-and-light':{url:'https://constantgene.gumroad.com/l/freedoms-ring-and-light',price:'3.99'},'the-little-economy':{url:'https://constantgene.gumroad.com/l/the-little-economy',price:'3.99'},'basic-principles-of-logic':{url:'https://constantgene.gumroad.com/l/basic-principles-of-logic',price:'3.99'},
  'raising-a-little-communist':{url:'https://constantgene.gumroad.com/l/raising-a-little-communist',price:'3.99'},
  '50-ways-to-master-the-digital-age':{url:'https://constantgene.gumroad.com/l/50-ways-to-master-the-digital-age',price:'3.99'},
  '50-essential-tools-to-think-for-yourself':{url:'https://constantgene.gumroad.com/l/think-for-yourself',price:'3.99'},
  'principles-of-professional-plumbing':{url:'https://constantgene.gumroad.com/l/principles-of-professional-plumbing',price:'3.99'},
  'reading-to-question':{url:'https://constantgene.gumroad.com/l/reading-to-question',price:'3.99'},
  'freedom-of-speech-without-apology':{url:'https://constantgene.gumroad.com/l/freedom-of-speech-without-apology',price:'3.99'},
  'the-suicide-of-the-republic':{url:'https://constantgene.gumroad.com/l/the-suicide-of-the-republic',price:'3.99'},
  'the-forensic-equalizer':{url:'https://constantgene.gumroad.com/l/the-forensic-equalizer',price:'3.99'},
  'igniting-change':{url:'https://constantgene.gumroad.com/l/igniting-change',price:'3.99'},
  'there-can-be-a-better-life':{url:'https://constantgene.gumroad.com/l/there-can-be-a-better-life',price:'3.99'},
  'from-risk-to-reward':{url:'https://constantgene.gumroad.com/l/from-risk-to-reward',price:'3.99'},
  'the-privacy-blueprint':{url:'https://constantgene.gumroad.com/l/the-privacy-blueprint',price:'3.99'},
  'math-as-a-language':{url:'https://constantgene.gumroad.com/l/math-as-a-language',price:'3.99'},
  'creating-tomorrows-opportunities':{url:'https://constantgene.gumroad.com/l/creating-tomorrows-opportunities',price:'3.99'},
  'word-of-mouth':{url:'https://constantgene.gumroad.com/l/word-of-mouth',price:'3.99'},
  'dynamic-stability':{url:'https://constantgene.gumroad.com/l/dynamic-stability',price:'3.99'},
  'the-stonemasons-discipline':{url:'https://constantgene.gumroad.com/l/the-stonemasons-discipline',price:'3.99'},
    '8th-grade-math-workbook':{url:'https://constantgene.gumroad.com/l/8th-grade-math-workbook',price:'3.99'},
    '7th-grade-math-workbook':{url:'https://constantgene.gumroad.com/l/7th-grade-math-workbook',price:'3.99'},
    '6th-grade-math-workbook':{url:'https://constantgene.gumroad.com/l/6th-grade-math-workbook',price:'3.99'},
    '5th-grade-math-workbook':{url:'https://constantgene.gumroad.com/l/5th-grade-math-workbook',price:'3.99'},
    '4th-grade-math-workbook':{url:'https://constantgene.gumroad.com/l/4th-grade-math-workbook',price:'3.99'},
  'read-the-room':{url:'https://constantgene.gumroad.com/l/read-the-room',price:'3.99'},
  'tpm-2-0':{url:'https://constantgene.gumroad.com/l/tpm-2-0',price:'3.99'},
  'ai-tpm-a-profound-paradox':{url:'https://constantgene.gumroad.com/l/ai-tpm',price:'3.99'},
  'asymmetrical-local-marketing':{url:'https://constantgene.gumroad.com/l/asymmetrical-local-marketing',price:'3.99'},
  'autonomous-maintenance':{url:'https://constantgene.gumroad.com/l/autonomous-maintenance',price:'3.99'},
  'industry-5-field-manual':{url:'https://constantgene.gumroad.com/l/industry-5-field-manual',price:'3.99'},
'thought-soup':{url:'https://constantgene.gumroad.com/l/thought-soup',price:'3.99'},
'translating-the-divide':{url:'https://constantgene.gumroad.com/l/translating-the-divide',price:'3.99'},
'the-efficiency-classroom':{url:'https://constantgene.gumroad.com/l/the-efficiency-classroom',price:'3.99'},
'knowledge-workers-tpm':{url:'https://constantgene.gumroad.com/l/knowledge-workers-tpm',price:'3.99'},
'she-tpm':{url:'https://constantgene.gumroad.com/l/she-tpm',price:'3.99'},
'tqmain-duo-core-model':{url:'https://constantgene.gumroad.com/l/tqmain-duo-core-model',price:'3.99'},
'risk-based-manufacturing':{url:'https://constantgene.gumroad.com/l/risk-based-manufacturing',price:'3.99'},
'iso-9000-quality-management':{url:'https://constantgene.gumroad.com/l/iso-9000-quality-management',price:'3.99'},
'envy-and-the-poison-of-a-victim-mentality':{url:'https://constantgene.gumroad.com/l/envy-and-the-poison-of-a-victim-mentality',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'the-12-freedoms':{url:'https://constantgene.gumroad.com/l/the-12-freedoms',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'the-reading-climb':{url:'https://constantgene.gumroad.com/l/the-reading-climb',price:'3.99',note:'$3.99 includes ebook & PDF. Every sale keeps GSU free.'},
'resilience-and-coping-with-failure':{url:'https://constantgene.gumroad.com/l/resilience-and-coping-with-failure',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'the-shellbreaker-protocol':{url:'https://constantgene.gumroad.com/l/shellbreaker-protocol',price:'3.99'},
'every-way-we-speak':{url:'https://constantgene.gumroad.com/l/every-way-we-speak',price:'3.99'},
'critical-thinking-for-kids':{url:'https://constantgene.gumroad.com/l/critical-thinking-for-kids',price:'3.99'},
'60-resources-to-create-or-grow-your-business':{url:'https://constantgene.gumroad.com/l/60-resources',price:'3.99'},
'history-of-the-americans-vol-1-of-5':{url:'https://constantgene.gumroad.com/l/history-of-the-americans-volume-1',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'history-of-the-americans-ii':{url:'https://constantgene.gumroad.com/l/history-of-the-americans-volume-2',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'history-of-the-americans':{url:'https://constantgene.gumroad.com/l/history-of-the-americans-volume-3',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'history-of-the-americans-iv':{url:'https://constantgene.gumroad.com/l/history-of-the-americans-volume-4',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'},
'history-of-the-americans-for-kids':{url:'https://constantgene.gumroad.com/l/history-of-the-americans-for-kids',price:'3.99',note:'Instant download, PDF and EPUB. Every sale keeps GSU free.'}
 };
 /* Paperbacks on Amazon, by /books/ slug. isbn = ISBN-13 from IngramSpark. price = Amazon's paperback price.
    Add a line ONLY after the book is seen on Amazon. */
 var PAPERBACK={
  'word-of-mouth':{asin:'B0HPQR3Y88',isbn:'9798183002195',price:'13.99'},
  'every-way-we-speak':{asin:'B0HPF4PK1Q',price:'19.99'},
  'residential-framing':{asin:'B0HPPWZHNY',price:'19.99'},
  'basics-of-home-wiring':{asin:'B0HPQ1DXZY',price:'29.99'},
  'dynamic-stability':{asin:'B0HQBQMSYS',price:'12.99'},
  'from-risk-to-reward':{asin:'B0HQKCYDCZ',price:'19.99'},
  'the-privacy-blueprint':{asin:'B0HQG65VZ9',price:'19.99'},
  'catastrophizing-book':{asin:'B0HQVYYPCR',price:'14.99'},
  'igniting-change':{asin:'B0HQB8CX99',price:'15.99'},
  'basic-appliance-repair':{asin:'B0HPDY36JY',price:'19.99'},
  'the-forensic-equalizer':{asin:'B0HQ643DMZ',price:'19.99'},
  'solar-photovoltaic-pv-installers':{asin:'B0HPSR63XD',price:'19.99'},
  'carpentry-without-the-crew':{asin:'B0HPF7PR7F',price:'19.99'},
  'tpm-education-and-training':{asin:'B0HP7GV97M',price:'29.99'},
  'trades-geometry':{asin:'B0HPFCKGP6',price:'21.99'},
  'the-broken-mirror':{asin:'B0HR9Q6VH2',price:'24.99'},
  'desirable-difficulty':{asin:'B0HR9Z1J48',price:'19.99'},
  'surprise-is-constant':{asin:'B0HRB1N558',price:'27.99'},
  '28-ways-to-learn-to-read':{asin:'B0HRHX3NQP',price:'13.99'},
  '50-ways-to-learn-a-trade':{asin:'B0HRHXQCJX',price:'19.99'},
  '60-resources-to-create-or-grow-your-business':{asin:'B0HRMVK4F7',price:'22.99'},
  '50-ways-to-learn-math':{asin:'B0HRHZ58YL',price:'17.99'},
  'the-reading-climb':{asin:'B0HST9S6G4',price:'14.99'},
  '50-ways-to-master-human-communication':{asin:'B0HRV18QVY',price:'25.99'},
  'ai-tpm-a-profound-paradox':{asin:'B0HS37Y81V',price:'27.99'},
  'anxiety-and-fear':{asin:'B0HPPZLH9S',price:'25.99'},
  'asymmetrical-local-marketing':{asin:'B0HS5QZ9KP',price:'19.99'},
  'creating-tomorrows-opportunities':{asin:'B0HPSHM6W5',price:'24.99'},
  'critical-thinking-for-kids':{asin:'B0HS9BJVQ8',price:'12.99'},
  'iso-9000-quality-management':{asin:'B0HSHJ1T73',price:'14.99'},
  'total-productive-maintenance-book-7':{asin:'B0HSHJ1T73',price:'14.99'},
  'modern-total-productive-maintenance-tpm':{asin:'B0HPDY8XJG',price:'24.99'},
  'predatory-human-behavior':{asin:'B0HPFFMDGF',price:'17.99'},
  'read-the-room':{asin:'B0HQNKVM2J',price:'25.99'},
  'risk-based-manufacturing':{asin:'B0HS7CXZFW',price:'24.99'},
  'risk-based-thinking-rbt':{asin:'B0HS7CXZFW',price:'24.99'},
  'she-tpm':{asin:'B0HSGBQ69T',price:'19.99'},
  'safety-health-and-environment-she-tpm':{asin:'B0HSGBQ69T',price:'19.99'},
  'tpm-2-0':{asin:'B0HSSQK8MT',price:'22.99'},
  'the-ceiling-tile-installers-blueprint':{asin:'B0HPF5MGC2',price:'19.99'},
  'knowledge-workers-tpm':{asin:'B0HSGLP8DJ',price:'39.99'},
  'office-tpm-total-productive-maintenance':{asin:'B0HSGLP8DJ',price:'39.99'},
  'the-stonemasons-discipline':{asin:'B0HSM57LWL',price:'19.99'},
  'the-ultimate-guide-to-understanding-blueprints':{asin:'B0HQGK63VJ',price:'19.99'},
  'the-unschooling-high-school-handbook':{asin:'B0HPPX2MC2',price:'19.99'},
  'thought-soup':{asin:'B0HST9DCNV',price:'39.99'},
  'tqmain-duo-core-model':{asin:'B0HSHPWZP1',price:'14.99'},
  'total-productive-maintenance':{asin:'B0HSHPWZP1',price:'14.99'},
  'translating-the-divide':{asin:'B0HSSHS6PG',price:'17.99'},
  'the-dignity-of-the-deal':{asin:'B0HTGYT42Q',price:'19.99'},
  'the-efficiency-classroom':{asin:'B0HTGMT6W1',price:'16.99'},
  'raising-a-little-communist':{asin:'B0HTH868XV',price:'29.99'},
  '50-ways-to-master-the-digital-age':{asin:'B0HRQNRRN3',price:'17.99'},
  '50-essential-tools-to-think-for-yourself':{asin:'B0HS8ZHBDT',price:'39.99'},
  'fractured-words-fractured-worlds':{asin:'B0HPDQN45F',price:'14.99'},
  'freedoms-ring-and-light':{asin:'B0HTSWRNX4',price:'23.99'}
  ,'the-rumination-book':{asin:'B0HV7F2HQH',isbn:'9798168269537',price:'49.99'}
  ,'the-little-economists-handbook':{asin:'B0HVC16BH4',isbn:'9798168341028',price:'24.99'}
  ,'history-of-the-americans-for-kids':{asin:'B0HV72RG3G',isbn:'9798168266567',price:'16.99'}
  ,'math-anxiety-for-adults':{asin:'B0HVGG3M6Z',isbn:'9798168343602',price:'16.99'}
  ,'the-sovereign-household':{asin:'B0HV6HKPWJ',isbn:'9798168308151',price:'39.99'}
  ,'science-explorers-guide':{asin:'B0HV6HPYLP',isbn:'9798168321631',price:'12.99'}
  ,'reading-to-question':{asin:'B0HVGN13GV',isbn:'9798168342322',price:'22.99'}
  ,'the-real-org-chart':{asin:'B0HV6XSW4G',isbn:'9798168331791',price:'29.99'}
  ,'basic-principles-of-logic':{asin:'B0HV9YR4WG',isbn:'9798168334327',price:'24.99'}
  ,'principles-of-professional-plumbing':{asin:'B0HV6V4754',isbn:'9798168322003',price:'29.99'}
  ,'freedom-of-speech-without-apology':{asin:'B0HVGN3DH6',isbn:'9798168351751',price:'19.99'}
  ,'entrepreneurship-basics':{asin:'B0HVMKGLBT',isbn:'9798168320221',price:'12.99'}
  ,'raising-a-little-economist':{asin:'B0HV9YS3NB',isbn:'9798168336895',price:'23.99'}
  ,'history-of-the-americans-vol-1-of-5':{asin:'B0HVMWNWH3',isbn:'9798168242264',price:'29.99'}
  ,'resilience-and-coping-with-failure':{asin:'B0HV7DV1KF',isbn:'9798168269674',price:'29.99'}
  ,'hvac-apprentices-field-guide':{asin:'B0HV7DSRGN',isbn:'9798168325486',price:'21.99'}
  ,'beyond-the-sword':{asin:'B0HVMKHPCV',isbn:'9798168322065',price:'14.99'}
  ,'history-of-the-americans-iv':{asin:'B0HVMP1SHV',isbn:'9798168242257',price:'29.99'}
  ,'history-of-the-americans':{asin:'B0HVM6CSZ2',isbn:'9798168242219',price:'29.99'}
  ,'history-of-the-americans-ii':{asin:'B0HVM3ZNGF',isbn:'9798168242202',price:'29.99'}
 };
 /* Paperbacks sold by GSU through IngramSpark Share & Sell, by /books/ slug (1.20.0). url = the purchase link;
    price = the title's US list price, which is also the Share & Sell price. Generated from data/gsu-paperback-links.json. */
 var INGRAM={
  'hvac-apprentices-field-guide':{url:'https://shop.ingramspark.com/b/084?params=7Xi64guWU9VNETGg8ewHa3LLAyXARCSSL4WCG2DE4QS',price:'21.99',isbn:'9798168325486'},
  'principles-of-professional-plumbing':{url:'https://shop.ingramspark.com/b/084?params=4Ox7CVriQ1bSrB8OTtLnaKoVGaDKBCuc0INIfPtJWZr',price:'29.99',isbn:'9798168322003'},
  'trades-business-math':{url:'https://shop.ingramspark.com/b/084?params=c8NdhNJdRgyZH7ffofIm6YgizqYf48m6ju9o8tFcfYM',price:'24.99',isbn:'9798168297639'},
  'job-site-math':{url:'https://shop.ingramspark.com/b/084?params=olyCo7r3TQzz53k0ZCZMFcvmfey8AOUk6lcUtarM2je',price:'17.99',isbn:'9798183145939'},
  'trades-algebra':{url:'https://shop.ingramspark.com/b/084?params=B4hc1zF5HdsvMddWI5RlowIVMX1GsECjcRt0480vwwH',price:'19.99',isbn:'9798168284578'},
  '50-ways-to-learn-a-trade':{url:'https://shop.ingramspark.com/b/084?params=G7r6TtVKI1pc1mMmMdmVAXweQl3XcfMTaN0nzEoDxmo',price:'19.99',isbn:'9798183107814'},
  'the-stonemasons-discipline':{url:'https://shop.ingramspark.com/b/084?params=qC4IUb7Cjm3EEBm2rasC0iQ1OeR6qCJhN0KsahfeKvS',price:'19.99',isbn:'9798183063271'},
  'solar-photovoltaic-pv-installers':{url:'https://shop.ingramspark.com/b/084?params=mrdZJxHONjqC0FjD1E3VkGxqAlRC9lqcIXjWdWNUyqq',price:'19.99',isbn:'9798182862851'},
  'basics-of-home-wiring':{url:'https://shop.ingramspark.com/b/084?params=GpoH4AWNdTnDHEPBJJsuewRvSU4Voq0J4HdoYnN63g2',price:'29.99',isbn:'9798182998628'},
  'carpentry-without-the-crew':{url:'https://shop.ingramspark.com/b/084?params=NUSpqClBHwesQeLp0GlbLStMdawXGYng6FtidfQzmgw',price:'19.99',isbn:'9798182982276'},
  'trades-geometry':{url:'https://shop.ingramspark.com/b/084?params=7oFDXfhmW2SMTCugC5fHOrwlDX9xXzDUzEnwJaJszZ2',price:'21.99',isbn:'9798182981934'},
  'the-ceiling-tile-installers-blueprint':{url:'https://shop.ingramspark.com/b/084?params=2dxE7TRYEa5NENdG1wSNqYjV9Lh0B5ktAiclHu1pIY1',price:'19.99',isbn:'9798182981910'},
  'the-ultimate-guide-to-understanding-blueprints':{url:'https://shop.ingramspark.com/b/084?params=sU0b6GuxGotZnCbYxpd9cxlCd4O0dljLplLN45AK3oY',price:'19.99',isbn:'9798182981880'},
  'basic-appliance-repair':{url:'https://shop.ingramspark.com/b/084?params=WXhkrdPEhXmV13rn6fY0thr3BGSgJdauEmGTPDhJgyg',price:'19.99',isbn:'9798182980227'},
  'residential-framing':{url:'https://shop.ingramspark.com/b/084?params=mp0m8Utu0lyqjB1FOUuPTl8cOY52xmLU3T41yTcPv0u',price:'24.99',isbn:'9798168457897'}
 };
 var ADS_ID='AW-18179257989', ADS_LABEL='VUKXCKii0qkdEIXtxdxD', GA4_ID='G-PDCY5W0CQN';
 var P=location.pathname.replace(/\/+$/,'');
 if(P.indexOf('/books/')!==0)return;
 function hideDead(){
  if(!document.getElementById('gsu-dead-btn-css')){var z=document.createElement('style');z.id='gsu-dead-btn-css';
   z.textContent='.bt-cta-row a[href="#"],.bt-cta-row a[href=""],.bt-cta-row a:not([href]),a.bt-btn-kindle[href="#"]{display:none!important}';
   (document.head||document.documentElement).appendChild(z);}
  var d=document.querySelectorAll('a.bt-btn-kindle');
  for(var i=0;i<d.length;i++){var h=(d[i].getAttribute('href')||'').trim();if(h===''||h==='#')d[i].style.display='none';}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hideDead);else hideDead();
 var SLUG=P.slice(7);
 /* 1.19.35 (Dec 14 2026): Buy link carries utm tags naming this page; the template's own Buy button
    (now bound to the CMS GSU Store link, so it works without scripts) is hidden once this styled button is drawn. */
 function utm(h){return /[?&]utm_source=/.test(h)?h:h+(h.indexOf('?')<0?'?':'&')+'utm_source=gsu-website&utm_medium=buy-button&utm_campaign='+encodeURIComponent(P.replace(/[^a-z0-9]+/gi,'-').replace(/^-+|-+$/g,'').toLowerCase());}
 function hideTpl(){var t=document.querySelectorAll('.bt-cta-row > a.w-button[href*="gumroad.com"]');for(var i=0;i<t.length;i++)t[i].style.display='none';}
 var item=STORE[SLUG], isp=INGRAM[SLUG], pbk=null; /* 1.20.2: Amazon paperback buttons retired (was isp?null:PAPERBACK[SLUG]) */ /* 1.20.0: GSU's own paperback link wins; Amazon only where none exists yet */
 if(!item&&!pbk&&!isp)return;
 function css(){
  if(document.getElementById('gsu-store-css'))return;
  var st=document.createElement('style');st.id='gsu-store-css';
  st.textContent='.gsu-store-wrap{margin:14px 0 6px;display:block}'+
   'a.gsu-store-btn{display:inline-block;background:#111;color:#F2C14E;border:2px solid #C9A84C;'+
   'padding:12px 22px;border-radius:6px;font-weight:700;font-size:1.05rem;text-decoration:none;line-height:1.2}'+
   'a.gsu-store-btn:hover,a.gsu-store-btn:focus{background:#C9A84C;color:#111}'+
   '.gsu-store-note{display:block;margin-top:6px;font-size:.85rem;opacity:.8}'+
   'a.gsu-pb-btn{display:inline-block;margin:10px 0 0;background:#111;color:#F5F1E8;border:2px solid #F5F1E8;'+
   'padding:11px 20px;border-radius:6px;font-weight:700;font-size:1rem;text-decoration:none;line-height:1.2}'+
   'a.gsu-pb-btn:hover,a.gsu-pb-btn:focus{background:#F5F1E8;color:#111}'+
   'a.gsu-isp-title,a.gsu-isp-title:hover{color:inherit;text-decoration:none}a.gsu-isp-cover{display:inline-block;cursor:pointer}';
  (document.head||document.documentElement).appendChild(st);
 }
 function add(){
  var ex=document.querySelector('.gsu-store-wrap');
  if(ex){
   if(item&&!ex.querySelector('a.gsu-store-btn')){
    css();
    var a0=document.createElement('a');a0.className='gsu-store-btn';a0.href=utm(item.url);a0.target='_blank';a0.rel='noopener';
    a0.textContent='Buy from GSU \u2014 $'+item.price;a0.addEventListener('click',track);
    a0.setAttribute('aria-label','Buy this book from the Global Sovereign University store for $'+item.price+' (opens in a new tab)');
    var n0=document.createElement('span');n0.className='gsu-store-note';n0.textContent=item.note||'Instant PDF download. Every sale keeps GSU free.';
    ex.insertBefore(n0,ex.firstChild);ex.insertBefore(a0,n0);hideTpl();
   }
   /* 1.19.0: an older copy of this script (1.9.0 on the Books template) may have drawn the box first without this
      book's paperback; add the paperback button to that box. */
   {var old=ex.querySelector('a.gsu-pb-btn[href*="amazon."]'); /* 1.20.2: on every book page */if(old){var on=old.nextElementSibling;if(on&&/gsu-store-note/.test(on.className))on.parentNode.removeChild(on);old.parentNode.removeChild(old);}}
   if(isp&&!ex.querySelector('a.gsu-pb-btn')){css();var ib=ispBtn();ex.appendChild(ib[0]);ex.appendChild(ib[1]);}
   if(pbk&&!ex.querySelector('a.gsu-pb-btn')){css();var pb=pbBtn();ex.appendChild(pb[0]);ex.appendChild(pb[1]);}
   if(isp)linkTitleCover();
   if(item&&ex.querySelector('a.gsu-store-btn'))hideTpl();
   return true;
  }
  var row=document.querySelector('.bt-cta-row');
  var anchor=row||(document.querySelector('h1.bt-book-title')||document.querySelector('h1'));
  if(!anchor)return false;
  css();
  var w=document.createElement('div');w.className='gsu-store-wrap';
  if(item){
   var a=document.createElement('a');a.className='gsu-store-btn';a.href=utm(item.url);
   a.target='_blank';a.rel='noopener';
   a.textContent='Buy from GSU \u2014 $'+item.price;
   a.addEventListener('click',track);
   a.setAttribute('aria-label','Buy this book from the Global Sovereign University store for $'+item.price+' (opens in a new tab)');
   var n=document.createElement('span');n.className='gsu-store-note';
   n.textContent=item.note||'Instant PDF download. Every sale keeps GSU free.';
   w.appendChild(a);w.appendChild(n);
  }
  if(item)setTimeout(hideTpl,0);
  if(isp){var ib2=ispBtn();w.appendChild(ib2[0]);w.appendChild(ib2[1]);}
  if(pbk){var pb2=pbBtn();w.appendChild(pb2[0]);w.appendChild(pb2[1]);}
  if(row){row.insertBefore(w,row.firstChild);}
  else{anchor.parentNode.insertBefore(w,anchor.nextSibling);}
  if(isp)linkTitleCover();
  return true;
 }
 /* 1.20.0: the GSU paperback button (IngramSpark Share & Sell) and the title/cover links to the same page. */
 function ispBtn(){
   var b=document.createElement('a');
   b.className='gsu-pb-btn';b.setAttribute('data-gsu-paperback','gsu');
   b.href=isp.url;b.target='_blank';b.rel='noopener';
   b.textContent='Buy the paperback from GSU \u2014 $'+isp.price;
   b.setAttribute('aria-label','Buy the paperback from GSU for $'+isp.price+' (opens in a new tab)');
   b.addEventListener('click',trackIsp);
   var m=document.createElement('span');m.className='gsu-store-note';
   m.textContent='Printed to order and shipped by IngramSpark, GSU\u2019s printer. Every sale keeps GSU free.';
   return [b,m];
 }
 function wrapIn(el,cls){var a=document.createElement('a');a.href=isp.url;a.target='_blank';a.rel='noopener';a.className=cls;
   a.setAttribute('aria-label','Buy the paperback from GSU');a.addEventListener('click',trackIsp);el.parentNode.insertBefore(a,el);a.appendChild(el);return a;}
 function linkTitleCover(){
   /* own style element: the older 1.9.0 copy on the template injects #gsu-store-css first, so css() above is skipped */
   if(!document.getElementById('gsu-isp-css')){var sx=document.createElement('style');sx.id='gsu-isp-css';sx.textContent='a.gsu-isp-title,a.gsu-isp-title:hover{color:inherit;text-decoration:none}a.gsu-isp-cover{display:inline-block;cursor:pointer}';(document.head||document.documentElement).appendChild(sx);}
   var h1=document.querySelector('h1.bt-book-title')||document.querySelector('h1');
   var cov=document.querySelector('img.bt-cover-img');
   if(h1&&!h1.closest('a'))wrapIn(h1,'gsu-isp-title');
   if(cov&&!cov.closest('a'))wrapIn(cov,'gsu-isp-cover');
 }
 var ispSent=false;
 function trackIsp(){
  if(ispSent)return;ispSent=true;
  try{var g=window.gtag;if(typeof g!=='function')return;var v=parseFloat(isp.price)||0;
   g('event','gsu_paperback_click',{send_to:GA4_ID,book:SLUG,channel:'ingramspark',value:v,currency:'USD',transport_type:'beacon'});
   if(ADS_LABEL)g('event','conversion',{send_to:ADS_ID+'/'+ADS_LABEL,value:v,currency:'USD',transport_type:'beacon'});}catch(e){}
 }
 function pbBtn(){
   var b=document.createElement('a');
   b.className='gsu-pb-btn';b.setAttribute('data-gsu-paperback','1');
   b.href=pbk.asin?('https://www.amazon.com/dp/'+pbk.asin):('https://www.amazon.com/s?k='+pbk.isbn+'&i=stripbooks');
   b.__gsuAmz=b.getAttribute('href'); /* 1.19.27: AMAZON OFF 1.0.0 skips any truthy mark; 1.5.0 skips only a mark equal to the href */
   b.target='_blank';b.rel='noopener';
   b.textContent='Paperback on Amazon \u2014 $'+pbk.price;
   b.setAttribute('aria-label','Buy the paperback on Amazon for $'+pbk.price+' (opens in a new tab)');
   b.addEventListener('click',trackPb);
   var m=document.createElement('span');m.className='gsu-store-note';
   m.textContent='Printed and shipped by Amazon. Every sale keeps GSU free.';
   return [b,m];
 }
 var pbSent=false;
 function trackPb(){
  if(pbSent)return;pbSent=true;
  try{var g=window.gtag;if(typeof g!=='function')return;
   g('event','gsu_paperback_click',{send_to:GA4_ID,book:SLUG,value:parseFloat(pbk.price)||0,currency:'USD',transport_type:'beacon'});}catch(e){}
 }
 var sent=false;
 function track(){
  if(sent)return;sent=true;
  try{
   var g=window.gtag;if(typeof g!=='function')return;
   var v=parseFloat(item.price)||0,slug=SLUG;
   g('event','gsu_store_click',{send_to:GA4_ID,book:slug,value:v,currency:'USD',transport_type:'beacon'});
   if(ADS_LABEL)g('event','conversion',{send_to:ADS_ID+'/'+ADS_LABEL,value:v,currency:'USD',transport_type:'beacon'});
  }catch(e){}
 }
 function go(){if(!add())setTimeout(add,400);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
