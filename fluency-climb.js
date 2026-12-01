/* ============================================================================
   FLUENCY — HELIX CLIMB  ·  fluency-climb.js  ·  v1.0  ·  Dec 1 2026
   Reading Helix Volume 4: Reading at the Speed of Thought.  Built on gsu-game-engine.js.
   Host at: read.globalsovereignuniversity.org/fluency-climb.js
   ----------------------------------------------------------------------------
   Tiers follow the book's chapter spine (options are shuffled by the engine):
     Bronze   (0): the four dimensions · accuracy · miscues · text levels (Ch. 1)
     Silver   (1): automaticity · working memory · prosody (Ch. 2, 3)
     Gold     (2): repeated, wide and modeled reading · the limits of speed (Ch. 4-7)
     Platinum (3): comprehension gaps · honest causes of failure · adults,
                   children and the bridge to vocabulary (Ch. 8-12)
   ========================================================================== */

(function () {
  const Q = [

    /* ---------- BRONZE (tier 0) : 13 ---------- */
    { id:"b01", tier:0, prompt:"In this book, <b>fluency</b> is best described as —",
      options:["reading smoothly enough that your mind has room to understand","reading as fast as possible","reading without ever making a mistake","reading silently instead of aloud"], answer:0,
      explain:"Fluency is not speed for its own sake. It is reading that costs little enough that meaning has room to arrive. (Chapter 1.)" },
    { id:"b02", tier:0, prompt:"The four dimensions of fluency in Chapter 1 are —",
      options:["accuracy, rate, prosody and stamina","speed, volume, spelling and grammar","phonics, sight words, guessing and memory","letters, sounds, words and sentences"], answer:0,
      explain:"Four lanes on one bridge: the right words, a workable pace, the music of meaning and the endurance to keep it all going." },
    { id:"b03", tier:0, prompt:"<b>Accuracy</b> means —",
      options:["reading the words that are actually on the page","reading quickly","reading with feeling","reading for a long time"], answer:0,
      explain:"Accuracy is the concrete under the pavement. Comprehension is built from the words actually read, so they have to be the right ones." },
    { id:"b04", tier:0, prompt:"A reader says \"The farmer measured the <b>rain</b>\" for \"the farmer measured the grain.\" That miscue is a —",
      options:["substitution","omission","insertion","self-correction"], answer:0,
      explain:"One word read as another. The sentence still sounds fine, which is exactly why substitutions can quietly change the meaning." },
    { id:"b05", tier:0, prompt:"Skipping a word, or part of one, is called an —",
      options:["omission","insertion","reversal","substitution"], answer:0,
      explain:"Omissions often grow when a reader is tired or the text has many small grammar words. (Chapter 1.)" },
    { id:"b06", tier:0, prompt:"A reader says \"rain… grain\" and fixes the word without help. The book calls this —",
      options:["a healthy sign that the mind is checking meaning","a failure to be corrected","a reason to slow way down","proof the text is too hard"], answer:0,
      explain:"Self-correction means meaning-monitoring is alive. In the short term, more self-corrections can be progress." },
    { id:"b07", tier:0, prompt:"Text read with about 98 to 100 percent accuracy is at the —",
      options:["independent level","instructional level","frustration level","grade level"], answer:0,
      explain:"Easy enough to practice fluency alone. (Chapter 1's three levels.)" },
    { id:"b08", tier:0, prompt:"Text read with about 90 to 97 percent accuracy is at the —",
      options:["instructional level","independent level","frustration level","mastery level"], answer:0,
      explain:"Challenging but teachable: the right level for practice with a partner, a model or GENO beside the reader." },
    { id:"b09", tier:0, prompt:"Below about 90 percent accuracy, the text is at the frustration level. Why does that hurt fluency practice?",
      options:["decoding eats so much energy that comprehension and smoothness collapse","it is boring","it is too short","it has no pictures"], answer:0,
      explain:"The reader is doing emergency repairs on every line. Struggle at this level teaches guessing, not fluency." },
    { id:"b10", tier:0, prompt:"The book's honest slogan about rate is —",
      options:["slow enough to be accurate, fast enough to keep meaning alive","the faster the better","always slow down","speed is all that matters"], answer:0,
      explain:"Too fast breaks accuracy; too slow lets the start of the sentence fade before the end arrives. (Chapter 1.)" },
    { id:"b11", tier:0, prompt:"What is the difference between a healthy <b>rate</b> and <b>rushing</b>?",
      options:["healthy rate is movement with control; rushing lets the eyes run ahead of the mind","there is no difference","rushing is always better for adults","healthy rate means reading word by word"], answer:0,
      explain:"A quick test after a few lines: what did that just say? If you can't tell, you were rushing." },
    { id:"b12", tier:0, prompt:"<b>Stamina</b> explains which common complaint?",
      options:["\"I can read, but I can't read for long.\"","\"I can't hear the sounds.\"","\"I don't know the alphabet.\"","\"I can't spell.\""], answer:0,
      explain:"Stamina is the endurance to stay accurate, paced and expressive across a whole page, not just a few lines." },
    { id:"b13", tier:0, prompt:"A good first step to work on accuracy is to —",
      options:["choose a short, easy-enough passage and read it aloud slowly enough to be right","time yourself on a hard chapter","read silently as fast as you can","skip the words you don't know"], answer:0,
      explain:"Then mark the missed words, repair them, and read again for smoother accuracy, not faster speed. (Chapter 1's routine.)" },

    /* ---------- SILVER (tier 1) : 13 ---------- */
    { id:"s01", tier:1, prompt:"<b>Automaticity</b> means —",
      options:["recognizing words accurately without spending conscious attention on them","reading with a machine","reading without looking","memorizing a whole book"], answer:0,
      explain:"Like tying your shoes: done right, with your attention free for something else. (Chapter 2.)" },
    { id:"s02", tier:1, prompt:"Why does slow, effortful decoding hurt comprehension even when every word is right?",
      options:["working memory fills up with decoding, so the sentence can't be held together","the reader isn't trying","the words are spelled wrong","comprehension is a separate subject"], answer:0,
      explain:"Working memory is a small notepad. When decoding fills it, there's no room left to build meaning." },
    { id:"s03", tier:1, prompt:"In 1974, LaBerge and Samuels argued that —",
      options:["attention is limited, so lower-level skills must become automatic to free it for meaning","reading is learned only by listening","speed causes comprehension","phonics is unnecessary"], answer:0,
      explain:"This is the backbone of the book's bandwidth idea. (Chapter 2.)" },
    { id:"s04", tier:1, prompt:"How does automaticity actually grow?",
      options:["through accurate repetition in meaningful context","through faster and faster drills","through guessing from pictures","through silent reading only"], answer:0,
      explain:"The brain learns patterns by meeting them accurately, again and again, in real text." },
    { id:"s05", tier:1, prompt:"\"I have to reread everything\" usually describes —",
      options:["a first reading spent on decoding instead of meaning","laziness","a vision problem every time","a memory disorder"], answer:0,
      explain:"Automaticity turns the first pass into a meaning-making event instead of a decoding chore." },
    { id:"s06", tier:1, prompt:"The book's switch from <b>word attention</b> to <b>message attention</b> happens when —",
      options:["decoding becomes cheap enough that attention can go to meaning","the reader tries harder","a timer is added","the text gets harder"], answer:0,
      explain:"It isn't virtue or motivation. It's where attention can afford to go. (Chapter 2.)" },
    { id:"s07", tier:1, prompt:"<b>Prosody</b> is —",
      options:["the music of reading: phrasing, pausing, emphasis and intonation","reading faster","a kind of poem","spelling out loud"], answer:0,
      explain:"Prosody makes print sound like language. The book calls it visible comprehension. (Chapter 3.)" },
    { id:"s08", tier:1, prompt:"Why does the book say prosody is <b>not decoration</b>?",
      options:["it shows, out loud, whether the reader understands","it is required on tests","it makes reading take longer","it only matters for actors"], answer:0,
      explain:"Stress and phrasing reveal what the brain understands. Flat, word-by-word reading often signals the meaning isn't landing." },
    { id:"s09", tier:1, prompt:"Which grouping of \"The farmer measured the grain before storing it\" keeps the meaning together?",
      options:["The farmer / measured the grain / before storing it.","The farmer measured / the grain before / storing it.","The / farmer / measured / the / grain.","The farmer measured the grain before storing it, all in one breath and racing."], answer:0,
      explain:"Each phrase is one idea. When phrasing breaks, meaning breaks. (Chapter 3.)" },
    { id:"s10", tier:1, prompt:"Someone asks, \"Who measured the grain?\" In your answer, which word gets the stress?",
      options:["farmer","measured","grain","the"], answer:0,
      explain:"You stress the word that carries the answer. Stress is meaning made audible." },
    { id:"s11", tier:1, prompt:"A yes-or-no question like \"Is the store open?\" usually —",
      options:["rises at the end","falls at the end","stays flat","has no tune at all"], answer:0,
      explain:"Statements and commands usually fall; yes-or-no questions usually rise. Intonation is part of prosody." },
    { id:"s12", tier:1, prompt:"The book's tip for practicing prosody without feeling theatrical is to —",
      options:["read as if you were explaining the sentence to a friend","read in a dramatic voice","read as fast as possible","whisper every word"], answer:0,
      explain:"Treat prosody as meaning support, not performance. You're not trying to impress anyone." },
    { id:"s13", tier:1, prompt:"Before correcting a reader's prosody, the book says to use —",
      options:["modeling: let them hear the phrasing first","a timer","a worksheet on punctuation","a grade"], answer:0,
      explain:"Prosody is often best learned the way speech is learned: by hearing it. (Chapter 3.)" },

    /* ---------- GOLD (tier 2) : 13 ---------- */
    { id:"g01", tier:2, prompt:"<b>Repeated reading</b> means —",
      options:["reading the same short passage aloud several times","reading many books once each","reading the same book every year","repeating words from a list"], answer:0,
      explain:"Short, targeted, accurate rereading lowers the price of the words. (Chapter 4.)" },
    { id:"g02", tier:2, prompt:"In 1979, S. Jay Samuels borrowed the idea of repeated reading from —",
      options:["the way musicians and athletes practice","computer programs","spelling bees","speed-reading courses"], answer:0,
      explain:"Repeat one short piece until it's smooth, then move on. New pieces start smoother over time." },
    { id:"g03", tier:2, prompt:"Repeated reading must be <b>accurate</b>, not just repeated, because —",
      options:["repeating errors practices the errors","accuracy is faster","teachers prefer it","it makes passages shorter"], answer:0,
      explain:"Every repetition is a lesson. A guessed word repeated three times is a guess practiced three times." },
    { id:"g04", tier:2, prompt:"The National Reading Panel (2000) found that guided repeated oral reading —",
      options:["helped word recognition, fluency and comprehension across many grades","only helped strong readers","had no effect","only helped spelling"], answer:0,
      explain:"Reading aloud repeatedly with feedback from a teacher, parent or peer had a significant, positive effect." },
    { id:"g05", tier:2, prompt:"Phrase-cued repeated reading is best for a reader who —",
      options:["is stuck reading word by word","reads too slowly because the text is too hard","can't hear sounds","already reads with expression"], answer:0,
      explain:"Marking phrase boundaries teaches the eye and voice to carry chunks. (Chapter 4, Variation 4.)" },
    { id:"g06", tier:2, prompt:"<b>Wide reading</b> matters because —",
      options:["it carries automaticity to new words and topics","it replaces rereading entirely","it only works with hard books","it is faster than any other method"], answer:0,
      explain:"Automaticity built on one passage has to travel. Volume at a readable level is how it travels. (Chapter 5.)" },
    { id:"g07", tier:2, prompt:"The book's caution about volume is that it helps —",
      options:["only when the text is readable","only when it's timed","only in school","only with nonfiction"], answer:0,
      explain:"Volume at frustration level is survival reading, not practice." },
    { id:"g08", tier:2, prompt:"In <b>echo reading</b> —",
      options:["a model reads a line and the learner reads the same line back","two readers read different books","the learner reads and a recording plays later","the class reads silently"], answer:0,
      explain:"The cleanest modeling tool: hear it, then say it. (Chapter 6.)" },
    { id:"g09", tier:2, prompt:"Paired reading is especially useful when —",
      options:["anxiety or stamina is fragile","the reader is already fluent","the passage is very long and hard","no partner is available"], answer:0,
      explain:"A stronger reader reads along and drops out when the learner signals, protecting the flow."},
    { id:"g10", tier:2, prompt:"The book's warning about read-alouds and text-to-speech is —",
      options:["the goal is not to replace reading with listening","they are useless","they should always be sped up","only children should use them"], answer:0,
      explain:"Listening builds vocabulary and knowledge, but the learner must still read. Use GENO as a scaffold, not a substitute." },
    { id:"g11", tier:2, prompt:"What is the main problem with <b>speed drills</b>, in Chapter 7?",
      options:["they can raise a number without building a reader","they are too easy","they take too long","they help comprehension too much"], answer:0,
      explain:"Racing produces empty speed: fast-sounding reading with fragile meaning." },
    { id:"g12", tier:2, prompt:"Why do fluency scores often flatten in the upper grades?",
      options:["the bottleneck moves to vocabulary, knowledge and complex sentences","children stop trying","the tests get easier","reading speed has no limit"], answer:0,
      explain:"A plateau in words per minute is normal. The next gains come from words and knowledge, not more speed." },
    { id:"g13", tier:2, prompt:"A reader reads 128 words in one minute and misses 6. Words correct per minute is —",
      options:["122","128","134","6"], answer:0,
      explain:"128 minus 6. A useful sign, never the goal. (Chapters 4 and 7.)" },

    /* ---------- PLATINUM (tier 3) : 13 ---------- */
    { id:"p01", tier:3, prompt:"A reader sounds smooth but can't say what the passage meant. Chapter 8 calls this —",
      options:["fluency masking a comprehension gap","proof of mastery","a speed problem","a phonics problem"], answer:0,
      explain:"A fluent-sounding reader is not always a comprehending reader. Ask: what did that just say?" },
    { id:"p02", tier:3, prompt:"When a fluent reader stalls on a technical text, the gap is often —",
      options:["vocabulary and background knowledge","decoding","eyesight","motivation"], answer:0,
      explain:"Background knowledge is the invisible scaffold that holds sentences together." },
    { id:"p03", tier:3, prompt:"The book's most important warning sign in Chapter 8 is a reader who —",
      options:["never notices confusion","rereads one sentence","asks a question","reads slowly at first"], answer:0,
      explain:"Noticing that something didn't make sense is the start of repair. A reader who never notices has no way to fix it." },
    { id:"p04", tier:3, prompt:"Chapter 9 names the most common honest cause of failed fluency teaching. It is —",
      options:["a mismatch between the reader and the text","a lazy reader","too much praise","too little homework"], answer:0,
      explain:"Text that is too hard forces survival reading; text that is too easy gives shallow practice." },
    { id:"p05", tier:3, prompt:"Why can a timer make fluency worse for some readers?",
      options:["it turns measurement into a threat and triggers anxiety","it is too quiet","it makes reading too easy","timers are always inaccurate"], answer:0,
      explain:"Separate practice from measurement. Time rarely, or not at all, until reading feels safe. (Chapter 9.)" },
    { id:"p06", tier:3, prompt:"The book's \"minimum effective dose\" for practice is —",
      options:["short, daily, and closed with meaning","two hours once a week","as long as possible on weekends","only when a test is coming"], answer:0,
      explain:"Fluency practice needs frequency more than intensity." },
    { id:"p07", tier:3, prompt:"How long is the self-directed adult program in Chapter 10?",
      options:["forty-five days","seven days","one year","ninety minutes"], answer:0,
      explain:"Long enough for real change, built in repeatable daily sessions, in three phases of fifteen days." },
    { id:"p08", tier:3, prompt:"In the Chapter 10 routine, what comes right after the first, untimed read for accuracy?",
      options:["repairing the missed words, then a second read for smoothness and phrasing","a timed test","moving to a new passage","reading silently three times"], answer:0,
      explain:"Read it right, repair, read it again for phrasing, then a calm third read and a one-sentence meaning check." },
    { id:"p09", tier:3, prompt:"The book's warning about GENO's playback speed is to avoid using it as —",
      options:["a speed drug","a model","a tutor","a way to hear phrasing"], answer:0,
      explain:"Speeding up the voice feels like progress, but speed without comprehension is exactly what the book warns against." },
    { id:"p10", tier:3, prompt:"In Chapter 11, a grade 2 reader is usually moving from —",
      options:["sounding out to blending words into phrases","phrases to essays","reading to writing","silent to oral reading"], answer:0,
      explain:"The shift across the grades: word readers, then phrase readers, then thought readers." },
    { id:"p11", tier:3, prompt:"Why does readers' theater work so well with children?",
      options:["it gives a real reason to reread: an audience and a part","it requires memorizing","it is timed","it replaces reading practice"], answer:0,
      explain:"Repetition with a purpose, prosody with a reason. (Chapter 11.)" },
    { id:"p12", tier:3, prompt:"The <b>ten-second anchor</b> is —",
      options:["one quick note of what a blocking word means in this passage","a ten-second timed read","a memory game","a way to skip hard words"], answer:0,
      explain:"It keeps the reading flowing while you install meaning, and it is the habit that carries you into vocabulary. (Chapter 12.)" },
    { id:"p13", tier:3, prompt:"The book's closing image is: fluency makes the room, and vocabulary —",
      options:["furnishes it","locks it","replaces it","empties it"], answer:0,
      explain:"Fluency makes room; vocabulary furnishes the room; comprehension builds a livable structure inside it. Next: The Words You Know, Volume 5." }
  ];

  function start() {
    window.GSUGame.init({
      gameId: "fluency-climb",
      title: "Fluency — Helix Climb",
      subtitle: "Reading at the speed of thought: smooth enough to understand.",
      themeColor: "#2B6CB0",
      footNote: "Reading Helix · Volume 4. Infinite play — your tier is saved.",
      questions: Q
    });
  }

  if (window.GSUGame) start();
  else {
    let tries = 0;
    const t = setInterval(() => {
      if (window.GSUGame) { clearInterval(t); start(); }
      else if (++tries > 50) { clearInterval(t); console.error("[GSU] engine failed to load"); }
    }, 100);
  }
})();
