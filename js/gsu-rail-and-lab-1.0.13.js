/* gsu-rail-and-lab 1.0.13 - Dec 27 2026: loads gsu-ways-to-read 1.1.3 (ways 03 and 32 say Chapter 1 is free). Nothing else changed. Rollback: 1.0.12. */
/* 1.0.12 (Dec 25 2026, Claude): paperback links read live from one file. Rollback: 1.0.11. */
/* 1.0.11 (Dec 24 2026, Claude): 28 Ways to Learn to Read and 4th, 6th and 7th Grade Math Workbook paperback links added. Rollback: 1.0.10. */
/* GSU BOOK RAIL v1.1.0 (Dec 23 2026, Claude, helper session, for the Chancellor's order: "begin the process of adding these
   vertical automated linked cover carousels throughout GSU"). WHAT IS NEW in 1.1.0:
   - MORE pages (the MORE list): hubs, how-to pages, tools, research and program pages. Each line names the books that go there.
     A page gets the box only if its address is written in a list. A brand-new page never gets it by accident.
   - KEEP_OFF: a second list of addresses that never get it. It is read before the page lists. The old EXCLUDE list is unchanged.
   - SMALL AND LOW on the MORE pages: one 680 px window (336 px high on a phone, 372 on a computer) at a section break in the
     lower part of the page, after the page's own tool. Never on the first screen. It is put in only below what the reader sees,
     and only after the page has stopped growing, so nothing moves under a reader. If no safe place is found, no box.
   - Beside the text on MORE pages only when the margin is truly empty AND the "From our founder" cards are not in use there.
     On the main site those cards own the margins of wide screens, so the MORE pages there get the low window.
   - Hubs that already have the sideways "Books for this subject" row (SIDEWAYS_OK): the low window stays 900 px or more away from
     that row. To leave those hubs with the sideways row only, set SIDEWAYS_OK='' .
   Pages that had the box in 1.0.1 keep the same place, size and books. The BOOKS and PAPER data are the same as in 1.0.1.
   ROLLBACK: point the two loaders back at 1.0.1: return-bar.js (read site) and the bundle js/gsu-rail-and-lab-*.js (main site).
   To turn off only the new pages: set MORE_ON=false.

   v1.0.1 (Dec 22 2026, Claude, helper session, for the Chancellor's order of the same day:
   "vertical auto-scrolling carousels containing published books that link to our buttons" on the reading pages).

   WHAT: a slow, upward-moving column of GSU books that go with the page. Each card: cover (opens the /books/ page),
     title, "Paperback $" (IngramSpark Share & Sell, only where that link exists) and "Ebook $3.99" (GSU Gumroad). No Amazon.
   WHERE: reading pages (INCLUDE lists below) and, since 1.1.0, the MORE list, on read.globalsovereignuniversity.org and www.globalsovereignuniversity.org.
     Wide screen with an empty margin: a fixed rail beside the text. It is measured, never assumed, and it steps aside
     whenever anything on the page needs that space. No room, tablet or phone: one window in the flow of the page, placed at a
     paragraph or section break after the opening, always below what the reader can see at that moment (nothing jumps).
   NEVER ON: EXCLUDE and KEEP_OFF below, pages with the older sideways carousel (except SIDEWAYS_OK), pages inside an iframe, <body data-gsu-rail="off">.
     <body data-gsu-rail="on"> forces it on for a page that is not in the lists (EXCLUDE still wins).
   MOTION (WCAG 2.2.2): Pause/Play button (choice remembered), pauses on hover, keyboard focus and touch, stops off screen and
     in hidden tabs. prefers-reduced-motion: no automatic movement, one plain list to scroll.
   SHADOW DOM: page styles, the Listen bar's paragraph list, Buy-link tag 1.2.0 (which would drop bundle offers into the cards)
     and the footer's link repairs cannot reach the cards, and the cards cannot restyle the page.
   COUNTING: this file counts its own clicks, once per book and format per page view, with the same events as Store Buttons
     1.20.2: GA4 gsu_store_click / gsu_paperback_click and the Google Ads 'Buy from GSU click'. No other counter sees them
     (the 1.5.12 counter only watches .gsu-bo and #erc .offer; Store Buttons only its own buttons). A page without gtag sends
     nothing; its Gumroad links still carry utm_medium=book-rail and utm_campaign=<page>.
   COVERS: /covers/rail/<slug>.jpg, 264 px wide, about 27 KB each, loaded only as each card comes near view.
   TO ADD A BOOK: one line in BOOKS, one cover in /covers/rail/. Newest first inside a subject; 'n' = general mix.
   REMOVE IT ALTOGETHER: take out the loader line. Nothing else depends on this file. */
