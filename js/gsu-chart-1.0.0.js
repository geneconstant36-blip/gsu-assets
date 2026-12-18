/* GSU THE CHART 1.0.0 - Dec 18 2026 (main chat, Fable 5.1). Gene, Dec 18 12:55 am: "Can you imagine a way to exploit the
   synergetic value of all the help topics on the home page?" - 1:03 am: "'The Chart' works for me" - 1:19 am: "Go ahead and build
   'The Chart'." The Help Me Now departments are organized by problem; a visitor arrives with a situation (several problems at once).
   The Chart is the one sheet that follows the visitor through every department, like a patient's chart in an ER, and the discharge
   sheet they take home. Five parts: (1) the Front Desk's matches are ordered and labelled Today / This week / For good; (2) one
   running chart, kept ONLY in the visitor's browser (localStorage; no account, nothing sent anywhere), that records each department
   visited, the department's first move, the tools used there and the visitor's own next step; (3) "You may also need" referrals on
   every department page, from the cluster map below; (4) one prescription - the single GSU book for the most urgent department;
   (5) anonymous department-PAIR counts into GSU Count ("chart pair: a + b"), so the month-end report shows which problems arrive
   together. Counts go through window.GSUCount.tool (never a gsu:tool-used event), so the Google Ads "Free Tool Used" conversion is
   NOT fired by the chart's own bookkeeping. Rules kept: still images only, no GENO imagery here (real head only, elsewhere), 7 pt
   minimum (print is 10.5 pt+), Cloudflare-only (nothing but the browser). Loaded by the Site Footer component embed (GSU THE ANSWER
   ER STRIP v1.2.0). Rollback: remove the script line from that embed and publish. Other scripts may add a step to the chart:
   window.GSUChart.step('the-hang-up', 'what the visitor should do next'). */
