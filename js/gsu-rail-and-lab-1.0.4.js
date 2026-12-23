/* GSU BOOK RAIL v1.0.1 (Dec 22 2026, Claude, helper session, for the Chancellor's order of the same day:
   "vertical auto-scrolling carousels containing published books that link to our buttons" on the reading pages).

   WHAT: a slow, upward-moving column of GSU books that go with the page. Each card: cover (opens the /books/ page),
     title, "Paperback $" (IngramSpark Share & Sell, only where that link exists) and "Ebook $3.99" (GSU Gumroad). No Amazon.
   WHERE: reading pages only (INCLUDE lists below), on read.globalsovereignuniversity.org and www.globalsovereignuniversity.org.
     Wide screen with an empty margin: a fixed rail beside the text. It is measured, never assumed, and it steps aside
     whenever anything on the page needs that space. No room, tablet or phone: one window in the flow of the page, placed at a
     paragraph or section break after the opening, always below what the reader can see at that moment (nothing jumps).
   NEVER ON: the EXCLUDE list below, pages with the older sideways carousel, pages inside an iframe, <body data-gsu-rail="off">.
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
   ROLLBACK: remove the one loader line. Nothing else depends on this file. */
(function(){
'use strict';
if(window.GSU_BOOK_RAIL)return;
var READY_LIT=true;    /* Learn It Tonight: set true when its Gumroad listing and /books/ page are live */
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
"residential-framing|Residential Framing|wpykij|t",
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
var api=window.GSU_BOOK_RAIL={version:'1.0.0',mode:'none',key:key,why:''};
function no(w){api.why=w}
try{if(window.self!==window.top)return no('iframe')}catch(e){return no('iframe')}

function allowed(){
 var b=d.body,a=b&&b.getAttribute('data-gsu-rail');if(!b||a==='off')return no('off');
 for(var i=0;i<EXCLUDE.length;i++)if(EXCLUDE[i].test(key))return no('excluded '+i);
 if(d.querySelector('.gsu-bk,[data-gsu-books],script[src*="gsu-book-carousel"][data-on]'))return no('carousel');
 if(a==='on')return true;
 var L=isRead?READ_IN:MAIN_IN,S=isRead?READ_LIST:MAIN_LIST;
 if(S.indexOf(' '+key+' ')>-1)return true;
 for(i=0;i<L.length;i++)if(L[i].test(key))return true;
 if(!isRead&&ARTICLES&&/^post\//.test(key))return true;
 return no('not a reading page');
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
 var main=d.querySelector('h1'),title=((main&&main.textContent)||d.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
 function find(s){for(var j=0;j<RULES.length;j++)if(RULES[j][0].test(s))return RULES[j]}
 var r=find(key.replace(/^(post|helix-pillars)\//,''))||find(title);
 if(r){r[2].split(' ').forEach(add);subj=r[1]}else if(out.length)subj=T[out[0]].k.replace('n','');
 /* the rest of each subject, starting at a different book on each page so the whole shelf gets seen */
 var h=0;for(i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
 for(i=0;i<subj.length;i++){var L=[],M=[];ORDER.forEach(function(s){if(s!=='karaoke-everything'&&T[s].k.indexOf(subj[i])>-1)(T[s].k[0]===subj[i]?L:M).push(s)});
  L=L.map(function(s,q){return L[(h+q)%L.length]}).concat(M);                 /* books mainly about it first, then the ones that touch it */
  for(var j=0,cap=i?3:MAX-2;j<L.length&&j<cap;j++)add(L[j])}
 for(i=0;i<ORDER.length&&out.length<MAX;i++)if(T[ORDER[i]].k.indexOf('n')>-1&&(out.length<8||!subj)&&ORDER[i]!=='karaoke-everything')add(ORDER[i]);
 if(out.length<MAX)add('karaoke-everything');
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
 sh.innerHTML='<style>'+CSS+'</style><div class="r '+(mode==='side'?'side':'flow')+(wide?' wide':'')+(touch?' touch':'')+(mode==='inline'&&w<335?' slim':'')+'"><div class="h"><div><b>Books from GSU</b>'+(mode==='side'?'':'<i>Every sale keeps GSU free.</i>')+'</div>'+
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
 var vw=de.clientWidth,vh=innerHeight,sy=scrollY,rects=[],pins=[];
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
   if(media||(parseFloat(cs.borderLeftWidth)>0&&cs.borderLeftStyle!=='none')||(cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='rgb(0, 0, 0)')){r=e.getBoundingClientRect();
    if(r.width>2&&r.height>2&&(media||r.width<vw*.92))rects.push([r.left,r.right,r.top+sy,r.bottom+sy])}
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
  var f=n?ok/n:0,score=f*(h/640)+(w/228)*.1;if(f>=.6&&(!best||score>best.score+.001))best={x:x,w:w,top:top,h:h,iv:iv,side:c[0],f:f,score:score}})});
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
function refit(){if(!cur||st.hover||st.focus)return;var ps=paragraphs();if(!ps.length)return;var c=side(ps);if(!c){cur.iv=[[0,1e5,0,1e9]];judge();return}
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

/* ---------- start ---------- */
function start(){
 if(alive||host)return true;
 if(!allowed())return true;
 var ps=paragraphs(),w=0;ps.forEach(function(p){w+=p.textContent.split(/\s+/).length});
 if(ps.length<3||w<120){no('no reading text yet');return false}
 var c=side(ps);
 if(c){mountSide(c);alive=1;wake();return true}
 c=spot(ps);if(!c){no('no safe place');return false}
 mountInline(c);alive=1;return true}
function unmount(){if(host&&host.parentNode)host.parentNode.removeChild(host);var s=d.getElementById('gsu-book-rail-css');if(s)s.remove();host=view=btn=cur=null;alive=0;st.near=false;st.hover=st.focus=false}
var tries=[0,900,2500,5000,9000];
function go(){var t=tries.shift();if(t===undefined)return;setTimeout(function(){if(!start())go();else if(host)[1500,4000,9000].forEach(function(x){setTimeout(function(){if(cur)refit()},x)})},t)}
var sb=0,lastW=innerWidth,rz;
addEventListener('scroll',function(){if(!cur||sb)return;sb=setTimeout(function(){sb=0;judge()},80)},{passive:true});
addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(!host)return;var dw=Math.abs(innerWidth-lastW);
  if(dw<8){if(cur)refit();return}lastW=innerWidth;
  /* only a change of kind (margin came or went) moves the box; a phone turning keeps it where it is */
  var ps=paragraphs(),c=ps.length?side(ps):null;if(!!c!==!!cur){unmount();start()}else if(cur)refit()},250)},{passive:true});
if(window.ResizeObserver){var h0=0,ro;new ResizeObserver(function(){var h=d.body?d.body.scrollHeight:0;if(!cur||Math.abs(h-h0)<40)return;h0=h;clearTimeout(ro);ro=setTimeout(refit,400)}).observe(de)}
if(mqR.addEventListener)mqR.addEventListener('change',function(){if(host&&cur){unmount();start()}});
if(d.readyState==='complete')go();else addEventListener('load',function(){setTimeout(go,60)});
})();
/* GSU Lab links 1.1.1 (Dec 22 2026, night). The Chancellor: "I want to see banners similar in attention getting as the Answer ER. The night class is
   Homeschooling and adult education. Read it is literacy and homeschooling. The change order is pure trades."
   Still picture banners (img/king-*-wide.webp, phones under 700 px: king-*-phone.webp), whole banner is the link, one per page near the top;
   homeschool pages get two (The Night Class and Read It Tonight). Also: /learn-to-read door 3 and its 32-ways list (from 1.0.1); gold ebook button on book pages.
   Skips exams, tests, certificates, donation and contact pages. To undo: 1.0.1. */