(function(){
'use strict';
if(window.GSU_BOOK_RAIL)return;
var READY_LIT=true;    /* Learn It Tonight: set true when its Gumroad listing and /books/ page are live */
var MORE_ON=true;      /* the 1.1.0 pages (MORE list). false = reading pages only, as in 1.0.1 */
var ARTICLES=true;     /* main-site blog articles (/post/...). false = leave them alone */

/* ---------- WHERE IT NEVER GOES (tested on the address without .html, lower case) ---------- */
var EXCLUDE=[
 /(^|[-\/])(exam|exams|test|tests|quiz|cert|certs|certificate|certificates|certification|checkpoint|transcript|verify|roster)([-\/]|$)/,
 /(^|\/)(give|donate|quid[-_]pro[-_]quo|contact|about|privacy|terms|legal|accessibility|mission|governance)([-_\/]|$)/,
 /(^|\/)(learn-to-read|begin|i-cant-read|first-steps)$/,                      /* the front door for adults who cannot read */
 /(^|\/)(the-first-48-hours|the-knock-at-the-door|the-official-envelope|the-fender-bender|the-dispute-bench|the-glitch|the-medicine-cabinet|the-hang-up|the-house-call|the-porch-light|the-night-class)$/,
 /(first-48-hours|knock-at-the-door|first-aid|ambulance|stop-the-bleed|restart-the-heart|emergency-prep|solid-ground|anxiety-toolkit)/,   /* distress and emergency help */
 /(bookgame|-game|game-|-games|^games|^(?!world-climb$).*-climb$|-duel|arcade|simulator|jeopardy|-challenge$|puzzle|^speed-reader$)/,                                 /* games in play */
 /(^|\/)(rabbit-farm|penny-garden|brave-little-mill|long-loaf|lantern-keeper|kids-checkers|kids-math-games|three-jars)([-\/]|$)/         /* children's play pages */
];
/* ---------- READING PAGES: read site ---------- */
var READ_IN=[/-reader$/,/-listen-[a-z0-9]+$/,/^listen-/,/^dr-\d+/,/-chapter-1$/,/^biology\/(?!index)/,/^irreality\/(?!index)/,/^reading-helix_pillar/];
var READ_LIST=' change-order-lab the-answer-er-book basic-principles-of-logic beyond-the-sword business-of-the-trade civics-is-a-verb civics-without-apology concrete-and-masonry freedom-of-speech-without-apology futurethink-book genetics-homeschool-edition hvac-apprentice if-neither-gifted-nor-earned interior-painting its-only-a-small-change-book learn-it-tonight-use-it-tomorrow-book math-anxiety-for-adults money-is-a-tool moral-arithmetic morals-character-values my-voice-my-name old-glory prove-me-wrong raising-a-little-economist reading-to-question self-reliant-issue-1 sovereign-electrician the-burning-library the-educational-paradigm-shift the-front-porch-book the-human-salvage-yard the-little-economists-handbook the-little-economy the-living-library the-low-voltage-technician the-real-org-chart the-suicide-of-the-republic the-tyranny-of-debt trades-algebra trivium-rhetoric welding-specialists world-climb botany cell-biology cellular-energy chemistry-of-life classification ecology genetics human-body lab-skills zoology capability-gap poverty-inc-dependency domestic-laboratory work-integrated-learning reaching-the-offline-majority sticks-and-stones you-are-what-you-read the-sound-before-the-letter looking-for-john-wayne the-ghost-school-economy the-trivium-goes-mainstream the_nation_shaping_machine_blog_post concrete-masonry foundations-of-repair comprehension fluency decoding phonemic-awareness ';
/* ---------- READING PAGES: main site ---------- */
var MAIN_IN=[/^(trades-geometry|tpm|ai-tpm|roc|appliance-repair|residential-framing|residential-electrical|stonemasons|modern-tpm|building-maintenance|hvac|plumbing|surprise|every-way|computer-literacy|solar-pv|civic-literacy|old-glory|biology|little-economy|from-risk-to-reward|grade-\d-math|world-climb|12-freedoms|first-americans)-\d+$/,
 /-class$/,/-listen(-[a-z0-9]+)?$/,/-reader$/,/^dr-\d+/,/^helix-pillars\//];
var MAIN_LIST=' financial-literacy-crisis math-anxiety-cure teach-a-man-to-fish ai-tutoring-revolution critical-thinking-age-of-misinformation how-your-brain-learns collapse-critical-thinking discovering-self financial-literacy-research sticks-and-stones you-are-what-you-read the-sound-before-the-letter looking-for-john-wayne the-ghost-school-economy bedrock-of-tomorrow two-ways-to-read fractured-words comprehension-bridge ';

/* ---------- 1.1.0: NEVER ON THESE EITHER (whole addresses; read before every page list) ---------- */
var KEEP_OFF_MAIN=' historical-civic-hub campus-tour search find library books read-back change-order-for-yourself learner-thank-you mentor-thank-you learner-intake volunteer-application sovereign-handshake profile who-we-are gene-constant geno blog download recheck open-my-book read-your-ebook '+
 'adult-literacy-lab second-chance ways-to-read my-reading read-with-me read-my-paper before-you-sign make-the-month the-hiring-hall share-the-load resilience stress-slayer emotional-fortress shellbreaker-protocol shellbreaker-inventory debt-destroyer credit-card-trap wealth-debt '+
 'karaoke-reading arcade games wealthification wealthification-junior digital-farm-hub addition-adventure subtraction-safari multiplication-mountain barter-up-for-two the-strategy-table hometown youth ';
var KEEP_OFF_READ=' index 404 offline search find-anything directory library bookstore how-to-write-a-check books-a-to-z complete_catalog gsu_library gsu-media-library books_template hub_books_section sovereign-trades-bookshelf barter-bookshelf campus-map sovereign-handshake quid_pro_quo_page wall_of_gratitude passport rewards office-hours gene-call geno-hotline front-porch '+
 'adult-literacy-lab read-it-tonight never-too-late oral-reading-fluency solar-system-kids-hub borrow-it swap-market the-restoration-shop the-graduation-bell todays-summit summit-champion ';
/* ---------- 1.1.0: MORE PAGES: [site, subjects in order, first books, addresses]. One line per subject group.
   site: 'w' = www.globalsovereignuniversity.org, 'r' = read.globalsovereignuniversity.org. The line also picks the books. ---------- */
var MORE=[
 /* trades */
 ['w','t','its-only-a-small-change 50-ways-to-learn-a-trade','tradification trades-dictionary tool-bench trade-floor ways-to-learn-a-trade interactive-lab'],
 ['w','t','hvac-apprentices-field-guide','hvac-trade'],
 ['w','t','principles-of-professional-plumbing plumbing-maintenance-basics-guide how-to-become-a-plumber','plumbing-basics how-to-fix-a-leaky-faucet how-to-become-a-plumber'],
 ['w','t','basics-of-home-wiring sovereign-electrician the-apprentices-field-guide the-pre-apprentice-primer','how-to-wire-a-light-switch'],
 ['w','t','basic-appliance-repair','basic-appliance-repair fault-bench'],
 ['w','t','residential-framing carpentry-without-the-crew','residential-framing'],
 ['w','t','solar-photovoltaic-pv-installers basics-of-home-wiring','solar-pv'],
 ['w','tb','50-ways-to-learn-a-trade futurethink','career-guidance'],
 ['r','t','its-only-a-small-change 50-ways-to-learn-a-trade','tradification tradification-hub sovereign-trades-research trades-troubleshooter tool-library tool-library-kit'],
 ['r','t','basics-of-home-wiring sovereign-electrician the-apprentices-field-guide','conduit-fill-calculator voltage-drop-calculator'],
 ['r','t','hvac-apprentices-field-guide','hvac-btu-calculator'],
 ['r','tx','job-site-math trades-geometry trades-business-math applied-trades-geometry','contractors-field-math how-to-read-a-tape-measure arc-345-trades-lab roof-pitch-visualizer'],
 ['r','t','the-ultimate-guide-to-understanding-blueprints residential-framing','how-to-read-blueprints'],
 ['r','bt','business-of-the-trade trades-business-math','price-the-piece'],
 /* factories and maintenance */
 ['w','q','modern-total-productive-maintenance-tpm tpm-2-0','tpm modern-tpm'],
 ['w','q','industry-5-field-manual ai-tpm-a-profound-paradox','retrofit-planner ar-checklist-builder skill-ladder field-cases'],
 ['w','q','she-tpm','zero-energy'],['w','q','knowledge-workers-tpm','pilot-board'],['w','q','tqmain-duo-core-model','sop-bench'],
 ['w','q','autonomous-maintenance','stewards-bench seven-step-walk climbers-passport sound-bench'],
 ['w','q','tpm-education-and-training','tpm-education-and-training'],['w','q','the-efficiency-classroom','loss-log'],
 ['w','q','risk-based-manufacturing iso-9000-quality-management','living-register'],['w','q','iso-9000-quality-management risk-based-manufacturing','gap-walk'],
 /* business and money */
 ['w','b','entrepreneurship-basics from-risk-to-reward','entrepreneurship small-business business forge-your-future'],
 ['w','bk','asymmetrical-local-marketing the-forensic-equalizer','disruption-series forensic-equalizer'],
 ['w','bt','dictionary-of-equivalence business-of-the-trade','dictionary-of-equivalence cross-industry-translator'],
 ['w','mb','money-is-a-tool two-ledgers','financification economics compound-interest-visualizer freedom-clock'],
 ['w','mb','connect-trade-thrive the-art-and-mechanics-of-barter','connect-trade-thrive frankenstein-exchange'],
 ['r','mb','money-is-a-tool two-ledgers','financification financification-hub financial-literacy-research'],
 ['r','mb','the-art-and-mechanics-of-barter connect-trade-thrive','barter barter_calculator sovereign-barter-exchange trustline-ledger'],
 /* math */
 ['w','x','50-ways-to-learn-math math-as-a-language math-anxiety-for-adults','mathification language-of-mathematics math-at-home ways-to-learn-math karaoke-math'],
 ['w','xm','math-as-a-language money-is-a-tool','street-smart-math'],
 ['r','x','50-ways-to-learn-math math-as-a-language math-anxiety-for-adults','mathification-hub synergetic-math-hub'],
 ['r','x','4th-grade-math-workbook 50-ways-to-learn-math','4th-grade-math'],['r','x','5th-grade-math-workbook 50-ways-to-learn-math','5th-grade-math'],
 ['r','x','6th-grade-math-workbook 50-ways-to-learn-math','6th-grade-math'],['r','x','7th-grade-math-workbook 50-ways-to-learn-math','7th-grade-math'],
 ['r','x','8th-grade-math-workbook 50-ways-to-learn-math','8th-grade-math'],
 /* reading and writing */
 ['w','rw','28-ways-to-learn-to-read reading-at-the-speed-of-thought','readification phonics reading-and-writing way-karaoke-reading way-say-it-back farnsworth-reading new-ways-to-learn'],
 ['w','wuk','trivium-rhetoric','writification spellification say-one-true-thing from-blank-page-to-finished-work tell-me-what-happened the-sentence-up the-honest-argument weigh-it-in-the-balance writing-that-opens-doors find-your-voice'],
 ['r','rw','28-ways-to-learn-to-read','readification-hub phonics morphology vocabulary'],
 ['r','rk','reading-to-question','critical-reading'],
 ['r','wuk','trivium-rhetoric','writification-hub'],
 /* science, health, geography */
 ['w','skp','science-explorers-guide biology-how-life-works','science biology'],
 ['w','hs','the-sovereign-patient the-sovereign-household the-sovereign-caregiver','health-vitality'],
 ['w','gau','every-way-we-speak','geographication'],
 ['r','skp','science-explorers-guide biology-how-life-works','scientification elementary-science-hub science-explorer'],
 ['r','gsa','','world-climb-hub'],
 /* history and civics */
 ['w','ac','history-of-the-americans-vol-1-of-5','historification historical-civic-hub history-of-the-americans fork-in-the-road'],
 ['w','ca','civics-is-a-verb the-12-freedoms','civics the-good-citizen'],
 ['r','ac','history-of-the-americans-vol-1-of-5','historification history-of-the-americans-hub'],
 ['r','ca','civics-is-a-verb the-12-freedoms','civicification civification-hub lawification'],
 /* clear thinking */
 ['w','ku','prove-me-wrong arguing-like-free-people basic-principles-of-logic','debate steel-man'],
 ['w','k','50-essential-tools-to-think-for-yourself basic-principles-of-logic','thinkification critical-thinking claim-inspector the-plumb-line mini-workshops weigh-it-out what-if deep-research library/irreality'],
 ['w','kb','thought-soup the-forensic-equalizer creating-tomorrows-opportunities','thought-soup frankenstein-methodology the-collision ontological-os synthetix'],
 ['w','kp','critical-thinking-for-kids','critical-thinking-for-kids'],
 ['r','ku','prove-me-wrong arguing-like-free-people basic-principles-of-logic','steelman'],
 ['r','k','50-essential-tools-to-think-for-yourself basic-principles-of-logic','collapse-critical-thinking how-your-brain-learns sovereign-mind what-if-machine'],
 ['r','fk','there-can-be-a-better-life','self-reliance-research'],
 /* digital life and work with AI */
 ['w','dk','50-ways-to-master-the-digital-age the-privacy-blueprint','digitification computer-literacy'],
 ['w','dkb','futurethink learn-it-tonight-use-it-tomorrow','robot-proof ai-apex'],
 ['r','dk','50-ways-to-master-the-digital-age the-privacy-blueprint','digitification digitification-hub digitification-research phone-number-for-zero'],
 ['r','dc','digital-farm-7 the-privacy-blueprint','digital-farm-research'],
 ['r','btd','futurethink 50-ways-to-learn-a-trade learn-it-tonight-use-it-tomorrow','futurethink futurethink-pivot'],
 /* people and languages */
 ['w','uw','every-way-we-speak read-the-room translating-the-divide','humanics linguification language-lab every-way-we-speak silent-language translating-the-divide language-bridge'],
 ['w','ub','read-the-room the-dignity-of-the-deal the-real-org-chart','leadership-influence'],
 ['r','uw','read-the-room every-way-we-speak translating-the-divide','behavior_hub world-languages'],
 /* homeschool, teaching and how GSU works */
 ['w','pk','the-educational-paradigm-shift the-unschooling-high-school-handbook','homeschool homeschool-guide record-kit skills-map the-second-report-card class-in-a-box teachable-agents field-room 3d-tabletop learning-packs free-tutor dial-a-teacher'],
 ['w','pk','the-educational-paradigm-shift desirable-difficulty','future-of-education the-hybrid-turn zombie-diagnosis grand-challenges living-portfolios wisdom-bridge master-architect apostle-track university-on-a-stick'],
 ['w','thm','self-reliant-issue-1 the-sovereign-household the-shellbreaker-protocol money-is-a-tool','off-grid self-reliance'],
 ['r','pk','the-educational-paradigm-shift the-unschooling-high-school-handbook','gsu-homeschool-hub gamification-flywheel-hub']
];
/* Hubs that already show the sideways "Books for this subject" row and may also have the low window (never within 900 px of it) */
var SIDEWAYS_OK=' civics historification science financification health-vitality tradification business critical-thinking thinkification geographication digitification writification readification mathification karaoke-math ';

/* Tools made of one long column: the window waits until after the whole tool */
var AT_END=' compound-interest-visualizer freedom-clock living-register sop-bench climbers-passport loss-log weigh-it-out thought-soup sound-bench record-kit retrofit-planner ar-checklist-builder skill-ladder field-cases pilot-board zero-energy stewards-bench seven-step-walk gap-walk '+
 'claim-inspector steel-man mini-workshops cross-industry-translator the-second-report-card career-guidance the-collision language-bridge skills-map fault-bench street-smart-math fork-in-the-road class-in-a-box what-if '+
 'futurethink-pivot price-the-piece phone-number-for-zero what-if-machine trustline-ledger steelman barter how-to-read-a-tape-measure ';

/* ---------- THE BOOKS: slug|title|Gumroad name ('=' same as slug)|subjects ----------
   a American history, b business, c civics, d digital, e elders and care, f inner life, g geography, h health, k thinking,
   m money, p parents and homeschool, q TPM and industry, r reading, s science, t trades, u communication, w writing, x math,
   n general mix (newest and broadest). Every line: /books/ page and button checked live Dec 22 2026. */
var BOOKS=[
"futurethink|FutureThink|=|bkdn",
"the-answer-er|The Answer ER|=|fmen",
"prove-me-wrong|Prove Me Wrong|=|cku",
"the-apprentices-field-guide|The Apprentice's Field Guide|zaaqs|t",
"its-only-a-small-change|It's Only a Small Change|=|tbn",
"learn-it-tonight-use-it-tomorrow|Learn It Tonight, Use It Tomorrow|=|kdn",
"the-pre-apprentice-primer|The Pre-Apprentice Primer|dvzthb|t",
"plumbing-maintenance-basics-guide|Plumbing Maintenance Basics Guide|=|t",
"how-to-become-a-plumber|How to Become a Plumber|=|tn",
"the-windtechs-field-manual|The Windtech's Field Manual|=|tq",
"the-human-salvage-yard|The Human Salvage Yard|=|ecn",
"the-living-library|The Living Library|=|epcn",
"the-burning-library|The Burning Library|=|e",
"the-low-voltage-technician|The Low-Voltage Technician|=|t",
"sovereign-electrician|Residential Electrical|residential-electrical|t",
"principles-of-professional-plumbing|Principles of Professional Plumbing|=|t",
"hvac-apprentices-field-guide|The HVAC Apprentice's Field Guide|=|t",
"basics-of-home-wiring|Basics of Home Wiring|=|t",
"residential-framing|Residential Framing|=|t",
"carpentry-without-the-crew|Carpentry Without the Crew|=|t",
"trades-geometry|Trades Geometry|=|tx",
"trades-business-math|Trades Business Math|=|tbx",
"job-site-math|Job-Site Math|=|tx",
"trades-algebra|Trades Algebra|=|tx",
"the-stonemasons-discipline|The Stonemason's Discipline|=|t",
"concrete-and-masonry|Concrete and Masonry|=|t",
"interior-painting|Interior Painting and Wall Refreshes|=|t",
"basic-appliance-repair|Basic Appliance Repair|=|t",
"solar-photovoltaic-pv-installers|Solar Photovoltaic (PV) Installers|solar-pv-installers|t",
"50-ways-to-learn-a-trade|50 Ways to Learn a Trade|=|t",
"the-ultimate-guide-to-understanding-blueprints|The Ultimate Guide to Understanding Blueprints|understanding-blueprints|t",
"the-ceiling-tile-installers-blueprint|The Ceiling Tile Installer's Blueprint|ceiling-tile-installers-blueprint|t",
"applied-trades-geometry|Applied Trades Geometry|=|tx",
"cdl-commercial-driving|CDL: Commercial Driving|=|t",
"diesel-and-heavy-equipment|Diesel and Heavy Equipment|=|tq",
"window-security-and-maintenance|Window Security and Maintenance|=|t",
"business-of-the-trade|Business of the Trade|=|tbn",
"money-is-a-tool|Money Is a Tool for a Free Life|=|mn",
"two-ledgers|Two Ledgers|=|mfn",
"the-tyranny-of-debt|The Tyranny of Debt|=|ma",
"raising-a-little-economist|Raising a Little Economist|=|mp",
"the-little-economists-handbook|The Little Economist's Handbook|=|mp",
"the-little-economy|The Little Economy|=|mp",
"the-art-and-mechanics-of-barter|The Art and Mechanics of Barter|=|mb",
"connect-trade-thrive|Connect. Trade. Thrive.|=|mb",
"the-shellbreaker-protocol|The Shellbreaker Protocol|shellbreaker-protocol|mf",
"the-broken-mirror|The Broken Mirror|=|mf",
"entrepreneurship-basics|Entrepreneurship Basics|=|b",
"from-risk-to-reward|From Risk to Reward|=|b",
"60-resources-to-create-or-grow-your-business|60 Resources to Create or Grow Your Business|60-resources|b",
"asymmetrical-local-marketing|Asymmetrical Local Marketing|=|b",
"word-of-mouth|Word of Mouth|=|b",
"igniting-change|Igniting Change|=|b",
"creating-tomorrows-opportunities|Creating Tomorrow's Opportunities|=|bd",
"the-real-org-chart|The Real Org Chart|=|bq",
"the-smart-procurement-playbook-for-small-business|The Smart Procurement Playbook|smart-procurement-playbook|b",
"the-dignity-of-the-deal|The Dignity of the Deal|dignity-of-the-deal|bu",
"surprise-is-constant|Surprise Is Constant|=|bk",
"the-forensic-equalizer|The Forensic Equalizer|=|bkq",
"civics-without-apology|Civics Without Apology|=|cn",
"the-12-freedoms|The 12 Freedoms|=|ca",
"civics-is-a-verb|Civics Is a Verb|=|cp",
"old-glory|Old Glory|=|ca",
"arguing-like-free-people|Arguing Like Free People|=|cku",
"freedom-of-speech-without-apology|Freedom of Speech Without Apology|=|c",
"the-suicide-of-the-republic|The Suicide of the Republic|=|ca",
"beyond-the-sword|Beyond the Sword|=|c",
"digital-farm-7|Digital Farm|digital-farm|cd",
"the-great-lawgivers-2|The Great Lawgivers, Edition 2|the-great-lawgivers|ac",
"raising-a-little-communist|Raising a Little Communist|=|cp",
"history-of-the-americans-vol-1-of-5|History of the Americans, Volume I|history-of-the-americans-volume-1|ag",
"history-of-the-americans-ii|History of the Americans, Volume II|history-of-the-americans-volume-2|a",
"history-of-the-americans|History of the Americans, Volume III|history-of-the-americans-volume-3|a",
"history-of-the-americans-iv|History of the Americans, Volume IV|history-of-the-americans-volume-4|a",
"freedoms-ring-and-light|Freedom's Ring and Light|=|ac",
"history-of-the-americans-for-kids|History of the Americans for Kids|=|agp",
"science-explorers-guide|Science Explorer's Guide|=|sgn",
"biology-how-life-works|Biology: How Life Works|=|s",
"genetics-homeschool-edition|Genetics: Homeschool Edition|=|s",
"the-sovereign-patient|The Sovereign Patient|=|hn",
"the-sovereign-household|The Sovereign Household|=|h",
"the-sovereign-caregiver|The Sovereign Caregiver|=|he",
"50-essential-tools-to-think-for-yourself|50 Essential Tools to Think for Yourself|think-for-yourself|kn",
"basic-principles-of-logic|Basic Principles of Logic|=|k",
"critical-thinking-for-kids|Critical Thinking for Kids|=|kp",
"thought-soup|Thought Soup|=|kf",
"moral-arithmetic|Moral Arithmetic|=|kf",
"dictionary-of-equivalence|Dictionary of Equivalence|=|kx",
"desirable-difficulty|Desirable Difficulty|=|kpf",
"fractured-words-fractured-worlds|Fractured Words, Fractured Worlds|=|rkd",
"50-ways-to-master-the-digital-age|50 Ways to Master the Digital Age|=|d",
"the-privacy-blueprint|The Privacy Blueprint|=|d",
"28-ways-to-learn-to-read|28 Ways to Learn to Read|=|rwn",
"the-reading-climb|The Reading Climb|=|rw",
"reading-at-the-speed-of-thought|Reading at the Speed of Thought|=|rw",
"reading-to-question|Reading to Question|=|rk",
"phonemic-awareness|Phonemic Awareness|=|r",
"trivium-rhetoric|Trivium Rhetoric|=|wku",
"50-ways-to-learn-math|50 Ways to Learn Math|=|xn",
"math-as-a-language|Math as a Language|=|x",
"4th-grade-math-workbook|4th Grade Math Workbook|=|x",
"5th-grade-math-workbook|5th Grade Math Workbook|=|x",
"6th-grade-math-workbook|6th Grade Math Workbook|=|x",
"7th-grade-math-workbook|7th Grade Math Workbook|=|x",
"8th-grade-math-workbook|8th Grade Math Workbook|=|x",
"math-anxiety-for-adults|Math Anxiety for Adults|=|x",
"make-24-game|Make 24|make-24|x",
"the-educational-paradigm-shift|The Educational Paradigm Shift|=|pn",
"the-unschooling-high-school-handbook|The Unschooling High School Handbook|unschooling-high-school-handbook|p",
"morals-character-values|Morals, Character, Values|=|pf",
"translating-the-divide|Translating the Divide|=|u",
"50-ways-to-master-human-communication|50 Ways to Master Human Communication|=|uw",
"every-way-we-speak|Every Way We Speak|=|uw",
"read-the-room|Read the Room|=|u",
"predatory-human-behavior|Predatory Human Behavior|=|u",
"resilience-and-coping-with-failure|Resilience and Coping with Failure|=|f",
"envy-and-the-poison-of-a-victim-mentality|Envy and the Poison of a Victim Mentality|=|f",
"dynamic-stability|Dynamic Stability|=|f",
"anxiety-and-fear|Anxiety and Fear|=|f",
"the-rumination-book|The Rumination Book|=|f",
"rumination-workbook|Rumination Workbook|the-rumination-workbook|f",
"catastrophizing-book|Catastrophizing|catastrophizing-workbook|f",
"there-can-be-a-better-life|There Can Be a Better Life|=|fe",
"self-reliant-issue-1|SELF-RELIANT, Issue 1|=|t",
"modern-total-productive-maintenance-tpm|Modern Total Productive Maintenance (TPM)|modern-tpm|q",
"tpm-2-0|TPM 2.0|=|q",
"ai-tpm-a-profound-paradox|AI + TPM|ai-tpm|q",
"industry-5-field-manual|The Industry 5.0 Field Manual|=|q",
"autonomous-maintenance|Autonomous Maintenance|=|q",
"the-efficiency-classroom|The Efficiency Classroom|=|q",
"tpm-education-and-training|TPM Education and Training|=|q",
"knowledge-workers-tpm|The Knowledge Worker's TPM|=|q",
"she-tpm|SHE TPM|=|q",
"tqmain-duo-core-model|TQMain Duo-Core Model|=|q",
"risk-based-manufacturing|Risk-Based Manufacturing|=|q",
"iso-9000-quality-management|ISO 9000 Quality Management|=|q",
"karaoke-everything|KARAOKE Everything|=|casmhtbkgdwrxn"
];
/* Paperbacks: the IngramSpark Share & Sell links of record (data/gsu-paperback-links.json), slug: [price, link id] */
var PAPER={
'28-ways-to-learn-to-read':['13.99','MrpmvunnbuSnqVOX2LcRwwOoDRKM8MQSnNxYs1S8EOS'],
'6th-grade-math-workbook':['19.99','MUFTrOnMfUOSRbisVnCDHUuguvDQzL6KFNwI3Umvmj2'],
'4th-grade-math-workbook':['19.99','ueWBjKypuUCnSi4vM13MBiv819jNtM3b3LVwUTz48Cs'],
'hvac-apprentices-field-guide':['21.99','7Xi64guWU9VNETGg8ewHa3LLAyXARCSSL4WCG2DE4QS'],
'principles-of-professional-plumbing':['29.99','4Ox7CVriQ1bSrB8OTtLnaKoVGaDKBCuc0INIfPtJWZr'],
'trades-business-math':['24.99','c8NdhNJdRgyZH7ffofIm6YgizqYf48m6ju9o8tFcfYM'],
'job-site-math':['17.99','olyCo7r3TQzz53k0ZCZMFcvmfey8AOUk6lcUtarM2je'],
'trades-algebra':['19.99','B4hc1zF5HdsvMddWI5RlowIVMX1GsECjcRt0480vwwH'],
'50-ways-to-learn-a-trade':['19.99','G7r6TtVKI1pc1mMmMdmVAXweQl3XcfMTaN0nzEoDxmo'],
'the-stonemasons-discipline':['19.99','qC4IUb7Cjm3EEBm2rasC0iQ1OeR6qCJhN0KsahfeKvS'],
'solar-photovoltaic-pv-installers':['19.99','mrdZJxHONjqC0FjD1E3VkGxqAlRC9lqcIXjWdWNUyqq'],
'basics-of-home-wiring':['29.99','GpoH4AWNdTnDHEPBJJsuewRvSU4Voq0J4HdoYnN63g2'],
'carpentry-without-the-crew':['19.99','NUSpqClBHwesQeLp0GlbLStMdawXGYng6FtidfQzmgw'],
'trades-geometry':['21.99','7oFDXfhmW2SMTCugC5fHOrwlDX9xXzDUzEnwJaJszZ2'],
'the-ceiling-tile-installers-blueprint':['19.99','2dxE7TRYEa5NENdG1wSNqYjV9Lh0B5ktAiclHu1pIY1'],
'the-ultimate-guide-to-understanding-blueprints':['19.99','sU0b6GuxGotZnCbYxpd9cxlCd4O0dljLplLN45AK3oY'],
'basic-appliance-repair':['19.99','WXhkrdPEhXmV13rn6fY0thr3BGSgJdauEmGTPDhJgyg'],
'residential-framing':['24.99','mp0m8Utu0lyqjB1FOUuPTl8cOY52xmLU3T41yTcPv0u']
};
/* ---------- WHICH BOOKS FOR WHICH PAGE: [address pattern, subjects in order, this page's own book(s) first] ---------- */
var RULES=[
 [/^residential-electrical-/,'t','basics-of-home-wiring sovereign-electrician the-apprentices-field-guide the-pre-apprentice-primer'],
 [/electric|wiring|breaker|switch/,'t','sovereign-electrician basics-of-home-wiring the-apprentices-field-guide the-pre-apprentice-primer the-low-voltage-technician'],
 [/plumb|faucet|copper/,'t','principles-of-professional-plumbing plumbing-maintenance-basics-guide how-to-become-a-plumber'],
 [/hvac|heating/,'t','hvac-apprentices-field-guide'],
 [/appliance/,'t','basic-appliance-repair'],
 [/framing|carpent|woodwork/,'t','residential-framing carpentry-without-the-crew'],
 [/stonemason/,'t','the-stonemasons-discipline concrete-and-masonry'],
 [/concrete|masonry/,'t','concrete-and-masonry the-stonemasons-discipline'],
 [/painting|drywall/,'t','interior-painting'],
 [/solar/,'t','solar-photovoltaic-pv-installers'],
 [/windtech/,'t','the-windtechs-field-manual'],
 [/trades-geometry/,'tx','trades-geometry applied-trades-geometry'],
 [/trades-algebra/,'tx','trades-algebra job-site-math'],
 [/ai-tpm/,'q','ai-tpm-a-profound-paradox tpm-2-0'],
 [/tpm|industrial-maint|oee|autonomous|breakdown|changeover|pillars-tpm/,'q','modern-total-productive-maintenance-tpm tpm-2-0'],
 [/building-maint|foundations-of-repair|welding|roof|trade|apprentice|blueprint|contractor/,'t',''],
 [/^roc-|org-chart/,'b','the-real-org-chart'],
 [/surprise/,'bk','surprise-is-constant'],
 [/every-way|living-in-two-languages|sounds-you-never-made|polyglot|language/,'uw','every-way-we-speak'],
 [/two-ways-to-read|fractured/,'rk','fractured-words-fractured-worlds'],
 [/risk-to-reward/,'b','from-risk-to-reward'],
 [/little-econom/,'mp','the-little-economy the-little-economists-handbook raising-a-little-economist'],
 [/tyranny-of-debt|debt|poverty|dependency|cloward/,'mc','the-tyranny-of-debt the-shellbreaker-protocol'],
 [/barter|swap/,'mb','the-art-and-mechanics-of-barter connect-trade-thrive'],
 [/grade-4|4th-grade/,'x','4th-grade-math-workbook'],[/grade-5|5th-grade/,'x','5th-grade-math-workbook'],
 [/grade-6|6th-grade/,'x','6th-grade-math-workbook'],[/grade-7|7th-grade/,'x','7th-grade-math-workbook'],
 [/grade-8|8th-grade/,'x','8th-grade-math-workbook'],
 [/math-anxiety/,'x','math-anxiety-for-adults'],
 [/math|fraction|integer/,'x',''],
 [/patient|caregiver|household/,'he','the-sovereign-patient the-sovereign-household the-sovereign-caregiver'],
 [/vitality|human-body|health|pharmac/,'hs',''],
 [/genetics/,'sgk','genetics-homeschool-edition biology-how-life-works'],
 [/biology|botany|(^|-)cell(-|u)|chemistry-of-life|classification|ecology|lab-skills|zoology|laborator|heredity/,'sgk','biology-how-life-works science-explorers-guide genetics-homeschool-edition'],
 [/science/,'s','science-explorers-guide'],
 [/world-?climb|living-map|geograph/,'gas',''],
 [/first-americans|lawgivers/,'ac','history-of-the-americans-vol-1-of-5 the-great-lawgivers-2'],
 [/old-glory/,'ca','old-glory'],[/12-freedoms|freedom-from|five-freedoms/,'ca','the-12-freedoms'],
 [/history|epic-heart|southern-victory|star-trek|american-story|american-spirit/,'ac',''],
 [/civic|sword|republic|sovereignty|voice-my-name|listen-my-voice|speech|liberty|moral-display|federal|hegemony|managed-equity|crosswalk/,'cka',''],
 [/argu|prove-me-wrong|steel|debate|honest-argument|same-fight|persuade/,'ku','arguing-like-free-people basic-principles-of-logic'],
 [/computer-literacy|digit|privacy|high-on-ai|ai-apex|geno|cognitive_sovereignty|algorithm/,'dk','50-ways-to-master-the-digital-age the-privacy-blueprint'],
 [/14-?000/,'pt','the-educational-paradigm-shift 50-ways-to-learn-a-trade'],
 [/homeschool|exodus|paradigm|reengineering|poison_ivy|ghost-school|unschool|domestic|raising|parent|kids|child|toddler|allowance|b_flation|harvard|excellence/,'pm','the-educational-paradigm-shift the-unschooling-high-school-handbook'],
 [/moral|character/,'pfk','morals-character-values moral-arithmetic'],
 [/bystander|john-wayne|broken-begin|helpless|rumination|decisive|certainty|self-?relian|resilien|discovering-self/,'fk',''],
 [/elder|porch|salvage|library|signal|forgotten/,'e',''],
 [/spell|sentence|blank-page|voice|true-thing|what-happened|weigh-it|opens-doors|writ|rhetoric|trivium|grammar|write/,'wuk',''],
 [/phon|decod|sound|reading|read|fluency|vocab|word|comprehen|morph|literacy|letter|orton|schwa|helix/,'rw',''],
 [/think|logic|misinfo|irreality|fog|ignorance|inquiry|capability|manipul|fallac|propaganda|bias/,'k','50-essential-tools-to-think-for-yourself'],
 [/money|financ|econom|payday|price|markup|saving|lemonade|wealth/,'mb','money-is-a-tool'],
 [/business|entrepreneur|founder|marketing|startup|owner/,'b','entrepreneurship-basics'],
 [/futurethink|automat|robot/,'bkd','futurethink']
];

/* ================= nothing below needs editing to add books or pages ================= */
var W='https://www.globalsovereignuniversity.org',R='https://read.globalsovereignuniversity.org',G='https://constantgene.gumroad.com/l/',I='https://shop.ingramspark.com/b/084?params=';
var ADS='AW-18179257989/VUKXCKii0qkdEIXtxdxD',GA4='G-PDCY5W0CQN',KEY='gsuBookRail',EBOOK='3.99',SPEED=20,MAX=10;
var d=document,de=d.documentElement,isRead=!/^www\.|^globalsov/.test(location.hostname);
var key=decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g,'').replace(/\.html?$/i,'').toLowerCase();
var api=window.GSU_BOOK_RAIL={version:'1.1.0',mode:'none',key:key,why:''};
function no(w){api.why=w}
try{if(window.self!==window.top)return no('iframe')}catch(e){return no('iframe')}

var more=null;   /* the MORE line this page is on, or null for a reading page */
function allowed(){
 var b=d.body,a=b&&b.getAttribute('data-gsu-rail');if(!b||a==='off')return no('off');
 for(var i=0;i<EXCLUDE.length;i++)if(EXCLUDE[i].test(key))return no('excluded '+i);
 if((isRead?KEEP_OFF_READ:KEEP_OFF_MAIN).indexOf(' '+key+' ')>-1||/(^|-)thank-you(-|$)/.test(key))return no('kept off');
 if(d.querySelector('.gsu-bk,[data-gsu-books],script[src*="gsu-book-carousel"][data-on]')&&(isRead||!MORE_ON||SIDEWAYS_OK.indexOf(' '+key+' ')<0))return no('carousel');
 if(a==='on')return true;
 var L=isRead?READ_IN:MAIN_IN,S=isRead?READ_LIST:MAIN_LIST;
 if(S.indexOf(' '+key+' ')>-1)return true;
 for(i=0;i<L.length;i++)if(L[i].test(key))return true;
 if(!isRead&&ARTICLES&&/^post\//.test(key))return true;
 if(MORE_ON)for(i=0;i<MORE.length;i++)if(MORE[i][0]===(isRead?'r':'w')&&(' '+MORE[i][3]+' ').indexOf(' '+key+' ')>-1){more=MORE[i];return true}
 return no('not on a list');
}

/* ---------- choose the books ---------- */
var T={},ORDER=[];
BOOKS.forEach(function(l){var p=l.split('|');if(p[0]==='learn-it-tonight-use-it-tomorrow'&&!READY_LIT)return;
 T[p[0]]={s:p[0],t:p[1],g:p[2]==='='?p[0]:p[2],k:p[3],p:PAPER[p[0]]};ORDER.push(p[0])});
function pick(){
 var out=[],i,own='',subj='';
 function add(s){if(T[s]&&out.indexOf(s)<0&&out.length<MAX)out.push(s)}
 var base=key.replace(/^.*\//,'').replace(/^listen-/,'').replace(/-listen(-[a-z0-9]+)?$|-reader$|-book$|-class$|-chapter-\d+$|-\d+$/,'');
 [key.replace(/-(book|class)$/,""),base,"the-"+base].forEach(add);
 /* the main site already names the book a lesson teaches from: that one goes first */
 var ot=d.querySelector('.gsu-ot-t'),ott=ot?ot.textContent.toLowerCase().replace(/^the |[^a-z0-9]+/g,' ').trim():'';
 if(ott)ORDER.forEach(function(s){var t=T[s].t.toLowerCase().replace(/^the |[^a-z0-9]+/g,' ').trim();if(ott===t||ott.indexOf(t+' ')===0||t.indexOf(ott+' ')===0)add(s)});
 if(more)more[2].split(' ').forEach(add);
 var main=d.querySelector('h1'),title=((main&&main.textContent)||d.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
 function find(s){for(var j=0;j<RULES.length;j++)if(RULES[j][0].test(s))return RULES[j]}
 var r=find(key.replace(/^(post|helix-pillars)\//,''))||find(title);
 if(more)subj=more[1];else if(r){r[2].split(' ').forEach(add);subj=r[1]}else if(out.length)subj=T[out[0]].k.replace('n','');
 /* the rest of each subject, starting at a different book on each page so the whole shelf gets seen */
 var h=0;for(i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
 for(i=0;i<subj.length;i++){var L=[],M=[];ORDER.forEach(function(s){if(s!=='karaoke-everything'&&T[s].k.indexOf(subj[i])>-1)(T[s].k[0]===subj[i]?L:M).push(s)});
  L=L.map(function(s,q){return L[(h+q)%L.length]}).concat(M);                 /* books mainly about it first, then the ones that touch it */
  for(var j=0,cap=i?3:MAX-2;j<L.length&&j<cap;j++)add(L[j])}
 for(i=0;i<ORDER.length&&out.length<MAX;i++)if(T[ORDER[i]].k.indexOf('n')>-1&&(out.length<(more?6:8)||!subj)&&ORDER[i]!=='karaoke-everything')add(ORDER[i]);
 if(out.length<MAX&&!more)add('karaoke-everything');
 return out.map(function(s){return T[s]});
}

/* ---------- counting ---------- */
var sent={};
function count(b,kind){
 var id=b.s+kind;if(sent[id])return;sent[id]=1;
 try{var g=window.gtag;if(typeof g!=='function')return;
  var v=parseFloat(kind==='p'?b.p[0]:EBOOK),o={send_to:GA4,book:b.s,value:v,currency:'USD',source:'book-rail',placement:api.mode,page_path:location.pathname,transport_type:'beacon'};
  if(kind==='p')o.channel='ingramspark';
  g('event',kind==='p'?'gsu_paperback_click':'gsu_store_click',o);
  g('event','conversion',{send_to:ADS,value:v,currency:'USD',transport_type:'beacon'});}catch(e){}
}

/* ---------- drawing ---------- */
var CSS=':host{all:initial;display:block}:host([hidden]){display:none!important}*{box-sizing:border-box}'+
'.r{background:#000;color:#F5F1E8;border:1px solid #C9A84C;border-top:3px solid #E10600;border-radius:10px;overflow:hidden;font:400 15px/1.35 Arial,Helvetica,sans-serif;display:flex;flex-direction:column;height:100%;text-align:left}'+
'.h{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:6px 8px 6px 12px;border-bottom:1px solid #3a2f10;background:#000}'+
'.h div{flex:1 1 auto;min-width:0}.h b{display:block;font:700 16px/1.2 Arial,Helvetica,sans-serif;color:#F2C14E}.h i{font:400 14px/1.25 Arial,Helvetica,sans-serif;color:#D9D2C5}'+
'button{flex:0 0 auto;width:44px;height:44px;padding:0;border:1px solid #C9A84C;border-radius:8px;background:#000;color:#F2C14E;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
'button svg{width:18px;height:18px;fill:currentColor;display:block}button:hover{background:#C9A84C;color:#000}'+
'.v{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;position:relative;scrollbar-width:none;-ms-overflow-style:none}.v::-webkit-scrollbar{display:none}'+
'ul{list-style:none;margin:0;padding:0}li{padding:12px;border-bottom:1px solid #2a220c;display:flex;gap:12px;align-items:flex-start}'+
'a{color:inherit;text-decoration:none}.c{flex:0 0 96px;display:block}.c img{display:block;width:100%;height:auto;aspect-ratio:264/342;object-fit:cover;border-radius:4px;background:#14110a;border:1px solid #3a2f10;font-size:14px;color:#D9D2C5}'+
'.x{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:8px}.t{font:700 16px/1.25 Arial,Helvetica,sans-serif;color:#F5F1E8;display:block;overflow-wrap:break-word}.t:hover{color:#F2C14E;text-decoration:underline}'+
'.b{display:flex;align-items:center;justify-content:center;min-height:44px;padding:6px 8px;border-radius:8px;font:700 15px/1.2 Arial,Helvetica,sans-serif;text-align:center;border:2px solid #C9A84C}'+
'.e{background:#C9A84C;color:#000}.e:hover{background:#F2C14E;border-color:#F2C14E}.p{background:#000;color:#F2C14E}.p:hover{background:#F2C14E;color:#000}'+
'a:focus-visible,button:focus-visible,.v:focus-visible{outline:3px solid #fff;outline-offset:-3px}'+
/* beside the text */
'.side .h{flex-wrap:wrap;padding:8px;gap:6px}.side .h div{flex:1 0 100%;text-align:center}.side .h{justify-content:center}'+
'.side li{flex-direction:column;align-items:stretch;gap:8px;padding:12px 10px}.side .c{flex:none;width:124px;margin:0 auto}.side .t{font-size:15px;text-align:center}'+
/* in the page, wide */
'.wide ul{display:grid;grid-template-columns:1fr 1fr}.wide li:nth-child(odd){border-right:1px solid #2a220c}'+
/* low in the page (1.1.0) */
'.low{max-width:680px;margin:0 auto}@media(max-width:640px){.low.wide ul{display:block}.low.wide li{border-right:0!important}}'+
'.touch .v{overflow:hidden}.slim .h i{display:none}'+
'@media print{:host{display:none!important}}';
var SVG={pause:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>',play:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l13 8-13 8z"/></svg>',
 up:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5l8 9-2 2-6-7-6 7-2-2z"/></svg>',down:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15l8-9-2-2-6 7-6-7-2 2z"/></svg>'};
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var camp=((isRead?'read-':'')+key.replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''))||'home';
function card(b,i,clone){
 var tb=clone?' tabindex="-1"':'',nt=' target="_blank" rel="noopener"',q='?utm_source=gsu-website&utm_medium=book-rail&utm_campaign='+encodeURIComponent(camp),n=esc(b.t);
 return '<li><a class="c" href="'+W+'/books/'+b.s+'"'+tb+nt+(clone?'':' aria-label="See '+n+' (opens in a new tab)"')+'><img data-s="'+R+'/covers/rail/'+b.s+'.jpg" alt="Cover of '+n+'" width="264" height="342"></a><div class="x">'+
  '<a class="t" href="'+W+'/books/'+b.s+'"'+tb+nt+'>'+n+'</a>'+
  (b.p?'<a class="b p" data-i="'+i+'" data-k="p" href="'+I+b.p[1]+'"'+tb+nt+' aria-label="Buy the paperback of '+n+' for $'+b.p[0]+' (opens in a new tab)">Paperback $'+b.p[0]+'</a>':'')+
  '<a class="b e" data-i="'+i+'" data-k="e" href="'+G+b.g+q+'"'+tb+nt+' aria-label="Buy the ebook of '+n+' for $'+EBOOK+' (opens in a new tab)">Ebook $'+EBOOK+'</a></div></li>';
}

var mqR=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
var coarse=window.matchMedia?matchMedia('(hover: none) and (pointer: coarse)').matches:false;
var host,view,setEl,btn,list,alive=0;
var st={paused:false,hover:false,focus:false,hold:0,near:false,shown:true,pos:0,last:0,raf:0};
try{st.paused=localStorage.getItem(KEY)==='paused'}catch(e){}

function make(mode,w){
 list=list||pick();
 var L=list,wide=mode==='inline'&&w>=620;if(wide&&L.length%2)L=L.slice(0,-1);
 host=d.createElement('aside');host.id='gsu-book-rail';host.setAttribute('aria-label','Books from GSU');
 var sh=host.attachShadow({mode:'open'}),loop=!mqR.matches,touch=coarse&&mode==='inline'&&loop;
 sh.innerHTML='<style>'+CSS+'</style><div class="r '+(mode==='side'?'side':'flow')+(more&&mode==='inline'?' low':'')+(wide?' wide':'')+(touch?' touch':'')+(mode==='inline'&&w<335?' slim':'')+'"><div class="h"><div><b>Books from GSU</b>'+(mode==='side'?'':'<i>Every sale keeps GSU free.</i>')+'</div>'+
  (loop?'<button type="button" class="pp"></button>':'')+'<button type="button" class="up" aria-label="Previous book">'+SVG.up+'</button><button type="button" class="dn" aria-label="Next book">'+SVG.down+'</button></div>'+
  '<div class="v" tabindex="-1"><ul>'+L.map(function(b,i){return card(b,i)}).join('')+'</ul>'+(loop?'<ul aria-hidden="true">'+L.map(function(b,i){return card(b,i,1)}).join('')+'</ul>':'')+'</div></div>';
 view=sh.querySelector('.v');setEl=sh.querySelector('ul');btn=sh.querySelector('.pp');st.pos=0;
 function label(){if(btn){btn.innerHTML=st.paused?SVG.play:SVG.pause;btn.setAttribute('aria-label',st.paused?'Play: let the books move':'Pause the moving books');btn.title=st.paused?'Play':'Pause'}}
 label();
 if(btn)btn.addEventListener('click',function(){st.paused=!st.paused;st.hold=0;label();try{localStorage.setItem(KEY,st.paused?'paused':'playing')}catch(e){}wake()});
 function step(n){var it=setEl.children,H=setEl.getBoundingClientRect().height,y=view.scrollTop,row=wide?2:1,i,k=0;
  if(loop&&n<0&&y<4){y+=H;view.scrollTop=y}
  if(loop&&n>0&&y>=H){y-=H;view.scrollTop=y}
  var tops=[];for(i=0;i<it.length;i+=row)tops.push(it[i].offsetTop);if(loop)tops.push(H);
  if(n>0){for(k=0;k<tops.length&&tops[k]<=y+4;)k++;k=Math.min(k,tops.length-1)}else{for(k=tops.length-1;k>0&&tops[k]>=y-4;)k--}
  if(y>H){tops=tops.map(function(t){return t+H});if(n<0){for(k=tops.length-1;k>0&&tops[k]>=y-4;)k--}}
  st.hold=performance.now()+6000;
  try{view.scrollTo({top:tops[k],behavior:mqR.matches?'auto':'smooth'})}catch(e){view.scrollTop=tops[k]}setTimeout(covers,450);wake()}
 sh.querySelector('.up').addEventListener('click',function(){step(-1)});sh.querySelector('.dn').addEventListener('click',function(){step(1)});
 view.addEventListener('mouseenter',function(){st.hover=true});view.addEventListener('mouseleave',function(){st.hover=false;st.pos=view.scrollTop;wake()});
 sh.addEventListener('focusin',function(e){if(e.target!==btn){var f=true;try{f=e.target.matches(':focus-visible')}catch(x){}st.focus=f}});
 sh.addEventListener('focusout',function(){st.focus=false;wake()});
 ['touchstart','touchmove','wheel'].forEach(function(n){host.addEventListener(n,function(){st.hold=performance.now()+4000},{passive:true})});
 view.addEventListener('scroll',function(){if(!moving())covers()},{passive:true});
 sh.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-k]');if(a)count(L[+a.getAttribute('data-i')],a.getAttribute('data-k'))});
 sh.addEventListener('auxclick',function(e){if(e.button!==1)return;var a=e.target.closest&&e.target.closest('a[data-k]');if(a)count(L[+a.getAttribute('data-i')],a.getAttribute('data-k'))});
 if(window.IntersectionObserver){new IntersectionObserver(function(x){st.shown=x[0].isIntersecting;wake()}).observe(host);
  var io=new IntersectionObserver(function(x){if(x[0].isIntersecting){st.near=true;covers();io.disconnect()}},{rootMargin:'500px'});io.observe(host)}else st.near=true;
 api.mode=mode;api.books=L.map(function(b){return b.s});api.host=host;api.state=st;api.why='';
 return host;
}
/* covers load only when the box is near view and the card is at or just below the window */
function covers(){if(!st.near||!view)return;var im=view.querySelectorAll('img[data-s]'),y=view.scrollTop,h=view.clientHeight,vt=view.getBoundingClientRect().top;
 for(var i=0;i<im.length;i++){var t=im[i].getBoundingClientRect().top-vt;if(t<h+320&&t>-500){im[i].src=im[i].getAttribute('data-s');im[i].removeAttribute('data-s')}}}
function moving(){return btn&&!st.paused&&!st.hover&&!st.focus&&st.shown&&!d.hidden&&!host.hidden&&performance.now()>st.hold}
var tick0=0;
function frame(t){st.raf=0;if(!view||st.paused||!st.shown||d.hidden||host.hidden||!btn)return;
 var dt=Math.min(80,t-(st.last||t));st.last=t;
 if(moving()){if(Math.abs(view.scrollTop-st.pos)>2)st.pos=view.scrollTop;st.pos+=SPEED*dt/1000;var H=setEl.getBoundingClientRect().height;if(H&&st.pos>=H)st.pos-=H;view.scrollTop=st.pos;if(t-tick0>400){tick0=t;covers()}}
 st.raf=requestAnimationFrame(frame)}
function wake(){if(!st.raf&&view&&btn){st.last=0;st.raf=requestAnimationFrame(frame)}}
d.addEventListener('visibilitychange',wake);

/* ---------- measuring the page ---------- */
var SKIP=/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|LINK|META|BR|OPTION)$/,MEDIA=/^(IMG|SVG|CANVAS|IFRAME|VIDEO|TABLE|BUTTON|INPUT|SELECT|TEXTAREA|OBJECT|EMBED)$/i;
function scan(){
 var vw=de.clientWidth,vh=innerHeight,sy=scrollY,rects=[],pins=[],S0=vh*1.5;
 (function walk(p){for(var e=p.firstElementChild;e;e=e.nextElementSibling){
  if(e===host||SKIP.test(e.tagName))continue;
  var cs=getComputedStyle(e);if(cs.display==='none')continue;
  if(e.tagName==='ELEVENLABS-CONVAI'){pins.push({l:vw-(vw>760?390:110),r:vw,t:vh-(vw>760?150:110),b:vh});continue}
  if(cs.position==='fixed'||cs.position==='sticky'){
   if(e.classList.contains('gsbr'))continue; /* the older two-book rails: hidden on the side this one takes */
   var q=e.getBoundingClientRect();if(!q.width||!q.height||(q.width>vw*.9&&q.height>vh*.8)||(cs.position==='fixed'&&(cs.visibility==='hidden'||+cs.opacity===0)))continue;
   if(cs.position==='sticky'){var top=parseFloat(cs.top);if(isNaN(top)){walk(e);continue}
    if(q.width>vw*.6)pins.push({l:q.left,r:q.right,t:0,b:Math.max(top,parseFloat(getComputedStyle(de).paddingTop)||0)+q.height});else pins.push({l:q.left,r:q.right,t:0,b:vh});continue}
   pins.push({l:q.left,r:q.right,t:q.top<60&&q.width>vw*.5?0:q.top,b:q.bottom>vh-70&&q.width>vw*.4?vh:q.bottom});continue}
  if(cs.visibility!=='hidden'){
   var r=null,media=MEDIA.test(e.tagName);
   if(media||(parseFloat(cs.borderLeftWidth)>0&&cs.borderLeftStyle!=='none')||(cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='rgb(0, 0, 0)')||(more&&/url\(/.test(cs.backgroundImage))){r=e.getBoundingClientRect();
    if(r.width>2&&r.height>2&&(media||r.width<vw*.92||(more&&/url\(/.test(cs.backgroundImage)&&r.height<S0)))rects.push([r.left,r.right,r.top+sy,r.bottom+sy])}
   if(!media){for(var c=e.firstChild,a=null,z=null;c;c=c.nextSibling)if(c.nodeType===3&&/\S/.test(c.nodeValue)){a=a||c;z=c}
    if(a){var g=d.createRange();g.setStartBefore(a);g.setEndAfter(z);r=g.getBoundingClientRect();if(r.width>2&&r.height>2)rects.push([r.left,r.right,r.top+sy,r.bottom+sy])}}
  }
  if(!/^svg$/i.test(e.tagName))walk(e)}})(d.body);
 return{rects:rects,pins:pins,vw:vw,vh:vh}
}
function paragraphs(){
 return [].filter.call(d.querySelectorAll('p'),function(p){
  if(p.textContent.trim().length<80||p.closest('nav,footer,header,aside,form,figure,details,dialog,table,li,[class*="quiz"],[class*="game"],[class*="footer"],[role="dialog"],#gsu-rate,#gsu-bl'))return false;
  var r=p.getBoundingClientRect();if(r.width<200||r.height<10)return false;
  for(var n=p;n&&n!==d.body;n=n.parentElement){var c=getComputedStyle(n);if(c.position==='fixed'||c.visibility==='hidden')return false}
  return true})
}
/* the free height for a box between x1 and x2 */
function gap(pins,x1,x2,vh){var iv=[[-1,8],[vh-8,vh+1]];pins.forEach(function(p){if(p.r>x1-8&&p.l<x2+8)iv.push([p.t-8,p.b+8])});iv.sort(function(a,b){return a[0]-b[0]});
 var end=0,best=[0,0];iv.forEach(function(v){if(v[0]>end&&v[0]-end>best[1]-best[0])best=[end,v[0]];end=Math.max(end,v[1])});return best}
function side(ps){
 var S=scan(),ls=[],rs=[];if(S.vw<1100||S.vh<560)return null;
 ps.forEach(function(p){var r=p.getBoundingClientRect();ls.push(r.left);rs.push(r.right)});ls.sort(num);rs.sort(num);
 var L=ls[ls.length>>1],Rr=rs[rs.length>>1],y0=ps[0].getBoundingClientRect().top+scrollY,y1=ps[ps.length-1].getBoundingClientRect().bottom+scrollY,best=null;
 [228,204,180].forEach(function(w){[['left',L-w-22],['left',14],['right',Rr+22],['right',S.vw-w-14]].forEach(function(c){
  var x=c[1];if(x<10||x+w>S.vw-10||(c[0]==='left'?x+w>L-14:x<Rr+14))return;
  var g=gap(S.pins,x,x+w,S.vh),h=Math.min(640,g[1]-g[0]);if(h<360)return;
  var top=g[0],iv=S.rects.filter(function(r){return r[1]>x-10&&r[0]<x+w+10}),ok=0,n=0;
  for(var y=Math.max(0,y0-S.vh*.4);y<Math.max(y0+1,y1-S.vh*.5);y+=Math.max(120,(y1-y0)/60)){n++;if(clear(iv,y+top,y+top+h))ok++}
  var f=n?ok/n:0,score=f*(h/640)+(w/228)*.1;if(f>=(more?.75:.6)&&(!best||score>best.score+.001))best={x:x,w:w,top:top,h:h,iv:iv,side:c[0],f:f,score:score}})});
 return best}
function num(a,b){return a-b}
function clear(iv,a,b){for(var i=0;i<iv.length;i++)if(iv[i][3]>a-12&&iv[i][2]<b+12)return false;return true}

/* ---------- beside the text ---------- */
var cur=null;
function mountSide(c){
 cur=c;make('side',c.w);d.body.appendChild(host);
 var s=d.createElement('style');s.id='gsu-book-rail-css';s.textContent='.gsbr.'+c.side+'{display:none!important}@media print{#gsu-book-rail{display:none!important}}';d.head.appendChild(s);
 place();api.side=c.side;api.free=c.f}
function place(){var c=cur;host.style.cssText='position:fixed;z-index:39;left:'+Math.round(c.x)+'px;top:'+Math.round(c.top)+'px;width:'+c.w+'px;height:'+Math.round(c.h)+'px';judge()}
function judge(){if(!cur)return;var ok=clear(cur.iv,scrollY+cur.top,scrollY+cur.top+cur.h);if(host.hidden===ok){host.hidden=!ok;if(ok){st.shown=true;wake();setTimeout(covers,50)}}}
function refit(){if(!cur||st.hover||st.focus)return;var ps=more?columns():paragraphs();if(!ps.length)return;var c=side(ps);if(!c){cur.iv=[[0,1e5,0,1e9]];judge();return}
 var same=c.side===cur.side;if(!same){c.x=c.x;d.getElementById('gsu-book-rail-css').textContent='.gsbr.'+c.side+'{display:none!important}@media print{#gsu-book-rail{display:none!important}}';api.side=c.side}
 cur=c;place()}

/* ---------- in the flow of the page ---------- */
var HEAD=/^H[1-6]$/,ENDS=/[.!?\u2026]["'\u201d\u2019)\]]*[\d\s,]*$/;
function headish(e){return !!e&&(HEAD.test(e.tagName)||/(^|[\s_-])(h[1-6]|heading|title|kicker|eyebrow|label)([\s_-]|$)/i.test(typeof e.className==='string'?e.className:''))}
function spot(ps){
 var words=0,total=0,fold=scrollY+innerHeight,i,first=null;ps.forEach(function(p){total+=p.textContent.split(/\s+/).length});
 var from=Math.min(170,total*.2),limit=Math.max(Math.min(total/3,650),420);
 for(i=0;i<ps.length;i++){words+=ps[i].textContent.split(/\s+/).length;
  if(words<from)continue;
  var n=ps[i],nx,hop=0,box=0;
  for(var q=n.parentElement;q&&q!==d.body;q=q.parentElement)if(q.scrollHeight>q.clientHeight+30&&/auto|scroll|hidden|clip/.test(getComputedStyle(q).overflowY)){n=q;box=1} /* a chapter in its own scroll box: go below the box */
  /* climb to a place where a whole block ends */
  while(n&&n!==d.body&&hop++<7){nx=n.nextElementSibling;while(nx&&/^(SCRIPT|STYLE|BR)$/.test(nx.tagName))nx=nx.nextElementSibling;
   var par=n.parentElement,pc=getComputedStyle(par),flow=/^(block|flow-root|list-item)$/.test(pc.display)&&pc.columnCount==='auto'&&getComputedStyle(n).float==='none'&&!/^(UL|OL|LI|BLOCKQUOTE|TABLE|A|BUTTON)$/.test(par.tagName);
   if(nx&&flow&&par.clientWidth>=280)break;
   n=par}
  if(!n||n===d.body||!nx)continue;
  var txt=n.textContent.replace(/[\u200b-\u200f\ufeff]/g,'').trim(),r=n.getBoundingClientRect(),r2=nx.getBoundingClientRect(),y=r.bottom+scrollY;
  if(headish(n)||(!box&&!ENDS.test(txt.slice(-12)))||y<fold+20||/^(UL|OL|TABLE|FIGURE|BLOCKQUOTE|FOOTER)$/.test(nx.tagName)||r2.height<4||getComputedStyle(nx).position==='absolute')continue;
  if(txt.split(/\s+/).length>total*.7&&n.tagName!=='P'&&!box)continue;          /* climbed out of the whole chapter */
  var c={after:n,words:words,brk:headish(nx)||(nx.tagName!=='P'&&!!nx.querySelector&&headish(nx.firstElementChild))};
  if(!first)first=c;
  if(c.brk&&words<=limit)return c;                                       /* best: just before the next section */
  if(words>limit)break}
 return first}
function mountInline(c){
 var p=c.after.parentElement,w=p.clientWidth,cs=getComputedStyle(p);w-=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
 var ref=c.after.tagName==='P'?c.after.getBoundingClientRect():null,max=ref&&ref.width>280?ref.width:Math.min(w,1000);
 max=Math.min(max,de.clientWidth-Math.max(8,p.getBoundingClientRect().left)-8);   /* some old readers are wider than a phone: stay inside the screen */
 make('inline',Math.min(max,1000));
 host.style.cssText='display:block;clear:both;position:relative;width:100%;max-width:'+Math.round(Math.min(max,1000))+'px;height:'+(innerWidth<700?384:404)+'px;margin:28px '+(ref&&Math.abs(ref.left-(p.getBoundingClientRect().left+parseFloat(cs.paddingLeft)))<3?'0':'auto')+';padding:0;border:0;background:none;text-indent:0;float:none;contain:layout';
 c.after.parentNode.insertBefore(host,c.after.nextSibling);api.at=c.words;wake()}

/* ---------- 1.1.0: low in the page (MORE pages) ---------- */
var OUT='nav,header,footer,aside,form,figure,details,dialog,table,ul,ol,li,a,button,label,fieldset,blockquote,[role="dialog"],[class*="footer"],#gsu-rate,.gsu-bk,#gsu-lab-band,#gsu-answer-er';
/* the text column of a page with few long paragraphs, for measuring the margins */
function columns(){return [].filter.call(d.querySelectorAll('h1,h2,h3,p,table,ol,ul'),function(e){
 if(e.closest('nav,footer,aside,dialog,[class*="footer"],[role="dialog"],#gsu-rate,.gsu-bk,#gsu-return-bar'))return false;var r=e.getBoundingClientRect();if(r.width<240||r.height<10)return false;
 for(var n=e;n&&n!==d.body;n=n.parentElement){var c=getComputedStyle(n);if(c.position==='fixed'||c.visibility==='hidden')return false}return true})}
/* "From our founder" cards use the margins on wide screens: then this box never does */
function founders(){return !!d.querySelector('.gsbr')&&innerWidth>=1280&&innerHeight>=700}
function top(e){return e.getBoundingClientRect().top+scrollY}
function bot(e){return e.getBoundingClientRect().bottom+scrollY}
function vis(e){var r=e.getBoundingClientRect();return r.height>4&&r.width>4}
function next(n){for(n=n.nextElementSibling;n&&(/^(SCRIPT|STYLE|BR|LINK|TEMPLATE|NOSCRIPT)$/.test(n.tagName)||!vis(n)||/^(fixed|absolute)$/.test(getComputedStyle(n).position));)n=n.nextElementSibling;return n}
/* where the page's own content ends: the footer, the star rating box or the sideways book row, whichever comes first */
function endOf(){var y=de.scrollHeight;[].forEach.call(d.querySelectorAll('footer,#gsu-site-footer,#gsu-rate,.gsu-bk,#gsu-lab-band'),function(e){if(vis(e)&&e.getBoundingClientRect().width>de.clientWidth*.3&&top(e)>de.scrollHeight*.3)y=Math.min(y,top(e))});return y}
function lowSpots(){
 var vw=de.clientWidth,vh=innerHeight,fold=scrollY+vh,h1=d.querySelector('h1'),y0=h1&&vis(h1)?Math.min(top(h1),vh):0,end=endOf(),len=Math.min(end-y0,20000),
  min=Math.max(fold+24,y0+vh*.9,vh*1.15),tools=[],rows=[],out=[],late=AT_END.indexOf(' '+key+' ')>-1,all,i;
 [].forEach.call(d.querySelectorAll('input:not([type=hidden]),select,textarea,canvas,iframe,video,[id*="game"],[class*="game"],[class*="quiz"],[id*="quiz"]'),function(e){
  if(!vis(e)||e.closest('nav,footer,[role="dialog"],#gsu-rate'))return;for(var n=e;n&&n!==d.body;n=n.parentElement)if(getComputedStyle(n).position==='fixed')return;var b=bot(e);if(b<end+4&&e.getBoundingClientRect().height<len*.9)tools.push([top(e),b])});
 [].forEach.call(d.querySelectorAll('.gsu-bk,.gsu-tc,[id="gsu-tc-rail"]'),function(e){if(vis(e))rows.push([top(e),bot(e)])});
 var last=tools.reduce(function(m,t){return Math.max(m,t[1])},0);
 all=d.body.querySelectorAll('section,div,article,main,p,ul,ol,table,details,figure');
 for(i=0;i<all.length;i++){var n=all[i],r=n.getBoundingClientRect(),y=r.bottom+scrollY;
  if(y<min||y>end+2||r.height<20||r.width<240)continue;
  var par=n.parentElement;if(par.closest(OUT)||par.closest('#root,#app,#__next,[data-reactroot]'))continue; /* never inside an app that redraws itself */
  var pc=getComputedStyle(par),nc=getComputedStyle(n);
  if(!/^(block|flow-root)$/.test(pc.display)||pc.columnCount!=='auto'||pc.position==='fixed'||pc.position==='absolute'||nc.float!=='none'||/^(fixed|absolute|sticky)$/.test(nc.position)||nc.display.indexOf('inline')===0||par.clientWidth<280)continue;
  if(/hidden|clip|auto|scroll/.test(pc.overflowY)&&par!==d.body&&(pc.maxHeight!=='none'||par.scrollHeight>par.clientHeight+4))continue;
  if(n.closest('nav,footer,[class*="footer"],#gsu-rate')||(n.querySelector('footer,#gsu-rate')&&y>end-4))continue;
  var nx=next(n),f=(y-y0)/len;if(f<.5)continue;
  if(!nx){if(par!==d.body||y<end-120)continue}else if(nx.getBoundingClientRect().top+scrollY<y-6||headish(n)||(r.height<60&&n.textContent.trim().length<60&&!/[.!?]\W*$/.test(n.textContent.trim())))continue;
  if(rows.some(function(t){return y>t[0]-900&&y<t[1]+900}))continue;
  /* never between two cards, questions or steps of the same row */
  if(nx&&n.tagName===nx.tagName&&!/^(SECTION|ARTICLE)$/.test(n.tagName)&&!/w-embed/.test(n.className)&&String(n.className)===String(nx.className)&&(n.className||n.tagName==='DETAILS'))continue;
  var full=((vw>=900||/w-embed/.test(n.className+' '+(nx?nx.className:'')))&&r.width>=vw*.9&&(!nx||nx.getBoundingClientRect().width>=vw*.9))||(!!nx&&n.tagName==='SECTION'&&nx.tagName==='SECTION')||(!!nx&&par===d.body&&/^(SECTION|DIV|MAIN|ARTICLE)$/.test(n.tagName)&&/^(SECTION|DIV|MAIN|ARTICLE)$/.test(nx.tagName)),h=!!nx&&(headish(nx)||(!!nx.firstElementChild&&(headish(nx.firstElementChild)||(nx.tagName==='ARTICLE'&&nx.firstElementChild.tagName==='HEADER')))),e=y>end-60||(!!nx&&/^(FOOTER)$/.test(nx.tagName));
  if(late&&!e&&(par!==d.body||y<last))continue;
  if(!full&&!h&&!e)continue;if(/^P$/.test(n.tagName)&&!h&&!e)continue;
  if(!full&&!e&&y<last)continue;
  if(full&&y<last&&len<vh*4.5)continue;                        /* short tool page: after all of the tool */
  /* best: just past six tenths of the page, between whole sections */
  out.push({after:n,y:y,full:full,cost:Math.abs(f-.66)*(f<.66?1.6:1)+(full?0:h?.22:.26)+(e?.05:0)+
   ((nx&&shelf(nx))||shelf(n)?.3:0)})}   /* not right beside a book card or book shelf of the page's own */
 return out.sort(function(a,b){return a.cost-b.cost})}
function shelf(e){var q=e.querySelector&&e.querySelector('h2,h3'),t=((e.textContent||'').trim().slice(0,60)+' '+(q?q.textContent.slice(0,80):''));return /\b(books?|bookshelf|shelf|trilogy|library)\b/i.test(t)}
function bgOf(n){for(var k=0;n&&k<4;k++){var c=getComputedStyle(n);if(c.backgroundColor!=='rgba(0, 0, 0, 0)')return c.backgroundColor;if(/gradient/.test(c.backgroundImage))return '';n=[].filter.call(n.children,function(x){return vis(x)&&x.getBoundingClientRect().width>=de.clientWidth*.9})[0]}return ''}
function mountLow(){
 var S=lowSpots(),i,vh=innerHeight,small=innerWidth<700;
 for(i=0;i<S.length&&i<12;i++){var n=S[i].after,p=n.parentElement,cs=getComputedStyle(p),w=Math.min(680,p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-(S[i].full?32:0)),edge=!S[i].full&&w>=de.clientWidth-12;if(edge)w-=24;
  if(w<264)continue;
  var nx=next(n),sw=de.scrollWidth,ph=de.scrollHeight,H=small?336:372;
  make('inline',w);
  host.style.cssText='display:block;clear:both;position:relative;box-sizing:content-box;height:'+H+'px;margin:0;padding:'+(S[i].full?'28px 16px':edge?'8px 12px 28px':'8px 0 28px')+';border:0;background:'+((S[i].full&&bgOf(n))||'none')+';text-indent:0;float:none;overflow:hidden';
  if(!S[i].full)host.style.marginTop='20px';
  p.insertBefore(host,n.nextSibling);
  var r=host.getBoundingClientRect(),ok=r.top>=vh+8&&r.width>=264&&r.left>=-1&&r.right<=de.clientWidth+1&&r.top>=n.getBoundingClientRect().bottom-2&&(!nx||nx.getBoundingClientRect().top>=r.bottom-2)&&de.scrollWidth<=sw&&de.scrollHeight>=ph+H-4&&de.scrollHeight<=ph+H+140;
  if(ok){api.at=Math.round(r.top+scrollY);api.where=S[i].full?'between sections':'in the column';wake();return true}
  host.parentNode.removeChild(host);host=view=btn=null}
 return false}
/* wait until the page has stopped growing: many GSU pages add bands of their own after they load */
var seenH=0,seenT=0;
function settled(){var h=de.scrollHeight,t=performance.now(),ok=Math.abs(h-seenH)<30&&t-seenT>850;if(Math.abs(h-seenH)>=30){seenH=h;seenT=t}return ok}
function startMore(){
 if(!settled())return false;
 var ps=columns(),c=ps.length>4&&!founders()?side(ps):null;
 if(c){mountSide(c);alive=1;wake();return true}
 if(mountLow()){alive=1;return true}
 no('no safe low place');return false}

/* ---------- start ---------- */
function start(){
 if(alive||host)return true;
 if(!allowed())return true;
 if(more)return startMore();
 var ps=paragraphs(),w=0;ps.forEach(function(p){w+=p.textContent.split(/\s+/).length});
 if(ps.length<3||w<120){no('no reading text yet');return false}
 var c=side(ps);
 if(c){mountSide(c);alive=1;wake();return true}
 c=spot(ps);if(!c){no('no safe place');return false}
 mountInline(c);alive=1;return true}
function unmount(){if(host&&host.parentNode)host.parentNode.removeChild(host);var s=d.getElementById('gsu-book-rail-css');if(s)s.remove();host=view=btn=cur=null;alive=0;st.near=false;st.hover=st.focus=false}
var tries=[0,900,2500,5000,9000],tries2=[600,1000,1000,1000,1500,1500,2000,2500,3000,4000,5000];
function go(){var t=(more?tries2:tries).shift();if(t===undefined)return;setTimeout(function(){if(!start())go();else if(host)[1500,4000,9000].forEach(function(x){setTimeout(function(){if(cur)refit()},x)})},t)}
var sb=0,lastW=innerWidth,rz;
addEventListener('scroll',function(){if(!cur||sb)return;sb=setTimeout(function(){sb=0;judge()},80)},{passive:true});
addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(!host)return;var dw=Math.abs(innerWidth-lastW);
  if(dw<8){if(cur)refit();return}lastW=innerWidth;
  /* only a change of kind (margin came or went) moves the box; a phone turning keeps it where it is */
  if(more&&!cur)return;                     /* the low window stays where it is */
  var ps=more?columns():paragraphs(),c=ps.length?side(ps):null;if(!!c!==!!cur){unmount();start()}else if(cur)refit()},250)},{passive:true});
if(window.ResizeObserver){var h0=0,ro;new ResizeObserver(function(){var h=d.body?d.body.scrollHeight:0;if(!cur||Math.abs(h-h0)<40)return;h0=h;clearTimeout(ro);ro=setTimeout(refit,400)}).observe(de)}
if(mqR.addEventListener)mqR.addEventListener('change',function(){if(host&&cur){unmount();start()}});
/* 1.0.12: paperbacks come live from data/gsu-paperback-links.json; if it cannot be read in 2.5 seconds the PAPER list above is used */
function begin(){var k=0,f=function(){if(!k){k=1;go()}};setTimeout(f,2500);
 fetch('https://read.globalsovereignuniversity.org/data/gsu-paperback-links.json').then(function(x){return x.json()}).then(function(j){if(k)return;var o={},t=j.titles||{},i,x;
  for(i in t){x=t[i];if(/^https:\/\/shop\.ingramspark\.com\/b\/084\?params=[A-Za-z0-9]+$/.test(x.url)&&/^\d+\.\d\d$/.test(x.price_usd))o[x.slug]=[x.price_usd,x.url.split('params=')[1]]}
  ORDER.forEach(function(s){T[s].p=o[s]});f()}).catch(f)}
if(d.readyState==='complete')begin();else addEventListener('load',function(){setTimeout(begin,60)});
})();
;
/* GSU Lab links 1.2.1 (Dec 23 2026: offline library page fixes) = 1.2.0 (Dec 22 2026, 11:41 pm). The Chancellor on the King Rabbit banners: "these added banners are too big and this is not going to work. Please remove them."
   All banners and bands are gone from every page. What stays: /learn-to-read door 3 and its 32-ways list; the gold ebook button on book pages. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/',p=location.pathname.replace(/\/+$/,'').toLowerCase();
/* book pages: the ebook button in GSU gold instead of the default blue (titles added after store-buttons 1.20.2) */
if(/^\/books\/[^\/]+$/.test(p)){var gb=document.createElement('style');gb.textContent='.bt-cta-row a.w-button[href*="gumroad.com"]{display:inline-block;background:#C9A84C!important;color:#000!important;font:700 17px Arial,sans-serif;border-radius:8px;padding:13px 22px;text-decoration:none}';document.head.appendChild(gb)}
if(p==='/learn-to-read')ltr();
/* /learn-to-read: its page code is one long embed, so the two changes are made here */
function ltr(){function f(){var T=R+'read-it-tonight.html',d=document.querySelector('.icr-door[data-door="better"] .icr-links');
 if(d&&!d.querySelector('a[href="'+T+'"]')){var a=document.createElement('a');a.className='icr-btn';a.href=T;a.textContent='Start tonight: 15 minutes';d.insertBefore(a,d.firstChild)}
 var w=window.GSUWaysToRead,b=document.getElementById('wr-band');if(b&&b.getAttribute('data-built')&&!b.querySelector('a[href="'+T+'"]')){b.removeAttribute('data-built');var s=document.createElement('script');s.src=R+'js/gsu-ways-to-read-1.1.3.js';document.head.appendChild(s)}}
 document.readyState==='complete'?setTimeout(f,300):addEventListener('load',function(){setTimeout(f,300)})}

/* 1.2.1 (Dec 23 2026): "No free books, period." The offline library is now a lean 35 MB file with Chapter 1 of each book. These two pages are long embeds, so the numbers and the link are corrected here. */
if(p==='/university-on-a-stick'||p==='/download')fixPack();
function fixPack(){var Z=R+'gsu-university-on-a-stick.zip',N=[[/Chapter 1 of 69 GSU books, five complete homeschool books,/g,'Chapter 1 of more than 90 GSU books,'],[/^69$/,'90+'],[/46(\s)MB/g,'35$1MB'],[/84(\s)MB/g,'55$1MB'],
 [/Printable PDFs \(17 homeschool lesson plans and more\)/,'Printable lesson plans (PDF)'],[/His video and the book/,'Chapter 1 of the book'],[/^ are included\./,' is included.'],
 [/559 files/g,'790 files'],[/^559$/,'790'],[/^497$/,'632'],[/497 web pages/g,'632 web pages'],[/497 ready/ig,'632 ready'],[/^20$/,'78'],[/20 printable PDFs/ig,'78 printable lesson plans'],[/^Printable PDFs$/i,'Printable lesson plans'],
 [/5 September 2026/,'23 December 2026'],[/Maths textbook readers for grades four through seven, the reading programme/,'Chapter 1 of more than 90 books, the reading program'],
 [/Ten complete homeschool lessons, the Talking Toolbox wall cards, the HVAC apprentice.s field guide, and more\./,'Lesson plans for homeschool families, teachers and trades crews.'],
 [/11 packaged kits/,'5 packaged kits'],[/First Reader, Money & Numbers, the Trades Survival Pack, and the full certification exam wall\./,'First Reader, Money & Numbers, and the Trades Survival Pack.'],
 [/\s*(\u2014|-)\s*plus GENO.s introduction video/,'']];
 function f(){document.querySelectorAll('a[href*="gsu-assets/archive/refs/heads/main.zip"]').forEach(function(a){a.href=Z});
  document.querySelectorAll('.uosx tr').forEach(function(r){var t=r.textContent;if(/Complete homeschool books/.test(t))r.remove();else if(/Downloadable kits/.test(t))r.cells[1].textContent='5'});
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var q=n.parentNode&&n.parentNode.nodeName;if(q==='SCRIPT'||q==='STYLE')continue;var v=n.nodeValue,o=v;
   var u=v.trim();N.forEach(function(k){if(k[0].source.charAt(0)==='^'&&k[0].source.slice(-1)==='$'){if(k[0].test(u))v=v.replace(u,k[1])}else v=v.replace(k[0],k[1])});if(v!==o)n.nodeValue=v}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}

/* 1.2.2 (Dec 23 2026): (1) The World Climb reader now holds Chapter 1 only, so the free class says so. (2) My Week counts learning on this site too. */
var wc=p.match(/^\/world-climb-(class|\d+)$/);if(wc){var fw=function(){document.querySelectorAll('a[href*="world-climb.html"]').forEach(function(a){a.href=R+'world-climb.html#ch-1';if(/^Read chapter/i.test(a.textContent.trim()))a.textContent='Read Chapter 1, free';else if(/Read the book free/i.test(a.textContent))a.textContent='Read Chapter 1 free';else if(/Open The World Climb reader/.test(a.textContent))a.textContent='Open Chapter 1 \u2192'});
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var v=n.nodeValue;if(/Read the whole book, free/.test(v))n.nodeValue=v.replace('Read the whole book, free','Read Chapter 1, free');else if(/All fourteen chapters and the Barter Dictionary are in the reading room/.test(v))n.nodeValue=v.replace('All fourteen chapters and the Barter Dictionary are in the reading room','The Introduction and Chapter 1 are in the reading room')}};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fw):fw()}
if(!window.GSU_WEEK&&!document.querySelector('script[src*="gsu-week-"]')){var gw=document.createElement('script');gw.src=R+'js/gsu-week-1.0.0.js';gw.defer=true;document.head.appendChild(gw)}
})();

