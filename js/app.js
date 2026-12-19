/* OverbandIELTS — hero tools: band calculator + vocab quiz runner */
(function () {
  'use strict';

  // ----- small helpers -----
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return (root || document).querySelectorAll(sel); };
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  // ----- localStorage with graceful fallback -----
  var LS = {
    get: function (k, dflt) {
      try { var v = localStorage.getItem(k); return v == null ? dflt : JSON.parse(v); }
      catch (e) { return dflt; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }
  };

  // ----- footer year -----
  var $y = $('y'); if ($y) $y.textContent = new Date().getFullYear();

  // ---------------------------------------------------------------------
  // Mobile nav hamburger toggle
  // ---------------------------------------------------------------------
  (function () {
    var btn = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.main-nav');
    if (!btn || !nav) return;
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-locked', open);
    }
    btn.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      // Any link click inside the nav closes the drawer on mobile.
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (e.target.closest('.main-nav') || e.target.closest('.nav-toggle')) return;
      setOpen(false);
    });
  })();

  // ---------------------------------------------------------------------
  // Tool switcher (used on /tools/ — page with multiple tool tabs)
  // ---------------------------------------------------------------------
  (function () {
    var tabs = $$('.tool-tab');
    if (!tabs.length) return;
    var panels = {};
    $$('.tool-panel').forEach(function (p) { panels[p.getAttribute('data-tool')] = p; });

    function setTool(name) {
      if (!panels[name]) name = Object.keys(panels)[0];
      tabs.forEach(function (t) {
        var active = t.getAttribute('data-tool') === name;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      Object.keys(panels).forEach(function (k) { panels[k].hidden = k !== name; });
      LS.set('overband.lastTool', name);
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        setTool(t.getAttribute('data-tool'));
        // If the clicked control is a card in the tool grid (not an inline tab),
        // smooth-scroll the active tool into view below.
        if (t.classList.contains('tool-pick')) {
          var area = document.getElementById('tool-area');
          if (area) area.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    var last = LS.get('overband.lastTool', null);
    // Deep-link: /tools/?tool=listen (or #listen) jumps to that tool.
    var qp = new URLSearchParams(window.location.search);
    var qtool = qp.get('tool') || (window.location.hash || '').replace(/^#/, '');
    var want = qtool && panels[qtool] ? qtool : (last && panels[last]) ? last : Object.keys(panels)[0];
    setTool(want);
  })();

  // ---------------------------------------------------------------------
  // Band score calculator
  // ---------------------------------------------------------------------
  (function () {
    function listeningBand(raw) {
      if (raw >= 39) return 9;
      if (raw >= 37) return 8.5;
      if (raw >= 35) return 8;
      if (raw >= 32) return 7.5;
      if (raw >= 30) return 7;
      if (raw >= 26) return 6.5;
      if (raw >= 23) return 6;
      if (raw >= 18) return 5.5;
      if (raw >= 16) return 5;
      if (raw >= 13) return 4.5;
      if (raw >= 10) return 4;
      if (raw >= 8) return 3.5;
      if (raw >= 6) return 3;
      if (raw >= 4) return 2.5;
      return 0;
    }
    function readingAcademic(raw) {
      if (raw >= 39) return 9;
      if (raw >= 37) return 8.5;
      if (raw >= 35) return 8;
      if (raw >= 33) return 7.5;
      if (raw >= 30) return 7;
      if (raw >= 27) return 6.5;
      if (raw >= 23) return 6;
      if (raw >= 19) return 5.5;
      if (raw >= 15) return 5;
      if (raw >= 13) return 4.5;
      if (raw >= 10) return 4;
      if (raw >= 8) return 3.5;
      if (raw >= 6) return 3;
      if (raw >= 4) return 2.5;
      return 0;
    }
    function readingGT(raw) {
      if (raw >= 40) return 9;
      if (raw >= 39) return 8.5;
      if (raw >= 37) return 8;
      if (raw >= 36) return 7.5;
      if (raw >= 34) return 7;
      if (raw >= 32) return 6.5;
      if (raw >= 30) return 6;
      if (raw >= 27) return 5.5;
      if (raw >= 23) return 5;
      if (raw >= 19) return 4.5;
      if (raw >= 15) return 4;
      if (raw >= 12) return 3.5;
      if (raw >= 9) return 3;
      if (raw >= 6) return 2.5;
      return 0;
    }
    var roundBand = function (n) { return Math.round(n * 2) / 2; };
    var fmt = function (n) { return (Math.round(n * 10) / 10).toFixed(1); };

    var mode = 'academic';
    var $l = $('calc-l'), $r = $('calc-r'), $w = $('calc-w'), $s = $('calc-s');
    if (!$l || !$r || !$w || !$s) return;
    var $overall = $('calc-overall');
    var $lb = $('calc-lb'), $rb = $('calc-rb'), $wb = $('calc-wb'), $sb = $('calc-sb');
    var ctabs = $$('.calc-tab');

    function clampBand(n) { return roundBand(clamp(n, 0, 9)); }

    function recalc() {
      var lRaw = clamp(parseInt($l.value, 10) || 0, 0, 40);
      var rRaw = clamp(parseInt($r.value, 10) || 0, 0, 40);
      var wB = clampBand(parseFloat($w.value) || 0);
      var sB = clampBand(parseFloat($s.value) || 0);
      var lB = listeningBand(lRaw);
      var rB = mode === 'gt' ? readingGT(rRaw) : readingAcademic(rRaw);
      var overall = roundBand((lB + rB + wB + sB) / 4);
      $lb.textContent = fmt(lB);
      $rb.textContent = fmt(rB);
      $wb.textContent = fmt(wB);
      $sb.textContent = fmt(sB);
      $overall.textContent = fmt(overall);
    }

    function selectMode(m) {
      mode = m === 'gt' ? 'gt' : 'academic';
      ctabs.forEach(function (t) {
        var active = t.getAttribute('data-mode') === mode;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      recalc();
    }

    [$l, $r, $w, $s].forEach(function (el) {
      el.addEventListener('input', recalc);
      el.addEventListener('change', recalc);
    });
    ctabs.forEach(function (tab) {
      tab.addEventListener('click', function () { selectMode(tab.getAttribute('data-mode')); });
    });

    // Default to the test type from the user's saved plan, if any.
    var goal = LS.get('overband.goal', null);
    if (goal && (goal.testType === 'academic' || goal.testType === 'gt')) {
      selectMode(goal.testType);
    } else {
      recalc();
    }
  })();

  // ---------------------------------------------------------------------
  // Vocab quiz runner (uses window.OB_QUIZZES from js/quizzes.js)
  // ---------------------------------------------------------------------
  (function () {
    var quizzes = window.OB_QUIZZES || [];
    if (!quizzes.length) return;

    // State
    var completed = LS.get('overband.completedQuizzes', []);
    var saved = LS.get('overband.savedWords', []);
    var current = null;   // { quizId, qIndex, picks: [optionIdx or null], questions: [...with shuffled options] }

    // DOM
    var $picker = $('qstage-picker');
    var $live = $('qstage-live');
    var $review = $('qstage-review');
    if (!$picker || !$live || !$review) return;
    var $topicsList = $('quiz-topics');
    var $liveTopic = $('qlive-topic');
    var $liveNum = $('qlive-num');
    var $liveBar = $('qlive-bar');
    var $liveQuestion = $('qlive-question');
    var $liveOptions = $('qlive-options');
    var $reviewCorrect = $('qreview-correct');
    var $reviewList = $('qreview-list');

    function showStage(name) {
      $picker.hidden = name !== 'picker';
      $live.hidden = name !== 'live';
      $review.hidden = name !== 'review';
    }

    function isSaved(word) { return saved.indexOf(word.toLowerCase()) !== -1; }
    function markSaved(word) {
      var w = word.toLowerCase();
      if (!isSaved(w)) {
        saved.push(w);
        LS.set('overband.savedWords', saved);
      }
    }

    function renderPicker() {
      var html = '';
      quizzes.forEach(function (q) {
        var done = completed.indexOf(q.id) !== -1;
        html += ''
          + '<li class="quiz-topic' + (done ? ' is-done' : '') + '">'
          + '<button type="button" class="quiz-topic-btn" data-id="' + escapeHtml(q.id) + '">'
          + '<span class="quiz-topic-name">' + escapeHtml(q.title) + '</span>'
          + '<span class="quiz-topic-meta">' + (done ? '✓ Done · ' : '') + '7 Qs</span>'
          + '</button>'
          + '</li>';
      });
      $topicsList.innerHTML = html;
      $$('.quiz-topic-btn', $topicsList).forEach(function (b) {
        b.addEventListener('click', function () { startQuiz(b.getAttribute('data-id')); });
      });
    }

    function findQuiz(id) {
      for (var i = 0; i < quizzes.length; i++) if (quizzes[i].id === id) return quizzes[i];
      return null;
    }
    function nextQuizIdAfter(id) {
      var i = -1;
      for (var k = 0; k < quizzes.length; k++) if (quizzes[k].id === id) { i = k; break; }
      if (i === -1) return quizzes[0].id;
      return quizzes[(i + 1) % quizzes.length].id;
    }

    function startQuiz(id) {
      var q = findQuiz(id);
      if (!q) return;
      // deep-copy questions and shuffle each one's options so answer position differs each try
      var qs = q.questions.map(function (qq) {
        var opts = qq.options.map(function (o, idx) {
          return { word: o.word, correct: !!o.correct, def: o.def || '', example: o.example || '', _origIdx: idx };
        });
        shuffle(opts);
        return { sentence: qq.sentence, options: opts };
      });
      current = { quizId: id, title: q.title, questions: qs, qIndex: 0, picks: new Array(qs.length).fill(null), locked: false };
      $liveTopic.textContent = q.title;
      showStage('live');
      renderLive();
    }

    function renderLive() {
      var cur = current.questions[current.qIndex];
      $liveNum.textContent = current.qIndex + 1;
      $liveBar.style.width = (current.qIndex / current.questions.length * 100) + '%';
      $liveQuestion.textContent = cur.sentence;
      $liveOptions.innerHTML = '';
      current.locked = false;
      cur.options.forEach(function (opt, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.textContent = opt.word;
        btn.addEventListener('click', function () { pick(btn, idx); });
        $liveOptions.appendChild(btn);
      });
    }

    function pick(btn, idx) {
      if (current.locked) return;
      current.locked = true;
      current.picks[current.qIndex] = idx;
      var cur = current.questions[current.qIndex];
      var btns = $$('.quiz-option', $liveOptions);
      btns.forEach(function (b) { b.disabled = true; });
      if (cur.options[idx].correct) {
        btn.classList.add('is-correct');
      } else {
        btn.classList.add('is-wrong');
        // Highlight the right option too
        btns.forEach(function (b, i) { if (cur.options[i].correct) b.classList.add('is-correct'); });
      }
      $liveBar.style.width = ((current.qIndex + 1) / current.questions.length * 100) + '%';
      setTimeout(advance, 850);
    }

    function advance() {
      current.qIndex++;
      if (current.qIndex >= current.questions.length) { finish(); }
      else { renderLive(); }
    }

    function finish() {
      // Mark completed
      if (completed.indexOf(current.quizId) === -1) {
        completed.push(current.quizId);
        LS.set('overband.completedQuizzes', completed);
      }
      renderReview();
      showStage('review');
    }

    function renderReview() {
      var correct = 0;
      current.questions.forEach(function (q, qi) {
        var p = current.picks[qi];
        if (p != null && q.options[p].correct) correct++;
      });
      $reviewCorrect.textContent = correct + ' / ' + current.questions.length;

      var html = '';
      current.questions.forEach(function (q, qi) {
        var p = current.picks[qi];
        var qGotIt = p != null && q.options[p].correct;
        html += '<div class="qreview-q">';
        html += '<div class="qreview-q-head">';
        html += '<span class="qreview-q-num">Q' + (qi + 1) + '</span>';
        html += '<span class="qreview-q-badge ' + (qGotIt ? 'is-correct' : 'is-wrong') + '">' + (qGotIt ? 'Correct' : 'Not quite') + '</span>';
        html += '</div>';
        html += '<p class="qreview-q-sent">' + escapeHtml(q.sentence) + '</p>';
        html += '<ul class="qreview-opts">';
        q.options.forEach(function (o, oi) {
          var classes = ['qreview-opt'];
          if (o.correct) classes.push('is-correct');
          if (oi === p) classes.push('is-picked');
          if (oi === p && !o.correct) classes.push('is-wrong');
          var badge = '';
          if (o.correct && oi === p) badge = '<span class="qreview-opt-badge is-correct">Your pick ✓</span>';
          else if (o.correct) badge = '<span class="qreview-opt-badge is-correct">Correct answer</span>';
          else if (oi === p) badge = '<span class="qreview-opt-badge is-wrong">Your pick</span>';
          var savedCls = isSaved(o.word) ? ' is-saved' : '';
          var savedLabel = isSaved(o.word) ? '✓ Saved' : '＋ Save';
          html += '<li class="' + classes.join(' ') + '">';
          html += '<div class="qreview-opt-row">';
          html += '<span class="qreview-opt-word">' + escapeHtml(o.word) + '</span>';
          html += badge;
          html += '<button type="button" class="qreview-save' + savedCls + '" data-word="' + escapeHtml(o.word) + '">' + savedLabel + '</button>';
          html += '</div>';
          html += '<p class="qreview-opt-def">' + escapeHtml(o.def) + '</p>';
          if (o.example) html += '<p class="qreview-opt-ex">' + escapeHtml(o.example) + '</p>';
          html += '</li>';
        });
        html += '</ul></div>';
      });
      $reviewList.innerHTML = html;

      // Wire save buttons
      $$('.qreview-save', $reviewList).forEach(function (b) {
        b.addEventListener('click', function () {
          var w = b.getAttribute('data-word');
          markSaved(w);
          b.textContent = '✓ Saved';
          b.classList.add('is-saved');
        });
      });

      // Update picker ✓ state for next time
      renderPicker();
    }

    function goTopics() { showStage('picker'); }
    function goNextQuiz() {
      if (!current) return goTopics();
      startQuiz(nextQuizIdAfter(current.quizId));
    }

    $('qlive-back').addEventListener('click', function () {
      if (confirm('Leave this quiz? Your progress on it will be lost.')) goTopics();
    });
    $('qreview-topics').addEventListener('click', goTopics);
    $('qreview-next').addEventListener('click', goNextQuiz);

    renderPicker();
  })();

  // ---------------------------------------------------------------------
  // Exam Plan (goal setup + countdown dashboard)
  // ---------------------------------------------------------------------
  (function () {
    var $setup = $('pstage-setup');
    var $dash = $('pstage-dash');
    if (!$setup || !$dash) return;

    var $date = $('plan-date');
    var $target = $('plan-target');
    var $saveBtn = $('plan-save');
    var $editBtn = $('plan-edit');

    var $dashDays = $('pdash-days');
    var $dashDaysUnit = $('pdash-days-unit');
    var $dashTarget = $('pdash-target');
    var $dashType = $('pdash-type');
    var $dashDate = $('pdash-date');
    var $dashMin = $('pdash-minutes');
    var $dashNote = $('pdash-note');

    function todayMidnight() {
      var d = new Date();
      d.setHours(0, 0, 0, 0);
      return d;
    }
    function daysBetween(fromDate, toDateStr) {
      if (!toDateStr) return null;
      var to = new Date(toDateStr + 'T00:00:00');
      if (isNaN(to.getTime())) return null;
      var ms = to - fromDate;
      return Math.round(ms / 86400000);
    }
    function pad2(n) { return n < 10 ? '0' + n : '' + n; }
    function prettyDate(iso) {
      var d = new Date(iso + 'T00:00:00');
      if (isNaN(d.getTime())) return iso;
      var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
    }
    function recommendedMinutes(daysLeft) {
      if (daysLeft == null || daysLeft <= 0) return { min: 60, note: 'Exam day is here or past. Focus on calming review, not new material.' };
      if (daysLeft <= 7) return { min: 60, note: 'Final week. One full mock test every 2 days plus targeted drills.' };
      if (daysLeft <= 14) return { min: 45, note: 'Two weeks out. Alternate skills daily, one mock test every 3 days.' };
      if (daysLeft <= 30) return { min: 30, note: 'A month to go. Rotate through all 4 skills across the week.' };
      if (daysLeft <= 60) return { min: 25, note: 'Steady runway. Build habit, one skill deep per day.' };
      if (daysLeft <= 90) return { min: 20, note: 'Plenty of time. Small daily sessions compound well.' };
      return { min: 15, note: 'Lots of time. Focus on habit first, intensity later.' };
    }

    function showSetup() { $setup.hidden = false; $dash.hidden = true; }
    function showDash() { $setup.hidden = true; $dash.hidden = false; }

    function renderFromGoal(goal) {
      if (!goal) { showSetup(); return; }
      var daysLeft = daysBetween(todayMidnight(), goal.examDate);
      if (daysLeft == null) { showSetup(); return; }

      var absDays = Math.abs(daysLeft);
      $dashDays.textContent = absDays;
      $dashDaysUnit.textContent = daysLeft > 0 ? (daysLeft === 1 ? 'day to go' : 'days to go')
                                               : daysLeft === 0 ? 'exam is today' : (absDays === 1 ? 'day ago' : 'days ago');
      $dashTarget.textContent = Number(goal.targetBand).toFixed(1);
      $dashType.textContent = goal.testType === 'gt' ? 'General Training' : 'Academic';
      $dashDate.textContent = prettyDate(goal.examDate);

      var rec = recommendedMinutes(daysLeft);
      $dashMin.textContent = rec.min;
      $dashNote.textContent = rec.note;
      showDash();
    }

    function loadGoal() { return LS.get('overband.goal', null); }

    function save() {
      var dateVal = $date.value;
      var targetVal = parseFloat($target.value);
      var typeRadio = document.querySelector('input[name="plan-type"]:checked');
      var typeVal = typeRadio ? typeRadio.value : 'academic';
      if (!dateVal) { $date.focus(); return; }
      if (isNaN(targetVal)) { $target.focus(); return; }
      var goal = { examDate: dateVal, targetBand: targetVal, testType: typeVal, setAt: Date.now() };
      LS.set('overband.goal', goal);
      renderFromGoal(goal);
    }

    function startEdit() {
      var g = loadGoal();
      if (g) {
        $date.value = g.examDate;
        $target.value = Number(g.targetBand).toFixed(1);
        var radio = document.querySelector('input[name="plan-type"][value="' + g.testType + '"]');
        if (radio) radio.checked = true;
      }
      showSetup();
    }

    // Set min date for the picker to today so past dates can't be chosen on first run.
    (function initDateMin() {
      var d = new Date();
      $date.min = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    })();

    $saveBtn.addEventListener('click', save);
    $editBtn.addEventListener('click', startEdit);

    renderFromGoal(loadGoal());
  })();

  // ---------------------------------------------------------------------
  // Paraphrase drill (uses window.OB_PARAPHRASE)
  // ---------------------------------------------------------------------
  (function () {
    var samples = window.OB_PARAPHRASE || [];
    if (!samples.length) return;
    var $og = $('pp-original');
    var $syn = $('pp-syn');
    var $voice = $('pp-voice');
    var $nom = $('pp-nom');
    var $nextBtn = $('pp-next');
    if (!$og || !$nextBtn) return;

    var order = shuffleCopy(samples.map(function (_, i) { return i; }));
    var pos = 0;

    function shuffleCopy(arr) {
      var copy = arr.slice();
      for (var i = copy.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = copy[i]; copy[i] = copy[j]; copy[j] = t;
      }
      return copy;
    }

    function render() {
      var s = samples[order[pos]];
      $og.textContent = s.original;
      $syn.textContent = s.synonym;
      $voice.textContent = s.voice;
      $nom.textContent = s.nominal;
    }
    function next() {
      pos = (pos + 1) % order.length;
      if (pos === 0) order = shuffleCopy(samples.map(function (_, i) { return i; }));
      render();
    }
    $nextBtn.addEventListener('click', next);
    render();
  })();

  // ---------------------------------------------------------------------
  // Learn section tabs (The exam in 60 seconds / How you'll study)
  // ---------------------------------------------------------------------
  (function () {
    var tabs = $$('.learn-tab');
    if (!tabs.length) return;
    var panels = $$('.learn-panel');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var key = t.getAttribute('data-learn');
        tabs.forEach(function (tt) {
          var active = tt === t;
          tt.classList.toggle('is-active', active);
          tt.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-learn') !== key; });
      });
    });
  })();

  // ---------------------------------------------------------------------
  // Listening sample (TTS player + 4 IELTS Parts + MCQ + transcript)
  // ---------------------------------------------------------------------
  (function () {
    var parts = window.OB_LISTENING || [];
    if (!parts.length) return;
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      var warn = $('listen-status');
      if (warn) warn.textContent = 'Your browser doesn\u2019t support text-to-speech. Try the latest Chrome, Edge or Safari.';
      return;
    }

    var state = {
      partIdx: 0,
      rate: 1,
      isPlaying: false,
      picks: [],
      voices: { main: null, alt: null, third: null }
    };

    var $partName = $('listen-part-name');
    var $partDesc = $('listen-part-desc');
    var $playBtn = $('listen-play');
    if (!$playBtn) return;
    var $playLabel = $('listen-play-label');
    var $playIcon = $playBtn.querySelector('.listen-play-icon-play');
    var $pauseIcon = $playBtn.querySelector('.listen-play-icon-pause');
    var $replayBtn = $('listen-replay');
    var $status = $('listen-status');
    var $questions = $('listen-questions');
    var $submitBtn = $('listen-submit');
    var $transcriptBtn = $('listen-transcript-btn');
    var $transcript = $('listen-transcript');
    var $result = $('listen-result');
    var $resultScore = $('listen-result-score');
    var partTabs = $$('.listen-part');
    var speedBtns = $$('.listen-speed');

    function synth() { return window.speechSynthesis; }

    function pickVoices() {
      var all = synth().getVoices();
      if (!all || !all.length) return;
      // Prefer English voices. Try to pick 3 that sound different for the 3 possible speakers.
      var en = all.filter(function (v) { return /^en(-|_|$)/i.test(v.lang); });
      var pool = en.length ? en : all;
      state.voices.main = pool[0] || null;
      state.voices.alt  = pool[1 % pool.length] || state.voices.main;
      state.voices.third = pool[2 % pool.length] || state.voices.alt;
    }
    // Voice list may load asynchronously in Chrome.
    pickVoices();
    if (synth().onvoiceschanged !== undefined) {
      synth().addEventListener('voiceschanged', pickVoices);
    }

    function voiceForSpeaker(speakerName, speakersList) {
      var idx = speakersList.indexOf(speakerName);
      if (idx <= 0) return state.voices.main;
      if (idx === 1) return state.voices.alt;
      return state.voices.third;
    }

    function stopPlayback() {
      try { synth().cancel(); } catch (e) {}
      state.isPlaying = false;
      setPlayButton(false);
      $status.textContent = 'Stopped. Press Play to start over.';
    }

    function setPlayButton(playing) {
      $playIcon.hidden = !!playing;
      $pauseIcon.hidden = !playing;
      $playLabel.textContent = playing ? 'Pause' : 'Play';
      $playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    }

    function playFromStart() {
      var part = parts[state.partIdx];
      stopPlayback();
      var remaining = part.dialogue.slice();
      var total = remaining.length;
      state.isPlaying = true;
      setPlayButton(true);
      $status.textContent = 'Playing \u2014 line 1 of ' + total + '.';
      remaining.forEach(function (line, i) {
        var u = new SpeechSynthesisUtterance(line.text);
        u.rate = state.rate;
        u.pitch = 1;
        var voice = voiceForSpeaker(line.speaker, part.speakers);
        if (voice) { u.voice = voice; u.lang = voice.lang || 'en-US'; }
        else { u.lang = 'en-US'; }
        u.onstart = function () { $status.textContent = 'Playing \u2014 line ' + (i + 1) + ' of ' + total + '.'; };
        if (i === remaining.length - 1) {
          u.onend = function () {
            state.isPlaying = false;
            setPlayButton(false);
            $status.textContent = 'Finished. Answer the questions and press Check.';
          };
        }
        synth().speak(u);
      });
    }

    function togglePlayPause() {
      if (!state.isPlaying) { playFromStart(); return; }
      if (synth().paused) { synth().resume(); $status.textContent = 'Resumed.'; setPlayButton(true); }
      else { synth().pause(); $status.textContent = 'Paused.'; setPlayButton(false); }
    }

    function renderQuestions() {
      var part = parts[state.partIdx];
      state.picks = new Array(part.questions.length).fill(null);
      var html = '';
      part.questions.forEach(function (q, qi) {
        html += '<li class="listen-q" data-qi="' + qi + '">';
        html += '<p class="listen-q-text">' + escapeHtml(q.q) + '</p>';
        html += '<div class="listen-q-opts">';
        q.options.forEach(function (opt, oi) {
          var id = 'lq' + state.partIdx + '_' + qi + '_' + oi;
          html += '<label class="listen-q-opt" for="' + id + '">';
          html += '<input type="radio" name="lq' + state.partIdx + '_' + qi + '" value="' + oi + '" id="' + id + '">';
          html += '<span>' + escapeHtml(opt) + '</span>';
          html += '</label>';
        });
        html += '</div>';
        html += '</li>';
      });
      $questions.innerHTML = html;
      $$('.listen-q-opt input', $questions).forEach(function (inp) {
        inp.addEventListener('change', function () {
          var qi = parseInt(inp.closest('.listen-q').getAttribute('data-qi'), 10);
          state.picks[qi] = parseInt(inp.value, 10);
        });
      });
    }

    function renderTranscript() {
      var part = parts[state.partIdx];
      var html = '';
      part.dialogue.forEach(function (line) {
        html += '<p class="listen-tr-line">';
        if (part.speakers.length > 1) {
          html += '<strong class="listen-tr-sp">' + escapeHtml(line.speaker) + ':</strong> ';
        }
        html += escapeHtml(line.text);
        html += '</p>';
      });
      $transcript.innerHTML = html;
    }

    function showPart(idx) {
      state.partIdx = idx;
      stopPlayback();
      var part = parts[idx];
      $partName.textContent = 'Part ' + part.partNum + ' \u2014 ' + part.partName;
      $partDesc.textContent = part.desc;
      $status.textContent = 'Press Play to start.';
      renderQuestions();
      renderTranscript();
      $transcript.hidden = true;
      $transcriptBtn.textContent = 'Show transcript';
      $transcriptBtn.setAttribute('aria-expanded', 'false');
      $result.hidden = true;
      partTabs.forEach(function (t) {
        var active = parseInt(t.getAttribute('data-part'), 10) === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    function submit() {
      var part = parts[state.partIdx];
      var correct = 0;
      state.picks.forEach(function (p, qi) {
        if (p != null && p === part.questions[qi].answer) correct++;
      });
      $resultScore.textContent = correct + ' / ' + part.questions.length;
      $result.hidden = false;
      // Mark each option visually
      $$('.listen-q', $questions).forEach(function (q, qi) {
        var ans = part.questions[qi].answer;
        var pick = state.picks[qi];
        $$('.listen-q-opt', q).forEach(function (opt, oi) {
          opt.classList.remove('is-correct', 'is-wrong', 'is-picked');
          if (oi === ans) opt.classList.add('is-correct');
          if (oi === pick && pick !== ans) opt.classList.add('is-wrong');
          if (oi === pick) opt.classList.add('is-picked');
        });
      });
      // Nudge transcript open after checking
      if ($transcript.hidden) {
        $transcript.hidden = false;
        $transcriptBtn.textContent = 'Hide transcript';
        $transcriptBtn.setAttribute('aria-expanded', 'true');
      }
    }

    // Wire events
    partTabs.forEach(function (t) {
      t.addEventListener('click', function () { showPart(parseInt(t.getAttribute('data-part'), 10)); });
    });
    speedBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.rate = parseFloat(b.getAttribute('data-rate')) || 1;
        speedBtns.forEach(function (bb) { bb.classList.toggle('is-active', bb === b); });
        if (state.isPlaying) playFromStart();
      });
    });
    $playBtn.addEventListener('click', togglePlayPause);
    $replayBtn.addEventListener('click', playFromStart);
    $submitBtn.addEventListener('click', submit);
    $transcriptBtn.addEventListener('click', function () {
      var hidden = $transcript.hidden;
      $transcript.hidden = !hidden;
      $transcriptBtn.textContent = hidden ? 'Hide transcript' : 'Show transcript';
      $transcriptBtn.setAttribute('aria-expanded', hidden ? 'true' : 'false');
    });

    // Stop TTS when the tab is hidden or user switches tools.
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && state.isPlaying) stopPlayback();
    });
    $$('.tool-tab').forEach(function (t) {
      t.addEventListener('click', function () {
        if (t.getAttribute('data-tool') !== 'listen' && state.isPlaying) stopPlayback();
      });
    });

    showPart(0);
  })();
})();