(function(){
'use strict';
var R='https://read.globalsovereignuniversity.org/';
var p=location.pathname.replace(/\/+$/,'').toLowerCase();
var NO=/(exam|test$|quiz|certif|verify|quid-pro-quo|donat|^\/give|contact|^\/about|thank-you|application|^\/first-)/;
var TRADE=/^\/(tradification|trade-floor|ways-to-learn-a-trade|the-call-in|residential-(electrical|framing)|plumbing|hvac|basic-appliance-repair|appliance-repair|stonemasons|solar-pv|building-maintenance|trades-geometry|trades-dictionary|carpent|welding|welder|roof|drywall|concrete|painter|painting|ironworker|millwright|elevator|boilermaker|heavy-equipment|glazier|lineman|shop-math|tool-bench|fault-bench|night-call|crew-commander|how-to-|the-hiring-hall|field-room|dictionary-of-equivalence|cross-industry-translator|before-you-sign|the-house-call)/;
var BOTH=/^\/(homeschool|homeschool-guide|record-kit|the-second-report-card|skills-map|six-rooms|begin|second-chance)$/;
var READ=/^\/(ways-to-read|two-ways-to-read|adult-literacy-lab|phon|the-reading-climb|farnsworth-reading|karaoke-reading|reading-|read-with-me|read-my-paper|my-reading|readification|linguification|spellification|spelling-patterns|syllable-types|morphology-mouth|digraph|vowel-valley|minimal-pairs-lab|the-mouth-that|the-sound-before|word-family|word-hunter|bridge-to-big-words|comprehension-(bridge|quest)|context-clues|main-idea-master|vocabulary-|speed-reader|fractured-words|you-are-what-you-read|open-my-book|learn-to-read|way-|helix-pillars\/)/;
var NIGHT=/^\/(ways-to-learn-math|digitification|computer-literacy|teachable-agents|future-of-education|ai-|critical-thinking$|what-if$|front-porch|free-tutor|new-ways-to-learn|learning-center|career-guidance|essential-skills|how-your-brain-learns|study-strategy|finish-what-you-started|self-reliance|robot-proof|entrepreneurship|business$|forge-your-future|mini-workshops|thinkification|writification|writing-that|from-blank-page|find-your-voice|mathification|math-at-home|grade-\d-math-class|the-hybrid-turn|life-command-center|learner-intake|goal-getter)/;
/* book pages: the ebook button in GSU gold instead of the default blue (titles added after store-buttons 1.20.2) */
if(/^\/books\/[^\/]+$/.test(p)){var gb=document.createElement('style');gb.textContent='.bt-cta-row a.w-button[href*="gumroad.com"]{display:inline-block;background:#C9A84C!important;color:#000!important;font:700 17px Arial,sans-serif;border-radius:8px;padding:13px 22px;text-decoration:none}';document.head.appendChild(gb)}
if(p==='/learn-to-read')ltr();
var K=NO.test(p)?[]:BOTH.test(p)?['night','read']:TRADE.test(p)?['change']:READ.test(p)?['read']:NIGHT.test(p)?['night']:[];
if(!K.length)return;
var B={change:['change-order-lab.html','Only a small change? The Change Order Lab: write it, price it, sign it first. Open the Lab'],
night:['the-night-class.html','AI did it for me? The Night Class: make AI teach you instead. Start class'],
read:['read-it-tonight.html','Reading is hard? Read It Tonight: 15 minutes, and the page talks to you. Start Night 1']};
function go(){
 if(document.getElementById('gsu-lab-band'))return;
 var c=document.createElement('style');c.textContent='#gsu-lab-band{background:#000;padding:22px 0;margin:0;width:100%;position:relative;z-index:1}#gsu-lab-band a{display:block;max-width:1600px;margin:0 auto;text-decoration:none;border:0}#gsu-lab-band a+a{margin-top:12px}#gsu-lab-band img{display:block;width:100%;height:auto;margin:0;border:0;border-radius:0;max-width:none}#gsu-lab-band a:hover{filter:brightness(1.18)}#gsu-lab-band a:focus-visible{outline:3px solid #fff;outline-offset:2px}';
 document.head.appendChild(c);
 var s=document.createElement('div');s.id='gsu-lab-band';s.setAttribute('role','region');s.setAttribute('aria-label','Free classes to start tonight');
 s.innerHTML=K.map(function(k){return'<a href="'+R+B[k][0]+'" data-king="'+k+'"><picture><source media="(max-width:699px)" srcset="'+R+'img/king-'+k+'-phone.webp"><img src="'+R+'img/king-'+k+'-wide.webp" width="3200" height="260" alt="'+B[k][1]+'" decoding="async"></picture></a>'}).join('');
 /* near the top: after the first whole section (the page's own headline), never inside running text */
 var H=document.documentElement.scrollHeight,box=document.body,n=null,i,k,big;
 for(i=0;i<4;i++){big=null;for(k=0;k<box.children.length;k++){var q=box.children[k];if(/^(DIV|MAIN|SECTION|ARTICLE)$/.test(q.tagName)&&q.offsetHeight>H*.6)big=q}if(!big)break;box=big}
 var kids=[].slice.call(box.children).filter(function(e){return e.offsetHeight>0}),text=kids.some(function(e){return /^(P|H1|H2|H3|H4|UL|OL)$/.test(e.tagName)});
 if(!text&&getComputedStyle(box).display==='block')for(k=1;k<kids.length;k++){var y=kids[k].getBoundingClientRect().top+scrollY;if(/^(DIV|SECTION|ARTICLE)$/.test(kids[k].tagName)&&getComputedStyle(kids[k]).position!=='fixed'&&y>480&&y<Math.min(H*.6,1600)){n=kids[k];break}}
 if(/^\/ways-to-/.test(p)){var g=document.querySelector('section[id$="-g1"]');if(g)n=g}
 if(n){n.parentNode.insertBefore(s,n);return}
 /* no safe gap: directly under the strips at the top of the page */
 n=document.getElementById('gsu-ticker-nav')||document.getElementById('gsu-answer-er');if(n&&n.offsetHeight){n.parentNode.insertBefore(s,n.nextSibling);return}
 n=document.querySelector('#gsu-site-footer,footer,[class*="site-footer"]');
 while(n&&n.parentNode&&n.parentNode!==document.body)n=n.parentNode;
 if(n&&n.parentNode)n.parentNode.insertBefore(s,n);else document.body.appendChild(s);
}
/* /learn-to-read: its page code is one long embed, so the two changes are made here */
function ltr(){function f(){var T=R+'read-it-tonight.html',d=document.querySelector('.icr-door[data-door="better"] .icr-links');
 if(d&&!d.querySelector('a[href="'+T+'"]')){var a=document.createElement('a');a.className='icr-btn';a.href=T;a.textContent='Start tonight: 15 minutes';d.insertBefore(a,d.firstChild)}
 var w=window.GSUWaysToRead,b=document.getElementById('wr-band');if(b&&b.getAttribute('data-built')&&!b.querySelector('a[href="'+T+'"]')){b.removeAttribute('data-built');var s=document.createElement('script');s.src=R+'js/gsu-ways-to-read-1.1.2.js';document.head.appendChild(s)}}
 document.readyState==='complete'?setTimeout(f,300):addEventListener('load',function(){setTimeout(f,300)})}
function later(){setTimeout(go,900)}
document.readyState==='complete'?later():addEventListener('load',later);
})();