;/* GSU Tour Menu 1.1.2 (Dec 23 2026): adds My Week, The Long Rope and GENO's Word Run before The Community Tool Library (the same place gsu-tour-look 1.0.0 gives them, so the numbers never fight); The Class Bank stays last. = 1.1.1 (Dec 22 2026, 11:50 pm). (1) Puts Read It Tonight, The Night Class, The Change Order Lab, A Change Order for Yourself and Read Back in the
   "Take the Campus Tour" menu after The Answer ER and before The Loss Log. (2) STOPS THE SHAKING the Chancellor reported ("the lines still jump, shake up
   and down throughout the two columns"): five scripts moved the same stops, each undoing the other on every mouse move. This one now owns the order: it uses
   the gsu-tour-look order (same TAIL), then locks the four columns, so a stop already in the menu cannot be moved by any script. A stop that is new to the
   menu is still let in, and the order is set once more. To add a stop after The Loss Log, put it in TAIL here and in gsu-tour-look. */
(function(){'use strict';
var R='https://read.globalsovereignuniversity.org/',A=[['read-it-tonight','Read It Tonight, Use It Tomorrow',R+'read-it-tonight.html','king-read','15 minutes. The page talks to you.'],['night-class','The Night Class',R+'the-night-class.html','king-night','Make AI teach you instead.'],['change-order-lab','The Change Order Lab',R+'change-order-lab.html','king-change','Write it. Price it. Sign it first.'],['change-order-self','A Change Order for Yourself','/change-order-for-yourself','',''],['read-back','Read Back','/read-back','',''],['my-week','My Week',R+'my-week.html','',''],['the-long-rope','The Long Rope',R+'the-long-rope.html','',''],['geno-word-run','GENO\u2019s Word Run',R+'geno-word-run.html','','']];
var TAIL=['/residential-framing-class#lumber-yard','/residential-framing-class#wall-bench','/residential-electrical-class#meter-bench','/hvac-class#hvac-practice-test','/plumbing-class#fix-it-bench','/the-porch-light','/share-the-load','/solid-ground','/the-hang-up','/the-house-call','/the-second-report-card','/the-collision','/the-strategy-table','/career-guidance','/world-climb-class','/open-my-book',R+'front-porch.html','/the-boneyard','/karaoke-reading','/karaoke-math',R+'nothing-is-lost.html',R+'rewards.html',R+'office-hours.html','/3d-tabletop','/teachable-agents','/farnsworth-reading','/before-you-sign#helper',R+'talk-without-towers.html',R+'offline.html','/the-first-48-hours','/the-fender-bender','/the-knock-at-the-door','/the-dispute-bench','/the-glitch','/the-official-envelope','/the-medicine-cabinet',R+'my-week.html',R+'the-long-rope.html',R+'geno-word-run.html',R+'tool-library.html'];
var NA=Node.prototype.appendChild,NI=Node.prototype.insertBefore,due=0;
function order(li){var cols=li.querySelectorAll('.mega-col');if(cols.length!==4)return false;var as=[].slice.call(li.querySelectorAll('.mega-col > a')),i,base=-1;
 for(i=0;i<as.length;i++)if(as[i].getAttribute('href')==='/loss-log'){base=i;break}if(base<0||as.length<40)return false;
 var un=TAIL.length-1.5,rows=as.map(function(a,j){var h=a.getAttribute('href'),k;if(j<=base&&TAIL.indexOf(h)<0)k=-1;else if(a.hasAttribute('data-gtm-cb'))k=1e6;else{k=TAIL.indexOf(h);if(k<0)k=un}return[k,j,a]});
 rows.sort(function(x,y){return x[0]-y[0]||x[1]-y[1]});
 var n=0,num=2;rows.forEach(function(r,j){var c=cols[Math.min(3,Math.floor(j/20))],prev=n&&n.parentNode===c?n:null,at=prev?prev.nextElementSibling:c.querySelector(':scope > a');
  if(r[2].parentNode!==c||at!==r[2])NI.call(c,r[2],at||null);n=r[2];
  var b=n.querySelector('i');if(b&&!n.hasAttribute('data-gsu-kar')){var v=String(num++);if(b.textContent!==v)b.textContent=v}});
 return true}
function lock(li){[].forEach.call(li.querySelectorAll('.mega-col'),function(c){if(c.__gsuLock)return;c.__gsuLock=1;
 function gate(fn){return function(n,ref){if(n&&n.parentNode&&li.contains(n))return n;var r=fn===NI?NI.call(c,n,ref&&ref.parentNode===c?ref:null):NA.call(c,n);if(!due)due=setTimeout(function(){due=0;order(li)},0);return r}}
 c.appendChild=gate(NA);c.insertBefore=gate(NI)})}
function run(){var li=document.querySelector('nav.gn .gn-bot li.gtm');if(!li)return;
 var ll=li.querySelector('.mega-col > a[href="/loss-log"]'),er=li.querySelector('.mega-col > a[href$="#front-desk"]'),w32=li.querySelector('.mega-col > a[href="/ways-to-read"]');
 if(w32&&/28 Free Ways/.test(w32.lastChild.nodeValue||''))w32.lastChild.nodeValue=w32.lastChild.nodeValue.replace('28 Free','32 Free');
 if(ll&&(er||n>20))A.forEach(function(x){if(li.querySelector('.mega-col a[href="'+x[2]+'"]'))return;var a=document.createElement('a');a.href=x[2];a.setAttribute('data-gtm-add',x[0]);a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>'+x[1];ll.parentNode.insertBefore(a,ll);a.classList.add('gsu-tml-new')});
 var c=li.querySelector('.gsu-tml-cards');
 if(c&&!c.querySelector('[data-king]')){var f=c.children[1]||null;A.slice(0,3).forEach(function(x){var a=document.createElement('a');a.href=x[2];a.setAttribute('role','menuitem');a.setAttribute('data-king','1');a.innerHTML='<span class="p" data-kp="'+x[3]+'"></span><span class="n">King Rabbit</span><span class="t"><span class="h">'+x[1]+'</span><span class="s">'+x[4]+'</span></span>';c.insertBefore(a,f)});
  var s=document.createElement('style');s.textContent='@media(min-width:1000px){.gn-bot li.gtm .gsu-tml-cards{grid-template-columns:repeat(4,minmax(0,1fr)) !important}}';document.head.appendChild(s);
  var d=0,pics=function(){if(d)return;d=1;[].forEach.call(c.querySelectorAll('[data-kp]'),function(p){p.style.backgroundImage='url('+R+'img/tour/'+p.getAttribute('data-kp')+'.webp)'})};
  ['mouseenter','focusin','click'].forEach(function(e){li.addEventListener(e,pics)});li.addEventListener('touchstart',pics,{passive:true})}
 if(c&&ll&&(er||n>20)&&order(li))lock(li)}
var n=0,t=setInterval(function(){try{run()}catch(e){}if(++n>100)clearInterval(t)},300);
})();
