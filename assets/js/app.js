/* =========================================================================
   Logique du calendrier — inutile de toucher ici (tout se règle dans config.js)
   ========================================================================= */
(function () {
  "use strict";

  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mode test : ?all ouvre toutes les cases (pour vérifier le rendu avant le jour J) */
  var TEST_ALL = /[?&]all\b/.test(window.location.search);

  /* ---------- Utilitaires ---------- */
  function parseDate(str) {
    var p = str.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function key(date) {
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + d;
  }
  function startOfDay(date) {
    var d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function fmt(date, opts) {
    return new Intl.DateTimeFormat("fr-FR", opts).format(date);
  }
  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ---------- Réglages & stockage ---------- */
  var STORAGE_KEY = "anniv-" + CONFIG.birthday + "-opened";
  var opened = load();

  function load() {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")); }
    catch (e) { return new Set(); }
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(opened))); }
    catch (e) {}
  }

  // Reset invisible : ajoute ?reset à la fin de l'adresse pour tout recommencer.
  if (new URLSearchParams(location.search).has("reset")) {
    opened = new Set();
    save();
    try { localStorage.removeItem("anniv-" + CONFIG.birthday + "unlocked"); } catch (e) {}
    history.replaceState({}, "", location.pathname);
  }

  // Mode aperçu/capture : ?shot affiche tout instantanément (sans animation).
  if (new URLSearchParams(location.search).has("shot")) {
    document.body.classList.add("no-anim");
  }

  /* ---------- Génération des cases (un par jour) ---------- */
  var start = parseDate(CONFIG.startDate);
  var end = parseDate(CONFIG.birthday);
  var birthday = startOfDay(end);

  var boxes = [];
  (function () {
    var cur = new Date(start);
    var i = 1;
    while (cur <= end) {
      boxes.push({
        index: i,
        date: new Date(cur),
        key: key(cur),
        isBirthday: key(cur) === key(end),
      });
      cur.setDate(cur.getDate() + 1);
      i++;
    }
  })();
  var total = boxes.length;

  function messageFor(box) {
    if (MESSAGES[box.key]) return MESSAGES[box.key];
    return PLACEHOLDER_MESSAGES[(box.index - 1) % PLACEHOLDER_MESSAGES.length];
  }
  function photoFor(box) {
    return PHOTOS[box.key] || CONFIG.photoFolder + "/" + box.key + ".jpg";
  }

  /* ---------- En-tête ---------- */
  $("#sisterName").textContent = CONFIG.sisterName;
  $("#subtitle").textContent = CONFIG.age
    ? "Une case à ouvrir chaque jour, jusqu'à tes " + CONFIG.age + " ans ✨"
    : "Une case à ouvrir chaque jour, jusqu'au " +
      fmt(birthday, { day: "numeric", month: "long" }) + ".";
  $("#signature").textContent = "Pour toi 💗 — " + CONFIG.yourName;
  $("#loveLine").textContent = CONFIG.yourName + " 💗";

  /* ---------- Compte à rebours ---------- */
  function renderCountdown() {
    var el = $("#countdown");
    var now = new Date();
    if (now >= birthday) {
      el.innerHTML =
        '<div class="countdown__done">🎉 ' +
        (CONFIG.age
          ? "Joyeux " + CONFIG.age + " ans, " + CONFIG.sisterName + " !"
          : "C\u2019est ton anniversaire aujourd\u2019hui !") +
        " 🎂</div>";
      return;
    }
    var diff = birthday - now;
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins = Math.floor((diff % 3600000) / 60000);
    var secs = Math.floor((diff % 60000) / 1000);
    function unit(v, label) {
      return (
        '<div class="countdown__unit"><span>' + String(v).padStart(2, "0") +
        "</span><small>" + label + "</small></div>"
      );
    }
    el.innerHTML =
      unit(days, "jours") +
      '<div class="countdown__sep">:</div>' +
      unit(hours, "heures") +
      '<div class="countdown__sep">:</div>' +
      unit(mins, "min") +
      '<div class="countdown__sep">:</div>' +
      unit(secs, "sec");
  }

  /* ---------- Progression ---------- */
  function renderProgress() {
    var count = boxes.filter(function (b) { return opened.has(b.key); }).length;
    $("#progressLabel").textContent =
      "Tu as ouvert " + count + " case" + (count > 1 ? "s" : "") + " sur " + total;
    $("#progressFill").style.width = (count / total) * 100 + "%";
  }

  /* ---------- Grille des cases ---------- */
  function renderGrid() {
    var today = startOfDay(new Date());
    var html = boxes
      .map(function (box) {
        var isLocked = !TEST_ALL && box.date > today;
        var isOpened = opened.has(box.key);
        var state = isLocked ? "is-locked" : isOpened ? "is-opened" : "is-ready";
        var icon = box.isBirthday ? "🎂" : isLocked ? "🔒" : isOpened ? "💌" : "🎁";
        var hint = "";
        if (box.isBirthday)
          hint = '<span class="cell__hint cell__hint--bday">' +
            (CONFIG.age ? "Tes " + CONFIG.age + " ans !" : "Le grand jour !") + "</span>";
        else if (!isLocked && !isOpened) hint = '<span class="cell__hint">Ouvre-moi</span>';

        return (
          '<button class="cell ' + state + (box.isBirthday ? " cell--birthday" : "") +
          '" data-key="' + box.key + '"' +
          (isLocked ? ' aria-disabled="true"' : "") + '>' +
            '<span class="cell__num">' + String(box.index).padStart(2, "0") + "</span>" +
            '<span class="cell__icon">' + icon + "</span>" +
            '<span class="cell__date">' + fmt(box.date, { day: "numeric", month: "short" }) + "</span>" +
            hint +
          "</button>"
        );
      })
      .join("");
    $("#grid").innerHTML = html;
    revealOnScroll();
    attachTilt();
  }

  function refreshCell(box) {
    var cell = $('.cell[data-key="' + box.key + '"]');
    if (!cell) return;
    var isOpened = opened.has(box.key);
    cell.classList.remove("is-ready", "is-opened");
    cell.classList.add(isOpened ? "is-opened" : "is-ready");
    if (isOpened && !box.isBirthday) {
      var ic = $(".cell__icon", cell);
      if (ic) ic.textContent = "💌";
      var h = $(".cell__hint", cell);
      if (h) h.remove();
    }
  }

  /* ---------- Apparition au défilement ---------- */
  function revealOnScroll() {
    var cells = Array.prototype.slice.call(document.querySelectorAll(".cell"));
    if (reduceMotion || !("IntersectionObserver" in window)) {
      cells.forEach(function (c) { c.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cells.forEach(function (c) { io.observe(c); });
    // Filet de sécurité : aucune case ne doit rester invisible.
    setTimeout(function () {
      cells.forEach(function (c) { c.classList.add("is-visible"); });
    }, 1200);
  }

  /* ---------- Effet 3D au survol (souris uniquement) ---------- */
  function attachTilt() {
    if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
    document.querySelectorAll(".cell").forEach(function (cell) {
      cell.addEventListener("mousemove", function (e) {
        var r = cell.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        cell.style.transform =
          "rotateX(" + (-py * 10) + "deg) rotateY(" + (px * 12) + "deg) translateY(-4px) scale(1.03)";
      });
      cell.addEventListener("mouseleave", function () {
        cell.style.transform = "";
      });
    });
  }

  /* ---------- Fenêtre (modal) ---------- */
  var currentModalBox = null;
  function openModal(box) {
    currentModalBox = box;
    var dateLong = fmt(box.date, { day: "numeric", month: "long", year: "numeric" });
    $("#modalDate").textContent = box.isBirthday
      ? "🎂 " + dateLong + " — " +
        (CONFIG.age ? "Joyeux " + CONFIG.age + " ans !" : "Joyeux anniversaire !")
      : dateLong;
    $("#modalMessage").textContent = messageFor(box);
    $("#modalSign").textContent = "— " + CONFIG.yourName;

    var wrap = $("#modalPhoto");
    wrap.innerHTML =
      '<div class="ph"><span>' + (box.isBirthday ? "🎂" : "📷") +
      "</span><small>Photo à venir</small></div>";
    var img = new Image();
    img.className = "modal__img";
    img.alt = "Photo du " + dateLong;
    img.onload = function () { wrap.innerHTML = ""; wrap.appendChild(img); };
    img.src = photoFor(box);

    /* Jour J : message caché dans une enveloppe qui apparaît au clic */
    envReset(box);
    if (box.isBirthday) {
      var msg = $("#modalMessage");
      msg.textContent = "💌 Clique sur l'image ou sur ce message…";
      msg.classList.add("is-teaser");
      $("#modalSign").textContent = "";
    }

    var modal = $("#modal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $(".modal__close", modal).focus();
  }

  /* ---------- Enveloppe du jour J ---------- */
  /* Boîte à musique : « Joyeux anniversaire » en version music-box (sans fichier) */
  var musicCtx = null;
  var NOTE_FREQ = { G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  var MELODY = [
    ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
    ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
    ["G4", 0.75], ["G4", 0.25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 1],
    ["F5", 0.75], ["F5", 0.25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2],
  ];
  var BEAT = 0.42; /* secondes par temps */

  function musicNote(freq, t, dur) {
    var osc = musicCtx.createOscillator();
    var g = musicCtx.createGain();
    osc.type = "triangle"; /* timbre doux, genre carillon */
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.6);
    osc.connect(g);
    g.connect(musicCtx.destination);
    osc.start(t);
    osc.stop(t + dur * 1.7);
  }
  function playMusicBox() {
    try {
      if (!musicCtx) musicCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (musicCtx.state === "suspended") musicCtx.resume();
      var t = musicCtx.currentTime + 0.08;
      MELODY.forEach(function (n) {
        musicNote(NOTE_FREQ[n[0]], t, n[1] * BEAT);
        t += n[1] * BEAT;
      });
    } catch (e) { /* si le téléphone refuse le son, le site marche quand même */ }
  }
  function stopMusicBox() {
    if (musicCtx) {
      try { musicCtx.close(); } catch (e) {}
      musicCtx = null;
    }
  }

  function envReset(box) {
    $("#envLayer").classList.remove("is-shown", "is-opening");
    $("#modalMessage").classList.remove("is-teaser");
    $("#modalMessage").textContent = messageFor(box);
    $("#modalSign").textContent = "— " + CONFIG.yourName;
  }
  // Clic sur l'image ou le message « teaser » → l'enveloppe apparaît
  function envShow() {
    var box = currentModalBox;
    if (!box || !box.isBirthday) return;
    if ($("#modalMessage").classList.contains("is-teaser")) {
      $("#envLayer").classList.add("is-shown");
    }
  }
  // Clic sur l'enveloppe → elle s'ouvre, puis le vrai message apparaît
  function envOpen() {
    var layer = $("#envLayer");
    if (!layer.classList.contains("is-shown") || layer.classList.contains("is-opening")) return;
    layer.classList.add("is-opening");
    playMusicBox(); /* la mélodie part avec l'ouverture du rabat */
    setTimeout(function () {
      envReset(currentModalBox);
      layer.classList.remove("is-shown", "is-opening");
      if (!reduceMotion) {
        confetti(window.innerWidth / 2, window.innerHeight / 2);
        setTimeout(function () { confetti(window.innerWidth * 0.3, window.innerHeight * 0.4); }, 350);
        setTimeout(function () { confetti(window.innerWidth * 0.7, window.innerHeight * 0.4); }, 700);
      }
    }, 1900);
  }
  function closeModal() {
    stopMusicBox();
    $("#envLayer").classList.remove("is-shown", "is-opening");
    if (currentModalBox) envReset(currentModalBox);
    var modal = $("#modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  /* ---------- Interactions ---------- */
  $("#grid").addEventListener("click", function (e) {
    var cell = e.target.closest(".cell");
    if (!cell) return;
    var box = boxes.find(function (b) { return b.key === cell.dataset.key; });
    if (!box) return;
    var today = startOfDay(new Date());

    if (!TEST_ALL && box.date > today) {
      cell.classList.remove("shake");
      void cell.offsetWidth;
      cell.classList.add("shake");
      toast("Ouvre-moi le " + fmt(box.date, { day: "numeric", month: "long" }) + " 😉");
      return;
    }

    if (!opened.has(box.key)) {
      opened.add(box.key);
      save();
      refreshCell(box);
      renderProgress();
      var r = cell.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2);
    }
    openModal(box);
  });

  $("#modal").addEventListener("click", function (e) {
    // Jour J : clic sur l'image ou le message teaser → l'enveloppe apparaît
    if (e.target.closest("#modalPhoto") || e.target.closest("#modalMessage")) {
      envShow();
      return;
    }
    // Clic sur l'enveloppe → elle s'ouvre
    if (e.target.closest("#envelope")) {
      envOpen();
      return;
    }
    if (e.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 2200);
  }

  /* ---------- Confettis (argent · rose · blanc) ---------- */
  var CONFETTI_COLORS = ["#ffffff", "#d7deef", "#aab6d4", "#ff7eb0", "#ffb1d0", "#f4568f"];
  function confetti(x, y) {
    if (reduceMotion) return;
    var glyphs = ["💗", "✨", "💖", "🎀", "💫"];
    for (var i = 0; i < 26; i++) {
      var ang = Math.random() * Math.PI * 2;
      var dist = 60 + Math.random() * 140;
      var dx = Math.cos(ang) * dist;
      var dy = Math.sin(ang) * dist - 50;
      var el;
      if (i % 4 === 0) {
        el = document.createElement("span");
        el.className = "confetti glyph";
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      } else {
        el = document.createElement("span");
        el.className = "confetti dot";
        el.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      }
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.setProperty("--dx", dx + "px");
      el.style.setProperty("--dy", dy + "px");
      document.body.appendChild(el);
      (function (node) { setTimeout(function () { node.remove(); }, 1150); })(el);
    }
  }

  /* ---------- Décor : ciel étoilé ---------- */
  function buildStars() {
    var wrap = $("#stars");
    var n = reduceMotion ? 0 : 70;
    for (var i = 0; i < n; i++) {
      var s = document.createElement("span");
      s.className = "star";
      var size = rand(1, 3);
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = rand(0, 100) + "%";
      s.style.top = rand(0, 100) + "%";
      s.style.animationDuration = rand(2.5, 7) + "s";
      s.style.animationDelay = rand(0, 6) + "s";
      wrap.appendChild(s);
    }
  }

  /* ---------- Décor : étoiles filantes ---------- */
  function shootingStar() {
    if (reduceMotion) return;
    var s = document.createElement("span");
    s.className = "shooting-star";
    s.style.left = rand(5, 70) + "%";
    s.style.top = rand(5, 40) + "%";
    var angle = rand(15, 35);
    s.style.setProperty("--angle", angle + "deg");
    s.style.setProperty("--tx", rand(200, 420) + "px");
    s.style.setProperty("--ty", rand(120, 260) + "px");
    document.body.appendChild(s);
    setTimeout(function () { s.remove(); }, 1200);
  }
  function scheduleShootingStars() {
    if (reduceMotion) return;
    (function loop() {
      setTimeout(function () { shootingStar(); loop(); }, rand(3500, 8000));
    })();
  }

  /* ---------- Décor : cœurs & étincelles qui montent ---------- */
  var FLOATER_GLYPHS = ["💗", "💙", "✨", "💕", "💫", "🎀"];
  function floater() {
    if (reduceMotion) return;
    var f = document.createElement("span");
    f.className = "floater";
    f.textContent = FLOATER_GLYPHS[Math.floor(Math.random() * FLOATER_GLYPHS.length)];
    f.style.left = rand(2, 96) + "%";
    f.style.fontSize = rand(12, 24) + "px";
    f.style.animationDuration = rand(9, 16) + "s";
    $("#floaters").appendChild(f);
    setTimeout(function () { f.remove(); }, 16000);
  }
  function scheduleFloaters() {
    if (reduceMotion) return;
    (function loop() {
      setTimeout(function () { floater(); loop(); }, rand(1800, 4200));
    })();
  }

  /* ---------- Jour J : des gâteaux qui montent en fond ---------- */
  var CAKE_GLYPHS = ["🎂", "🍰", "🧁"];
  function cakeFloater() {
    if (reduceMotion) return;
    var f = document.createElement("span");
    f.className = "floater";
    f.textContent = CAKE_GLYPHS[Math.floor(Math.random() * CAKE_GLYPHS.length)];
    f.style.left = rand(2, 94) + "%";
    f.style.fontSize = rand(22, 40) + "px";
    f.style.animationDuration = rand(8, 14) + "s";
    $("#floaters").appendChild(f);
    setTimeout(function () { f.remove(); }, 16000);
  }
  function scheduleCakes() {
    (function loop() {
      setTimeout(function () { cakeFloater(); loop(); }, rand(700, 1800));
    })();
  }

  /* ---------- Barrière mot de passe (empreinte SHA-256, jamais en clair) ---------- */
  var GATE_KEY = "anniv-" + CONFIG.birthday + "unlocked";
  function sha256Hex(str) {
    var data = new TextEncoder().encode(str);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }
  function gateInit() {
    if (!CONFIG.passwordHash) { gateHide(); return; } // pas de mot de passe → on enlève la barrière
    var unlocked = false;
    try { unlocked = localStorage.getItem(GATE_KEY) === "1"; } catch (e) {}
    if (unlocked) { gateHide(); return; }
    document.body.classList.add("gate-locked");
    var form = $("#gateForm");
    var input = $("#gateInput");
    var error = $("#gateError");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sha256Hex((input.value || "").trim()).then(function (hex) {
        if (hex === CONFIG.passwordHash) {
          try { localStorage.setItem(GATE_KEY, "1"); } catch (e2) {}
          gateHide();
          toast("Bienvenue Lulu 💗");
        } else {
          error.classList.remove("is-show");
          void error.offsetWidth;
          error.classList.add("is-show");
          input.select();
        }
      });
    });
  }
  function gateHide() {
    var g = $("#gate");
    if (g) g.classList.add("is-hidden");
    document.body.classList.remove("gate-locked");
  }

  /* ---------- Démarrage ---------- */
  gateInit();
  renderCountdown();
  setInterval(renderCountdown, 1000);
  renderProgress();
  renderGrid();
  buildStars();
  scheduleShootingStars();
  scheduleFloaters();
  setTimeout(shootingStar, 1500);

  if (startOfDay(new Date()) >= birthday) {
    document.body.classList.add("is-birthday");
    scheduleCakes(); /* le 20 janvier : la pluie de gâteaux */
    setTimeout(function () { confetti(window.innerWidth / 2, window.innerHeight / 3); }, 600);
    setTimeout(function () { confetti(window.innerWidth * 0.25, window.innerHeight / 2); }, 1100);
    setTimeout(function () { confetti(window.innerWidth * 0.75, window.innerHeight / 2); }, 1600);
  }
  if (TEST_ALL) scheduleCakes(); /* en mode test, on prévisualle déjà le jour J */
})();