;/* GSU Tour Kings 1.0.1 (Dec 22 2026): puts the three King Rabbits and A Change Order for Yourself in the "Take the Campus Tour" menu, right after The Answer ER
   and before The Loss Log (a place gsu-tour-look leaves alone), numbered 54 to 57 to match /campus-tour; and gives each a picture card. To undo: drop it from the bundle. */
(function(){'use strict';
var R='https://read.globalsovereignuniversity.org/',A=[['read-it-tonight','Read It Tonight, Use It Tomorrow',R+'read-it-tonight.html','king-read','15 minutes. The page talks to you.'],['night-class','The Night Class',R+'the-night-class.html','king-night','Make AI teach you instead.'],['change-order-lab','The Change Order Lab',R+'change-order-lab.html','king-change','Write it. Price it. Sign it first.'],['change-order-self','A Change Order for Yourself','/change-order-for-yourself','king-self','']];
function run(){var li=document.querySelector('nav.gn .gn-bot li.gtm');if(!li)return;
 var ll=li.querySelector('.mega-col > a[href="/loss-log"]');
 var er=li.querySelector('.mega-col > a[href$="#front-desk"]'),w32=li.querySelector('.mega-col > a[href="/ways-to-read"]');
 if(w32&&/28 Free Ways/.test(w32.lastChild.nodeValue||''))w32.lastChild.nodeValue=w32.lastChild.nodeValue.replace('28 Free','32 Free');
 if(ll&&!er&&n<20)return;
 if(ll)A.forEach(function(x){if(li.querySelector('.mega-col a[href="'+x[2]+'"]'))return;var a=document.createElement('a');a.href=x[2];a.setAttribute('data-gtm-add',x[0]);a.setAttribute('role','menuitem');a.innerHTML='<i aria-hidden="true"></i>'+x[1];ll.parentNode.insertBefore(a,ll);a.classList.add('gsu-tml-new')});
 var c=li.querySelector('.gsu-tml-cards');
 if(c&&!c.querySelector('[data-king]')){var f=c.children[1]||null;A.slice(0,3).forEach(function(x){var a=document.createElement('a');a.href=x[2];a.setAttribute('role','menuitem');a.setAttribute('data-king','1');a.innerHTML='<span class="p" data-kp="'+x[3]+'"></span><span class="n">King Rabbit</span><span class="t"><span class="h">'+x[1]+'</span><span class="s">'+x[4]+'</span></span>';c.insertBefore(a,f)});
  var s=document.createElement('style');s.textContent='@media(min-width:1000px){.gn-bot li.gtm .gsu-tml-cards{grid-template-columns:repeat(4,minmax(0,1fr)) !important}}';document.head.appendChild(s);
  var d=0,pics=function(){if(d)return;d=1;[].forEach.call(c.querySelectorAll('[data-kp]'),function(p){p.style.backgroundImage='url('+R+'img/tour/'+p.getAttribute('data-kp')+'.webp)'})};
  ['mouseenter','focusin','click'].forEach(function(e){li.addEventListener(e,pics)});li.addEventListener('touchstart',pics,{passive:true})}}
var n=0,t=setInterval(function(){try{run()}catch(e){}if(++n>60)clearInterval(t)},400);
})();
