/* GSU Owner Reader v1.0.0 · Nov 5 2026 · the buyer-only "Hear this book read aloud" page engine.
   Reads window.GSU_OWNER_BOOK = {key:"bio", sections:[{n:1,label:"Chapter 1",t:"Title",b:[["h","Heading"],["p","Paragraph"]]}, ...]}.
   Needs in the page: #gor (wrapper) #gorToc #gorBook #gorPlay #gorStop #gorStatus #gorVoice #gorRate #gorFollow #gorResume #gorTop.
   Listening uses the device's own speechSynthesis voice; nothing is sent anywhere. Place in book is kept in localStorage only.
   Word-by-word: each word lights as it is spoken when the voice reports word boundaries; the sentence being read is shaded either way. */
(function () {
  "use strict";
  var DATA = window.GSU_OWNER_BOOK, root = document.getElementById("gor");
  if (!DATA || !root) return;
  var KEY = "gsu-owner-" + DATA.key + "-v1";
  function load() { try { var v = localStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function $(id) { return document.getElementById(id); }

  /* ---------- render ---------- */
  var bookEl = $("gorBook"), tocEl = $("gorToc"), paras = [], secStart = [];
  DATA.sections.forEach(function (s, k) {
    var a = el("article", "gor-ch"); a.id = s.id || ("ch-" + s.n);
    var h = el("header"); h.appendChild(el("div", "gor-chn", s.label)); h.appendChild(el("h2", null, s.t)); a.appendChild(h);
    secStart.push(paras.length);
    s.b.forEach(function (b) {
      var e = el(b[0] === "h" ? "h3" : "p", b[0] === "s" ? "gor-src" : null, b[1]);
      if (b[0] === "p") { e.dataset.i = paras.length; e.dataset.k = k; paras.push(e); }
      a.appendChild(e);
    });
    var end = el("div", "gor-end");
    if (k < DATA.sections.length - 1) {
      var nx = el("a", "gor-btn", "Next: " + DATA.sections[k + 1].label);
      nx.href = "#" + (DATA.sections[k + 1].id || ("ch-" + DATA.sections[k + 1].n)); end.appendChild(nx);
    }
    a.appendChild(end); bookEl.appendChild(a);
    var li = el("li"), l = el("a"); l.href = "#" + a.id;
    l.appendChild(el("span", "n", s.short || String(s.n))); l.appendChild(document.createTextNode(s.t)); li.appendChild(l); tocEl.appendChild(li);
  });
  var tocLinks = tocEl.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var idx = Array.prototype.indexOf.call(bookEl.children, e.target);
        for (var j = 0; j < tocLinks.length; j++) tocLinks[j].classList.toggle("on", j === idx);
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Array.prototype.forEach.call(bookEl.children, function (a) { io.observe(a); });
  }

  /* ---------- words ---------- */
  var wordsOf = {};
  function wrap(i) {
    if (wordsOf[i]) return wordsOf[i];
    var p = paras[i], text = p.textContent, list = [], frag = document.createDocumentFragment(), last = 0, m, re = /\S+/g;
    while ((m = re.exec(text))) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var sp = el("span", "gw", m[0]); frag.appendChild(sp);
      list.push({ s: m.index, e: m.index + m[0].length, el: sp }); last = m.index + m[0].length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    p.textContent = ""; p.appendChild(frag); p.dataset.t = text;
    wordsOf[i] = list; return list;
  }
  function textOf(i) { return paras[i].dataset.t || paras[i].textContent; }
  function clearLights(i) {
    var w = wordsOf[i]; if (!w) return;
    for (var j = 0; j < w.length; j++) w[j].el.classList.remove("on", "sent");
  }

  /* ---------- listening ---------- */
  var synth = window.speechSynthesis, playBtn = $("gorPlay"), stopBtn = $("gorStop"), status = $("gorStatus"),
      voiceSel = $("gorVoice"), rate = $("gorRate"), follow = $("gorFollow");
  var st = load() || { i: 0 };
  var cur = Math.min(st.i || 0, paras.length - 1), speaking = false, token = 0, chunks = [], ci = 0, lit = null;
  function secOf(i) { return +paras[i].dataset.k; }
  function setMark(i) {
    paras.forEach(function (p) { p.classList.remove("mark"); });
    cur = i; paras[i].classList.add("mark"); save({ i: i });
    var k = secOf(i), s = DATA.sections[k];
    status.textContent = s.label + ", paragraph " + (i - secStart[k] + 1) + (speaking ? "" : " · press Listen");
  }
  if (st.i) {
    var rb = $("gorResume"); rb.hidden = false;
    rb.addEventListener("click", function () { setMark(cur); paras[cur].scrollIntoView({ block: "center" }); });
    paras[cur].classList.add("mark");
  }
  if (!synth) {
    playBtn.disabled = true; stopBtn.disabled = true;
    status.textContent = "This browser has no built-in voice. You can still read every page here.";
  }
  function voices() {
    if (!synth) return;
    var v = synth.getVoices(), prev = voiceSel.value; voiceSel.innerHTML = "";
    v.filter(function (x) { return /^en/i.test(x.lang); }).concat(v.filter(function (x) { return !/^en/i.test(x.lang); }))
      .forEach(function (x) { var o = el("option", null, x.name + " · " + x.lang); o.value = x.voiceURI; voiceSel.appendChild(o); });
    if (prev) voiceSel.value = prev;
  }
  if (synth) { voices(); synth.onvoiceschanged = voices; }
  function split(t) {
    var out = [], re = /[^.!?]+[.!?\u201d"'\u2019)]*\s*|[^.!?]+$/g, m, buf = "", bufStart = 0;
    while ((m = re.exec(t))) {
      if (!m[0]) { re.lastIndex++; continue; }
      if (buf && (buf + m[0]).length > 220) { out.push({ t: buf, o: bufStart }); buf = ""; }
      if (!buf) bufStart = m.index;
      buf += m[0];
    }
    if (buf) out.push({ t: buf, o: bufStart });
    if (!out.length) out.push({ t: t, o: 0 });
    return out;
  }
  function speakPara(i) {
    if (i >= paras.length) { stop(); status.textContent = "End of the book."; return; }
    paras.forEach(function (p) { p.classList.remove("speaking"); });
    if (lit !== null) clearLights(lit);
    setMark(i); paras[i].classList.add("speaking"); wrap(i); lit = i;
    if (follow.checked) paras[i].scrollIntoView({ block: "center", behavior: "smooth" });
    chunks = split(textOf(i)); ci = 0; sayChunk(token);
  }
  function shade(i, c) {
    var w = wordsOf[i]; if (!w) return;
    for (var j = 0; j < w.length; j++) {
      var inS = w[j].s >= c.o && w[j].s < c.o + c.t.length;
      w[j].el.classList.toggle("sent", inS); w[j].el.classList.remove("on");
    }
  }
  function lightAt(i, pos) {
    var w = wordsOf[i]; if (!w) return;
    for (var j = 0; j < w.length; j++) {
      var hit = pos >= w[j].s && pos < w[j].e;
      if (!hit && j + 1 < w.length && pos >= w[j].e && pos < w[j + 1].s) hit = false;
      w[j].el.classList.toggle("on", hit);
    }
  }
  function sayChunk(tk) {
    if (tk !== token) return;
    if (ci >= chunks.length) { speakPara(cur + 1); return; }
    var c = chunks[ci], i = cur, u = new SpeechSynthesisUtterance(c.t);
    var v = synth.getVoices().filter(function (x) { return x.voiceURI === voiceSel.value; })[0];
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = parseFloat(rate.value);
    shade(i, c);
    u.onboundary = function (e) { if (tk !== token) return; if (e.name && e.name !== "word") return; lightAt(i, c.o + (e.charIndex || 0)); };
    u.onend = function () { if (tk !== token) return; ci++; sayChunk(tk); };
    u.onerror = function (e) { if (tk !== token) return; if (e.error === "interrupted" || e.error === "canceled") return; ci++; sayChunk(tk); };
    synth.speak(u);
  }
  function play() { if (!synth) return; token++; synth.cancel(); speaking = true; playBtn.textContent = "Pause"; speakPara(cur); }
  function stop() {
    token++; if (synth) synth.cancel(); speaking = false; playBtn.textContent = "Listen";
    paras.forEach(function (p) { p.classList.remove("speaking"); });
    if (lit !== null) clearLights(lit);
  }
  playBtn.addEventListener("click", function () { if (speaking) { stop(); setMark(cur); } else play(); });
  stopBtn.addEventListener("click", function () { stop(); setMark(cur); });
  rate.addEventListener("change", function () { if (speaking) play(); });
  voiceSel.addEventListener("change", function () { if (speaking) play(); });
  bookEl.addEventListener("click", function (e) {
    var p = e.target.closest("p[data-i]"); if (!p) return;
    setMark(+p.dataset.i); if (speaking) play();
  });
  window.addEventListener("pagehide", function () { if (synth) synth.cancel(); });
  var tb = $("gorTop"); if (tb) tb.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- arriving from a chapter QR code (#ch-3): land there, below the fixed navbar, and mark its first paragraph ---------- */
  function navOffset() {
    var y = 0, x = Math.round(window.innerWidth / 2);
    for (var py = 2; py < 320; py += 6) { var e = document.elementFromPoint(x, py); if (!e || e.closest("#gor")) break; y = py; }
    return y;
  }
  function go(id, mark) {
    var t = document.getElementById(id); if (!t) return false;
    window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - navOffset() - 16 });
    if (mark) { var p = t.querySelector("p[data-i]"); if (p) setMark(+p.dataset.i); }
    return true;
  }
  root.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute("href").slice(1); if (!document.getElementById(id)) return;
    e.preventDefault(); go(id, /^ch-|^cases$/.test(id));
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  });
  var h = location.hash && location.hash.slice(1);
  if (h) { var n = 0; (function tryGo() { if (go(h, /^ch-|^cases$/.test(h))) { setTimeout(function () { go(h, false); }, 400); return; } if (++n < 30) setTimeout(tryGo, 100); })(); }
})();