(function () {
  'use strict';
  if (window.GSUChart) return;
  var VER = '1.0.0', KEY = 'gsu-chart-v1', MAXD = 8, SITE = 'globalsovereignuniversity.org';
  var TIER = { now: 'Today', week: 'This week', good: 'For good' }, ORDER = { now: 0, week: 1, good: 2 };
  /* slug: n name, s short name (for the pair counts, under 22 chars), p the visitor's problem, t tier, m first move, b book page + title or null, r referrals */
  var D = {
    'the-hang-up': { n: 'The Hang-Up', s: 'hang-up', p: 'Someone is after my money.', t: 'now', m: 'Hang up, do not pay or read out any code, and call the real company back on the number printed on your own card or bill.', b: ['/books/predatory-human-behavior', 'Predatory Human Behavior'], r: ['the-glitch', 'the-official-envelope', 'the-dispute-bench'] },
    'the-official-envelope': { n: 'The Official Envelope', s: 'official envelope', p: 'A letter just arrived, and my stomach dropped.', t: 'now', m: 'Find the sender, the date and the deadline, and write the deadline on your calendar before you do anything else.', b: ['/books/the-tyranny-of-debt', 'The Tyranny of Debt'], r: ['before-you-sign', 'make-the-month', 'the-knock-at-the-door'] },
    'the-fender-bender': { n: 'The Fender Bender', s: 'fender bender', p: 'I was just in a car accident, and I do not know what to do first.', t: 'now', m: 'Get safe, call for help if anyone is hurt, and photograph both cars, the plates and the scene before anyone leaves.', b: null, r: ['the-dispute-bench', 'before-you-sign', 'exam-room-coach'] },
    'the-first-48-hours': { n: 'The First 48 Hours', s: 'first 48 hours', p: 'Someone I love has died, and I do not know what to do first.', t: 'now', m: 'Today, only the people need you; the paperwork can wait until tomorrow. When the time comes, ask for several certified copies of the death certificate.', b: null, r: ['the-official-envelope', 'share-the-load', 'the-porch-light'] },
    'the-knock-at-the-door': { n: 'The Knock at the Door', s: 'knock at the door', p: 'The heat is out, the rent is going up, or the power is about to be cut off.', t: 'now', m: 'Call the utility or the landlord before the deadline passes and ask, in those words, for a payment plan or a hardship hold; write down who you spoke to and when.', b: ['/books/the-tyranny-of-debt', 'The Tyranny of Debt'], r: ['make-the-month', 'the-official-envelope', 'the-house-call'] },
    'the-dispute-bench': { n: 'The Dispute Bench', s: 'dispute bench', p: 'I was charged for something I did not get, or for more than I agreed to.', t: 'week', m: 'Gather the receipt, the date and the amount, then write to the seller first with a short deadline; your card issuer is the second step, not the first.', b: ['/books/the-dignity-of-the-deal', 'The Dignity of the Deal'], r: ['the-hang-up', 'before-you-sign', 'make-the-month'] },
    'the-glitch': { n: 'The Glitch', s: 'glitch', p: 'I am locked out of my email, my bank, or a government account.', t: 'now', m: 'Stop clicking. Type the real site\'s address yourself, use "forgot password" there, and change every other account that shared that password.', b: ['/books/computer-literacy-unlocked', 'Computer Literacy Unlocked'], r: ['the-hang-up', 'computer-literacy-class', 'the-dispute-bench'] },
    'the-medicine-cabinet': { n: 'The Medicine Cabinet', s: 'medicine cabinet', p: 'I take several medicines, and I am afraid of getting it wrong.', t: 'week', m: 'Put every medicine, its dose and its time on one sheet, and bring that sheet to the pharmacist for a free check.', b: ['/books/the-sovereign-patient', 'The Sovereign Patient'], r: ['exam-room-coach', 'share-the-load', 'the-reading-climb'] },
    'before-you-sign': { n: 'Before You Sign', s: 'before you sign', p: 'I have to sign something and I do not understand it.', t: 'week', m: 'Do not sign today. Find the five lines that matter - what you pay, when, for how long, how you get out, and what happens if you miss - and read them twice.', b: ['/books/lawification', 'Lawification'], r: ['the-official-envelope', 'the-dispute-bench', 'make-the-month'] },
    'the-house-call': { n: 'The House Call', s: 'house call', p: 'Something in my home is broken, and I cannot afford the repair.', t: 'week', m: 'Shut off the water, the gas or the breaker to the broken thing first; then price the part before you price the repair.', b: ['/books/basic-appliance-repair', 'Basic Appliance Repair'], r: ['make-the-month', 'the-knock-at-the-door', 'the-hiring-hall'] },
    'make-the-month': { n: 'Make the Month', s: 'make the month', p: 'My money is gone before the month ends.', t: 'week', m: 'Write every bill and its due date on one page, then put the roof, the heat, the lights and the food first; everything else can be negotiated.', b: ['/books/money-is-a-tool', 'Money Is a Tool for a Free Life'], r: ['the-knock-at-the-door', 'the-hiring-hall', 'the-dispute-bench'] },
    'the-hiring-hall': { n: 'The Hiring Hall', s: 'hiring hall', p: 'I am stuck in a job that does not pay.', t: 'good', m: 'Pick one trade this week and take its first free lesson; a decision beats another month of waiting.', b: ['/books/50-ways-to-learn-a-trade', '50 Ways to Learn a Trade'], r: ['career-guidance', 'make-the-month', 'connect-trade-thrive'] },
    'career-guidance': { n: 'Career Guidance', s: 'career guidance', p: 'I do not know what work I am suited for.', t: 'good', m: 'Write down three things people already ask you to do for them; your work is usually hiding in that list.', b: ['/books/how-to-choose-your-trade', 'How to Choose Your Trade'], r: ['the-hiring-hall', 'the-collision', 'solid-ground'] },
    'the-reading-climb': { n: 'The Reading Climb', s: 'reading climb', p: 'I want to read what is in front of me.', t: 'good', m: 'Bring the actual paper and read it here one line at a time; you do not have to understand all of it to act on the part that matters.', b: ['/books/the-reading-climb', 'The Reading Climb'], r: ['adult-literacy-lab', 'before-you-sign', 'the-official-envelope'] },
    'adult-literacy-lab': { n: 'Adult Literacy Lab', s: 'literacy lab', p: 'I want to read and write better.', t: 'good', m: 'Start with today\'s lesson, fifteen minutes, in private; nobody is watching and nobody is grading.', b: ['/books/28-ways-to-learn-to-read', '28 Ways to Learn to Read'], r: ['the-reading-climb', 'computer-literacy-class', 'the-second-report-card'] },
    'the-plumb-line': { n: 'The Plumb Line', s: 'plumb line', p: 'I do not know what to believe anymore.', t: 'good', m: 'Before you share it or act on it, find out who said it first and what they gain if you believe it.', b: ['/books/50-essential-tools-to-think-for-yourself', '50 Essential Tools to Think for Yourself'], r: ['the-hang-up', 'translating-the-divide', 'solid-ground'] },
    'translating-the-divide': { n: 'Translating the Divide', s: 'translating divide', p: 'The same fight, from the kitchen table to the nations.', t: 'good', m: 'Repeat back what the other person said until they say "yes, that is it"; only then answer.', b: ['/books/translating-the-divide', 'Translating the Divide'], r: ['every-way-we-speak', 'the-plumb-line', 'share-the-load'] },
    'every-way-we-speak': { n: 'Every Way We Speak', s: 'every way we speak', p: 'You said the right words. They heard something else.', t: 'good', m: 'Say what you need in one short sentence, then stop and watch their face.', b: ['/books/every-way-we-speak', 'Every Way We Speak'], r: ['translating-the-divide', 'the-hiring-hall', 'the-second-report-card'] },
    'the-second-report-card': { n: 'The Second Report Card', s: 'second report card', p: 'The report card says my child is fine. I am not sure it is true.', t: 'week', m: 'Have your child read one page aloud to you tonight and count the stumbles; that number tells you more than the grade.', b: ['/books/the-complete-homeschool-starter-guide', 'The Complete Homeschool Starter Guide'], r: ['the-reading-climb', 'homeschool', 'adult-literacy-lab'] },
    'homeschool': { n: 'Homeschool', s: 'homeschool', p: 'You can teach your own child.', t: 'good', m: 'Start with one subject and one hour a day; the rest of the campus is here when you are ready.', b: ['/books/the-complete-homeschool-starter-guide', 'The Complete Homeschool Starter Guide'], r: ['the-second-report-card', 'the-reading-climb', 'university-on-a-stick'] },
    'the-porch-light': { n: 'The Porch Light', s: 'porch light', p: 'I have no one to call.', t: 'week', m: 'Call or visit one person today, even for five minutes, and set the next time before you hang up.', b: null, r: ['share-the-load', 'connect-trade-thrive', 'the-strategy-table'] },
    'share-the-load': { n: 'Share the Load', s: 'share the load', p: 'Everyone depends on me, and I am running out.', t: 'week', m: 'Write down everything you carry, then hand one item to someone else this week, even a small one.', b: ['/books/the-sovereign-caregiver', 'The Sovereign Caregiver'], r: ['the-medicine-cabinet', 'the-porch-light', 'exam-room-coach'] },
    'solid-ground': { n: 'Solid Ground', s: 'solid ground', p: 'Everything keeps changing, and I cannot keep up.', t: 'good', m: 'Pick the one change that is actually in front of you and learn it this week; the rest can wait its turn.', b: ['/books/maintaining-mastery-in-a-changing-world', 'Maintaining Mastery in a Changing World'], r: ['computer-literacy-class', 'career-guidance', 'the-plumb-line'] },
    'the-collision': { n: 'The Collision', s: 'collision', p: 'I am stuck, and the usual advice has not worked.', t: 'good', m: 'Take the problem out of its own field: ask how a plumber, a nurse or a pilot would handle it, and borrow their rule.', b: ['/books/the-frankenstein-methodology', 'The Frankenstein Methodology'], r: ['thought-soup', 'forensic-equalizer', 'career-guidance'] },
    'thought-soup': { n: 'Thought Soup', s: 'thought soup', p: 'What problem do you want to solve?', t: 'good', m: 'Name the problem in one sentence, then pick the one bowl here that answers it.', b: ['/books/thought-soup', 'Thought Soup'], r: ['the-collision', 'the-plumb-line', 'solid-ground'] },
    'connect-trade-thrive': { n: 'The Sovereign Barter Exchange', s: 'barter exchange', p: 'I have skills and time, and no cash.', t: 'good', m: 'List what you can do and what you need, then make one trade this week.', b: ['/books/connect-trade-thrive', 'Connect. Trade. Thrive.'], r: ['make-the-month', 'the-house-call', 'the-hiring-hall'] },
    'shellbreaker-protocol': { n: 'The Shellbreaker Protocol', s: 'shellbreaker', p: 'Everything keeps breaking, and help never gets me out.', t: 'now', m: 'Water, warmth, medicine, papers: secure those four first, in that order, then come back for the plan.', b: ['/books/the-shellbreaker-protocol', 'The Shellbreaker Protocol'], r: ['university-on-a-stick', 'the-knock-at-the-door', 'first-aid'] },
    'university-on-a-stick': { n: 'University on a Stick', s: 'on a stick', p: 'When the internet goes out, school should not.', t: 'good', m: 'Load the stick while you still have a signal, and keep it with your important papers.', b: null, r: ['shellbreaker-protocol', 'homeschool', 'adult-literacy-lab'] },
    'the-strategy-table': { n: 'The Strategy Table', s: 'strategy table', p: 'Sometimes I just want to play.', t: 'good', m: 'Play one game to the end; the thinking carries over.', b: null, r: ['the-collision', 'the-porch-light', 'homeschool'] },
    'forensic-equalizer': { n: 'The Forensic Equalizer', s: 'forensic equalizer', p: 'Take any system apart: a bill, a lease, a broken machine, a stalled plan.', t: 'good', m: 'Write down every part of the thing, then ask of each part: what does it do, and what happens if it fails?', b: ['/books/the-forensic-equalizer', 'The Forensic Equalizer'], r: ['the-collision', 'before-you-sign', 'the-house-call'] },
    'exam-room-coach': { n: 'The Exam Room Coach', s: 'exam room coach', p: 'Get ready for a doctor visit and know what to ask.', t: 'week', m: 'Write your three questions before the visit and hand the list to the doctor at the start, not the end.', b: ['/books/the-sovereign-patient', 'The Sovereign Patient'], r: ['the-medicine-cabinet', 'share-the-load', 'the-reading-climb'] },
    'first-aid': { n: 'First Aid', s: 'first aid', p: 'Someone is hurt, and I want to know what to do.', t: 'now', m: 'Learn the three moves that save the most lives: call for help, press hard on bleeding, and start chest compressions.', b: null, r: ['shellbreaker-protocol', 'the-medicine-cabinet', 'exam-room-coach'] },
    'computer-literacy-class': { n: 'Computer Literacy Unlocked', s: 'computer literacy', p: 'Learn the computer from the start.', t: 'good', m: 'Begin with lesson one, even if you think you know it; the gaps are usually at the start.', b: ['/books/computer-literacy-unlocked', 'Computer Literacy Unlocked'], r: ['the-glitch', 'solid-ground', 'adult-literacy-lab'] }
  };

  /* ---------- storage (browser only) ---------- */
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.v === 1 && s.depts) return s; } catch (e) {} return null; }
  function fresh() { return { v: 1, id: Math.random().toString(36).slice(2, 10), started: new Date().toISOString(), problem: '', depts: [] }; }
  var S = load() || fresh();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function find(slug) { for (var i = 0; i < S.depts.length; i++) if (S.depts[i].s === slug) return S.depts[i]; return null; }
  function sorted() { return S.depts.slice().sort(function (a, b) { var x = ORDER[D[a.s].t], y = ORDER[D[b.s].t]; return x !== y ? x - y : (a.at < b.at ? -1 : 1); }); }

  /* ---------- counting: GSU Count only, never a gsu:tool-used event ---------- */
  var cq = [];
  function count(name) { cq.push(String(name).slice(0, 60)); flush(); }
  function flush() { try { if (window.GSUCount && typeof window.GSUCount.tool === 'function') { while (cq.length) window.GSUCount.tool(cq.shift()); } } catch (e) { cq = []; } }
  [500, 2000, 5000, 10000].forEach(function (t) { setTimeout(flush, t); });

  /* ---------- the chart itself ---------- */
  var page = (location.pathname.replace(/\/+$/, '') || '/'), slug = page.replace(/^\//, '').split('/')[0], here = D[slug] ? slug : null;
  function add(s) {
    if (!D[s] || find(s)) return find(s);
    var prior = S.depts.map(function (d) { return d.s; });
    if (S.depts.length >= MAXD) S.depts.shift();
    var d = { s: s, at: new Date().toISOString(), tools: [], note: '' };
    S.depts.push(d); save();
    if (!prior.length) count('chart: started'); else prior.slice(-5).forEach(function (p) { var pair = [D[p].s, D[s].s].sort(); count('chart pair: ' + pair[0] + ' + ' + pair[1]); });
    return d;
  }
  function tool(name) {
    if (!here) return; name = String(name || '').trim(); if (!name || /^(chart|answer-er|view)/i.test(name)) return;
    var d = add(here); if (d.tools.indexOf(name) < 0 && d.tools.length < 6) { d.tools.push(name.slice(0, 60)); save(); refreshTab(); }
  }
  function onTool(e) { var d = e && e.detail; tool(typeof d === 'string' ? d : (d && (d.tool || d.name)) || document.title); }
  window.addEventListener('gsu:tool-used', onTool); document.addEventListener('gsu:tool-used', onTool);

  /* ---------- styles ---------- */
  var css = '' +
    '#gsu-chart-tab{position:fixed;left:20px;bottom:76px;z-index:9990;background:#000;color:#F2D27A;border:1px solid #C9A84C;border-radius:999px;padding:9px 16px;font:700 14px/1 Georgia,"Iowan Old Style",Palatino,serif;letter-spacing:.02em;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.6);display:none}' +
    '#gsu-chart-tab.on{display:inline-block}#gsu-chart-tab b{display:inline-block;min-width:18px;margin-left:6px;padding:2px 6px;border-radius:999px;background:#C9A84C;color:#000;font-size:12px;text-align:center}' +
    '#gsu-chart-tab:hover{background:#111;border-color:#F2D27A}' +
    '#gsu-chart{position:fixed;inset:0;z-index:100000;display:none;background:rgba(0,0,0,.72);overflow:auto;-webkit-overflow-scrolling:touch}#gsu-chart.on{display:block}' +
    '#gsu-chart .gch-p{box-sizing:border-box;width:min(760px,calc(100% - 20px));margin:24px auto 40px;background:#000;color:#F5F1E8;border:1px solid #C9A84C;border-radius:12px;padding:22px 24px 18px;font:16px/1.5 Georgia,"Iowan Old Style",Palatino,serif;box-shadow:0 20px 60px rgba(0,0,0,.8)}' +
    '#gsu-chart .gch-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:2px solid #C9A84C;padding-bottom:10px;margin-bottom:12px}' +
    '#gsu-chart .gch-h h2{margin:0;font:900 30px/1 "Archivo Black","Arial Black",Arial,sans-serif;color:#F2D27A;letter-spacing:.04em}' +
    '#gsu-chart .gch-h small{display:block;color:#d6b25e;font:13px/1.4 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;margin-top:6px}' +
    '#gsu-chart .gch-x{background:none;border:1px solid rgba(201,168,76,.6);color:#F2D27A;border-radius:6px;font:16px/1 Arial,sans-serif;padding:6px 10px;cursor:pointer}' +
    '#gsu-chart .gch-l{font:12px/1.3 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e;margin:16px 0 6px}' +
    '#gsu-chart input,#gsu-chart textarea{box-sizing:border-box;width:100%;background:#0d0d0d;color:#F5F1E8;border:1px solid rgba(201,168,76,.5);border-radius:6px;padding:8px 10px;font:15px/1.4 Georgia,serif}' +
    '#gsu-chart textarea{min-height:54px;resize:vertical}' +
    '#gsu-chart .gch-t{margin:14px 0 4px;color:#F2D27A;font:700 13px/1.2 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;border-left:3px solid #C9A84C;padding-left:8px}' +
    '#gsu-chart .gch-t.now{color:#ff6b6b;border-color:#ff3b3b}' +
    '#gsu-chart .gch-d{border:1px solid rgba(201,168,76,.35);border-radius:8px;padding:10px 12px;margin:8px 0}' +
    '#gsu-chart .gch-d b{font-size:17px;color:#fff}#gsu-chart .gch-d i{color:#cfc6b4;font-style:italic}' +
    '#gsu-chart .gch-d .gch-m{margin:6px 0 8px}#gsu-chart .gch-d .gch-m em{color:#F2D27A;font-style:normal;font-weight:700}' +
    '#gsu-chart .gch-d .gch-u{font:12px/1.4 Arial,sans-serif;color:#b9b19f;margin-top:6px}' +
    '#gsu-chart .gch-d a{color:#F2D27A}' +
    '#gsu-chart .gch-r{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}' +
    '#gsu-chart .gch-r a{display:block;border:1px solid rgba(201,168,76,.35);border-radius:8px;padding:8px 10px;color:#F5F1E8;text-decoration:none}#gsu-chart .gch-r a b{display:block;color:#F2D27A}' +
    '#gsu-chart .gch-rx{border:1px solid #C9A84C;border-radius:8px;padding:10px 12px;background:#0a0800}#gsu-chart .gch-rx a{color:#F2D27A;font-weight:700}' +
    '#gsu-chart .gch-b{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;border-top:1px solid rgba(201,168,76,.4);padding-top:12px}' +
    '#gsu-chart .gch-b button{background:#C9A84C;color:#000;border:0;border-radius:8px;padding:10px 14px;font:700 14px/1 Arial,sans-serif;cursor:pointer}#gsu-chart .gch-b button.q{background:transparent;color:#F2D27A;border:1px solid rgba(201,168,76,.6)}' +
    '#gsu-chart .gch-f{font:12px/1.4 Arial,sans-serif;color:#9a927f;margin-top:10px}' +
    '#gsu-chart .gch-e{color:#cfc6b4;font-style:italic;margin:8px 0}#gsu-chart .gch-pr{display:none}html.gsu-chart-print #gsu-chart .gch-pr{display:inline}' +
    '.gch-tier{display:inline-block;margin-left:8px;padding:2px 7px;border-radius:999px;font:700 11px/1.3 Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;vertical-align:middle;background:#2a2a2a;color:#F2D27A;border:1px solid rgba(201,168,76,.5)}' +
    '.gch-tier.now{background:#3a0000;color:#ff8a8a;border-color:#ff3b3b}' +
    '#gsu-chart-refer{background:#000;color:#F5F1E8;border-top:1px solid rgba(201,168,76,.45);border-bottom:1px solid rgba(201,168,76,.45);padding:22px 16px}' +
    '#gsu-chart-refer .w{max-width:1100px;margin:0 auto}' +
    '#gsu-chart-refer .l{font:12px/1.3 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#d6b25e}' +
    '#gsu-chart-refer h3{margin:4px 0 12px;font:700 22px/1.2 Georgia,serif;color:#fff}' +
    '#gsu-chart-refer .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}' +
    '#gsu-chart-refer a{display:block;border:1px solid rgba(201,168,76,.4);border-radius:10px;padding:12px 14px;color:#F5F1E8;text-decoration:none;font:15px/1.4 Georgia,serif;background:#050505}#gsu-chart-refer a:hover{border-color:#F2D27A}' +
    '#gsu-chart-refer a b{display:block;color:#F2D27A;font-size:17px}#gsu-chart-refer .o{margin-top:10px;font:13px/1.4 Arial,sans-serif;color:#b9b19f}#gsu-chart-refer .o button{background:none;border:0;color:#F2D27A;text-decoration:underline;cursor:pointer;font:inherit;padding:0}' +
    '@media (max-width:699px){#gsu-chart .gch-p{margin:8px auto 24px;padding:16px 14px 14px;font-size:15px}#gsu-chart .gch-h h2{font-size:24px}#gsu-chart-tab{bottom:131px;padding:8px 13px;font-size:13px}}' +
    '@media print{html.gsu-chart-print body>*:not(#gsu-chart){display:none!important}html.gsu-chart-print,html.gsu-chart-print body{background:#fff!important}html.gsu-chart-print #gsu-chart{display:block!important;position:static;background:#fff;overflow:visible}' +
    'html.gsu-chart-print #gsu-chart .gch-p{width:auto;margin:0;border:0;box-shadow:none;background:#fff;color:#000;font-size:11pt;padding:0}' +
    'html.gsu-chart-print #gsu-chart .gch-h{border-bottom:2px solid #000}html.gsu-chart-print #gsu-chart .gch-h h2,html.gsu-chart-print #gsu-chart .gch-d b,html.gsu-chart-print #gsu-chart .gch-d a,html.gsu-chart-print #gsu-chart .gch-r a b,html.gsu-chart-print #gsu-chart .gch-rx a,html.gsu-chart-print #gsu-chart .gch-d .gch-m em{color:#000}' +
    'html.gsu-chart-print #gsu-chart .gch-h small,html.gsu-chart-print #gsu-chart .gch-l,html.gsu-chart-print #gsu-chart .gch-t,html.gsu-chart-print #gsu-chart .gch-d i,html.gsu-chart-print #gsu-chart .gch-d .gch-u,html.gsu-chart-print #gsu-chart .gch-f,html.gsu-chart-print #gsu-chart .gch-e{color:#333}' +
    'html.gsu-chart-print #gsu-chart .gch-t.now{color:#000;border-color:#000}html.gsu-chart-print #gsu-chart .gch-d,html.gsu-chart-print #gsu-chart .gch-r a,html.gsu-chart-print #gsu-chart .gch-rx{border-color:#000;background:#fff;color:#000;page-break-inside:avoid}' +
    'html.gsu-chart-print #gsu-chart input,html.gsu-chart-print #gsu-chart textarea{background:#fff;color:#000;border:1px solid #000;font-size:11pt}html.gsu-chart-print #gsu-chart .gch-b,html.gsu-chart-print #gsu-chart .gch-x,html.gsu-chart-print #gsu-chart-tab{display:none!important}}';
  var st = document.createElement('style'); st.id = 'gsu-chart-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* ---------- UI ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nice(iso) { try { return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return iso.slice(0, 10); } }
  var tab, box, open = false;
  function mkTab() {
    if (tab) return tab;
    tab = document.createElement('button'); tab.id = 'gsu-chart-tab'; tab.type = 'button'; tab.setAttribute('aria-expanded', 'false'); tab.setAttribute('aria-controls', 'gsu-chart'); tab.title = 'Your Chart - the sheet that follows you through The Answer ER';
    tab.addEventListener('click', function () { if (open) hide(); else show(); });
    document.body.appendChild(tab); placeTab(); return tab;
  }
  function placeTab() {
    if (!tab) return; try { var mc = document.querySelector('button.MC'); if (mc) { var r = mc.getBoundingClientRect(); if (r.height > 0 && r.left < 200) { tab.style.bottom = Math.round(window.innerHeight - r.top + 10) + 'px'; return; } } } catch (e) {}
    tab.style.bottom = '';
  }
  window.addEventListener('resize', placeTab); [1500, 4000].forEach(function (t) { setTimeout(placeTab, t); });
  function refreshTab() { var n = S.depts.length; if (!n && !S.problem) { if (tab) tab.classList.remove('on'); return; } mkTab(); tab.innerHTML = 'Your Chart<b>' + n + '</b>'; tab.classList.add('on'); }
  function referrals(limit) {
    var have = {}, out = [], seen = {}; S.depts.forEach(function (d) { have[d.s] = 1; });
    sorted().forEach(function (d) { D[d.s].r.forEach(function (r) { if (!have[r] && !seen[r] && D[r]) { seen[r] = 1; out.push(r); } }); });
    return out.slice(0, limit || 3);
  }
  function prescription() { var s = sorted(); for (var i = 0; i < s.length; i++) if (D[s[i].s].b) return { d: D[s[i].s], b: D[s[i].s].b }; return null; }
  function render() {
    var s = sorted(), h = '';
    h += '<div class="gch-h"><div><h2>THE CHART</h2><small>The Answer ER &middot; Global Sovereign University &middot; started ' + esc(nice(S.started)) + '</small></div><button type="button" class="gch-x" aria-label="Close">&#x2715;</button></div>';
    h += '<div class="gch-l">Your problem, in your own words</div><input id="gch-problem" type="text" maxlength="200" value="' + esc(S.problem) + '" placeholder="Example: a letter says I owe money, and the heat is out">';
    if (!s.length) h += '<p class="gch-e">Nothing on the chart yet. Visit a department from the Front Desk and it will be written here, with its first move and room for your own next step.</p>';
    var last = '';
    s.forEach(function (d) {
      var x = D[d.s];
      if (x.t !== last) { last = x.t; h += '<div class="gch-t ' + x.t + '">' + (x.t === 'now' ? 'Today - cannot wait' : x.t === 'week' ? 'This week' : 'For good') + '</div>'; }
      h += '<div class="gch-d" data-s="' + d.s + '"><b>' + esc(x.n) + '</b> <i>' + esc(x.p) + '</i>' +
        '<div class="gch-m"><em>First move:</em> ' + esc(x.m) + '</div>' +
        '<div class="gch-l" style="margin-top:4px">Your next step</div><textarea data-note="' + d.s + '" placeholder="Write what you will do, and when">' + esc(d.note || '') + '</textarea>' +
        (d.tools.length ? '<div class="gch-u">Used here: ' + esc(d.tools.join(', ')) + '</div>' : '') +
        '<div class="gch-u"><a href="/' + d.s + '">Open ' + esc(x.n) + ' &rarr;</a> &middot; ' + SITE + '/' + d.s + '</div></div>';
    });
    var rf = referrals(3);
    if (rf.length) { h += '<div class="gch-l">You may also need</div><div class="gch-r">' + rf.map(function (r) { return '<a href="/' + r + '" data-ref="' + r + '"><b>' + esc(D[r].n) + '</b>' + esc(D[r].p) + '</a>'; }).join('') + '</div>'; }
    var pr = prescription();
    h += '<div class="gch-l">The prescription</div><div class="gch-rx">' + (pr ? 'One book for this: <a href="' + pr.b[0] + '" data-rx="' + esc(pr.b[1]) + '">' + esc(pr.b[1]) + '</a> - the GSU book behind ' + esc(pr.d.n) + '. Chapter 1 is free to read on its page; the book pays for the campus.' : 'No book is prescribed yet. Every department above is free.') + '</div>';
    h += '<div class="gch-b"><button type="button" data-act="print">Print the Chart</button><button type="button" class="q" data-act="close">Close</button><button type="button" class="q" data-act="clear">Clear the Chart</button></div>';
    h += '<div class="gch-f"><span class="gch-pr">Printed ' + esc(nice(new Date().toISOString())) + '. </span>Kept only on this device, in this browser. Nothing on it is sent anywhere. Free, tuition-free, paid for by the books. ' + SITE + '</div>';
    box.firstChild.innerHTML = h;
  }
  function mkBox() {
    if (box) return box;
    box = document.createElement('div'); box.id = 'gsu-chart'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'The Chart');
    var p = document.createElement('div'); p.className = 'gch-p'; box.appendChild(p); document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target === box) { hide(); return; }
      var b = e.target.closest('button'); if (b) { var a = b.dataset.act || (b.classList.contains('gch-x') ? 'close' : '');
        if (a === 'close') hide(); else if (a === 'print') doPrint(); else if (a === 'clear') { if (confirm('Clear the chart? This only erases it on this device.')) { S = fresh(); save(); count('chart: cleared'); render(); refreshTab(); } } return; }
      var l = e.target.closest('a'); if (l) { if (l.dataset.ref) count('chart: referral'); if (l.dataset.rx) count('chart: prescription'); }
    });
    box.addEventListener('input', function (e) { var t = e.target; if (t.id === 'gch-problem') { S.problem = t.value.slice(0, 200); save(); } else if (t.dataset && t.dataset.note) { var d = find(t.dataset.note); if (d) { d.note = t.value.slice(0, 400); save(); } } });
    box.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.note && e.target.value.trim()) count('chart: note'); });
    document.addEventListener('keydown', function (e) { if (open && e.key === 'Escape') hide(); });
    return box;
  }
  function show() { mkBox(); render(); box.classList.add('on'); open = true; document.documentElement.style.overflow = 'hidden'; if (tab) tab.setAttribute('aria-expanded', 'true'); count('chart: open'); try { box.querySelector('.gch-x').focus(); } catch (e) {} }
  function hide() { if (!box) return; box.classList.remove('on'); open = false; document.documentElement.style.overflow = ''; if (tab) tab.setAttribute('aria-expanded', 'false'); }
  function doPrint() { count('chart: print'); document.documentElement.classList.add('gsu-chart-print'); var done = function () { document.documentElement.classList.remove('gsu-chart-print'); window.removeEventListener('afterprint', done); }; window.addEventListener('afterprint', done); setTimeout(function () { try { window.print(); } catch (e) {} setTimeout(done, 1500); }, 50); }

  /* ---------- department pages: record the visit, add the referrals band ---------- */
  function referBand() {
    if (!here || document.getElementById('gsu-chart-refer')) return;
    var rf = D[here].r.filter(function (r) { return D[r]; }).slice(0, 3); if (!rf.length) return;
    var sec = document.createElement('section'); sec.id = 'gsu-chart-refer'; sec.setAttribute('aria-label', 'You may also need');
    sec.innerHTML = '<div class="w"><div class="l">The Chart &middot; people who come here usually also need</div><h3>You may also need</h3><div class="g">' +
      rf.map(function (r) { return '<a href="/' + r + '" data-ref="' + r + '"><b>' + esc(D[r].n) + '</b>' + esc(D[r].p) + '</a>'; }).join('') +
      '</div><div class="o">This page is now on <button type="button" data-act="open">your Chart</button> - the one sheet that follows you through The Answer ER. Kept on this device only; print it when you leave.</div></div>';
    sec.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && a.dataset.ref) count('chart: referral'); var b = e.target.closest('button'); if (b && b.dataset.act === 'open') show(); });
    var f = document.querySelector('footer.gf') || document.querySelector('footer');
    if (f && f.parentNode) f.parentNode.insertBefore(sec, f); else document.body.appendChild(sec);
  }

  /* ---------- the Front Desk (home page): order the matches, keep the problem ---------- */
  function frontDesk() {
    var res = document.getElementById('gfd-res'), panel = document.getElementById('gfd-panel'), q = document.getElementById('gfd-q');
    if (!res || !q) return;
    function decorate(c) {
      var cards = [].slice.call(c.querySelectorAll('a.h[data-hub]')); if (!cards.length) return;
      var any = false;
      cards.forEach(function (a) { var x = D[a.dataset.hub]; if (!x || a.querySelector('.gch-tier')) return; any = true; var i = document.createElement('i'); i.className = 'gch-tier ' + x.t; i.textContent = TIER[x.t]; var b = a.querySelector('b'); (b || a).appendChild(i); });
      if (!any) return;
      var tail = c.querySelector('p.miss');
      cards.map(function (a, i) { return { a: a, i: i, o: D[a.dataset.hub] ? ORDER[D[a.dataset.hub].t] : 9 }; })
        .sort(function (p, r) { return p.o !== r.o ? p.o - r.o : p.i - r.i; })
        .forEach(function (p) { c.insertBefore(p.a, tail); });
    }
    var mo = new MutationObserver(function () { decorate(res); if (panel) decorate(panel); });
    mo.observe(res, { childList: true }); if (panel) mo.observe(panel, { childList: true });
    function pick(e) { var a = e.target.closest('a[data-hub]'); if (!a) return; var v = q.value.trim(); if (v) { S.problem = v.slice(0, 200); } add(a.dataset.hub); save(); refreshTab(); }
    res.addEventListener('click', pick); if (panel) panel.addEventListener('click', pick);
  }

  /* ---------- start ---------- */
  function start() {
    if (here) { add(here); referBand(); }
    frontDesk(); refreshTab();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  setTimeout(function () { if (here) referBand(); refreshTab(); }, 2500);
  window.GSUChart = { version: VER, open: show, close: hide, add: function (s) { add(s); refreshTab(); }, step: function (s, text) { var d = add(s); if (d && text && !d.note) { d.note = String(text).slice(0, 400); save(); } refreshTab(); }, state: function () { return JSON.parse(JSON.stringify(S)); }, departments: D };
})();
