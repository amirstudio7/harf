/* HARF - the setting room and the index. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var LS = {
    get: function (k, d) {
      try { var v = localStorage.getItem("harf." + k); return v === null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem("harf." + k, JSON.stringify(v)); } catch (e) {} }
  };

  var WEIGHTS = [300, 400, 500, 600, 700, 800, 900];

  var state = {
    lang: LS.get("lang", "ar"),
    line: LS.get("line", SENTENCES[0]),
    size: LS.get("size", 54),
    weight: LS.get("weight", 400),
    digits: LS.get("digits", null),
    ruler: LS.get("ruler", false),
    use: "all",
    wFilter: "all"
  };

  function C() { return COPY[state.lang]; }
  function digitMode() { return state.digits || (state.lang === "ar" ? "ar" : "lat"); }
  function num(n) {
    var s = String(n);
    if (digitMode() !== "ar") return s;
    return s.replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function toDigits(text) {
    if (digitMode() === "ar") {
      return text.replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
    }
    return text
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  function nearestWeight(face, want) {
    var best = face.weights[0], bestD = Infinity;
    face.weights.forEach(function (w) {
      var d = Math.abs(w - want);
      if (d < bestD || (d === bestD && w < best)) { best = w; bestD = d; }
    });
    return best;
  }
  function hasWeight(face, w) {
    if (face.weights.indexOf(w) >= 0) return true;
    if (face.variable) {
      return w >= Math.min.apply(null, face.weights) && w <= Math.max.apply(null, face.weights);
    }
    return false;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function faceFamily(face) { return '"' + face.lat + '", serif'; }

  /* ---------- specimens ---------- */

  function renderSpecimens() {
    var box = document.getElementById("specimens");
    box.textContent = "";
    box.classList.toggle("ruler", !!state.ruler);
    var line = (state.line || "").trim() || C().setting.placeholder;

    FACES.forEach(function (face) {
      var used = nearestWeight(face, state.weight);
      var row = el("article", "row");
      row.setAttribute("data-face", face.slug);

      var meta = el("div", "row-meta");
      var name = el("span", "row-name", face.ar);
      name.dir = "rtl"; name.lang = "ar"; name.style.fontFamily = faceFamily(face);
      meta.appendChild(name);
      meta.appendChild(el("span", "row-lat", face.lat));

      var w = el("span", "row-w", num(used) + (used !== state.weight ? " ≈" : ""));
      w.title = used !== state.weight ? C().setting.nearest : C().setting.exact;
      meta.appendChild(w);

      var p = el("p", "row-line", toDigits(line));
      p.dir = "rtl"; p.lang = "ar";
      p.style.fontFamily = faceFamily(face);
      p.style.fontWeight = String(used);
      p.style.setProperty("--sz", "min(" + state.size + "px, 17vw)");
      p.style.setProperty("--lh", String(face.lh));

      row.appendChild(meta);
      row.appendChild(p);
      box.appendChild(row);
    });
  }

  /* ---------- index ---------- */

  function renderIndex() {
    var list = document.getElementById("faces");
    list.textContent = "";
    var shown = FACES.filter(function (f) {
      var okUse = state.use === "all" || f.use.indexOf(state.use) >= 0;
      var okW = state.wFilter === "all" || hasWeight(f, +state.wFilter);
      return okUse && okW;
    });

    if (!shown.length) {
      list.appendChild(el("li", "empty", C().index.empty));
      return;
    }

    shown.forEach(function (face) {
      var li = el("li", "face");
      var a = el("a");
      a.href = "sheet.html?f=" + face.slug;

      var name = el("span", "face-name", face.ar);
      name.dir = "rtl"; name.lang = "ar"; name.style.fontFamily = faceFamily(face);

      var meta = el("span", "face-meta");
      var lat = el("span", "fl", face.lat);
      lat.dir = "ltr";
      meta.appendChild(lat);
      var bits = [CLASSES[face.cls][state.lang]];
      bits.push(face.weights.map(num).join(" · "));
      if (face.variable) bits.push(C().index.variable);
      meta.appendChild(el("span", null, bits.join(" — ")));

      var go = el("span", "face-go", C().index.plate + (state.lang === "ar" ? " ←" : " →"));
      meta.appendChild(go);

      a.appendChild(name); a.appendChild(meta);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /* ---------- controls ---------- */

  function segButtons(host, items, isOn, onPick) {
    host.textContent = "";
    items.forEach(function (it) {
      var b = el("button", null, it.label);
      b.type = "button";
      b.setAttribute("aria-pressed", isOn(it.value) ? "true" : "false");
      if (it.title) b.title = it.title;
      b.addEventListener("click", function () { onPick(it.value); });
      host.appendChild(b);
    });
  }

  function renderControls() {
    segButtons(document.getElementById("weight"),
      WEIGHTS.map(function (w) { return { value: w, label: num(w), title: C().weights[w] }; }),
      function (v) { return v === state.weight; },
      function (v) { state.weight = v; LS.set("weight", v); renderControls(); renderSpecimens(); });

    segButtons(document.getElementById("digits"),
      [{ value: "ar", label: "٠١٢٣" }, { value: "lat", label: "0123" }],
      function (v) { return v === digitMode(); },
      function (v) { state.digits = v; LS.set("digits", v); renderControls(); renderSpecimens(); renderIndex(); renderChrome(); });

    segButtons(document.getElementById("useFilter"),
      [{ value: "all", label: C().index.all }].concat(
        ["text", "display", "ui", "poetry", "poster"].map(function (u) {
          return { value: u, label: C().uses[u] };
        })),
      function (v) { return v === state.use; },
      function (v) { state.use = v; renderControls(); renderIndex(); });

    segButtons(document.getElementById("weightFilter"),
      [{ value: "all", label: C().index.all }].concat(
        [300, 400, 500, 600, 700, 800].map(function (w) {
          return { value: w, label: num(w), title: C().weights[w] };
        })),
      function (v) { return String(v) === String(state.wFilter); },
      function (v) { state.wFilter = v; renderControls(); renderIndex(); });

    document.getElementById("ruler").setAttribute("aria-pressed", state.ruler ? "true" : "false");
  }

  function renderContents() {
    var host = document.getElementById("coverContents");
    host.textContent = "";
    FACES.forEach(function (f) {
      var li = el("li");
      var a = el("a");
      a.href = "sheet.html?f=" + f.slug;
      var n = el("span", "cn", f.ar);
      n.dir = "rtl"; n.lang = "ar"; n.style.fontFamily = faceFamily(f);
      var w = el("span", "cw", f.lat);
      w.dir = "ltr";
      a.appendChild(n); a.appendChild(w);
      li.appendChild(a);
      host.appendChild(li);
    });
  }

  function renderChrome() {
    renderContents();
    var coverFace = FACES.filter(function (f) { return f.slug === "aref-ruqaa"; })[0];
    document.getElementById("coverCredit").textContent = state.lang === "ar"
      ? coverFace.ar + " · وزن " + num(700)
      : coverFace.lat + " · weight " + num(700);
    document.getElementById("coverCount").textContent = state.lang === "ar"
      ? num(FACES.length) + " محرفًا · " + num(6) + " تصنيفات"
      : num(FACES.length) + " faces · " + num(6) + " classes";
    document.title = state.lang === "ar"
      ? "حرف · HARF — دار حروف عربية"
      : "HARF — Arabic type foundry";
  }

  function applyLang() {
    document.documentElement.lang = state.lang === "ar" ? "ar" : "en";
    document.documentElement.dir = COPY[state.lang].dir;
    var dict = COPY[state.lang];
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (node) {
      var path = node.getAttribute("data-i18n").split(".");
      var val = dict;
      path.forEach(function (p) { val = val && val[p]; });
      if (typeof val === "string") node.textContent = val;
    });
    document.getElementById("line").placeholder = dict.setting.placeholder;
    document.getElementById("lang").textContent = dict.other;
    renderChrome();
    renderControls();
    renderSpecimens();
    renderIndex();
  }

  /* ---------- wiring ---------- */

  function boot() {
    var qp = new URLSearchParams(location.search).get("lang");
    if (qp === "en" || qp === "ar") { state.lang = qp; LS.set("lang", qp); }

    var input = document.getElementById("line");
    input.value = state.line;
    input.addEventListener("input", function () {
      state.line = input.value;
      LS.set("line", state.line);
      renderSpecimens();
    });

    var size = document.getElementById("size");
    size.value = state.size;
    document.getElementById("sizeOut").textContent = num(state.size);
    size.addEventListener("input", function () {
      state.size = +size.value;
      LS.set("size", state.size);
      document.getElementById("sizeOut").textContent = num(state.size);
      renderSpecimens();
    });

    document.getElementById("ruler").addEventListener("click", function () {
      state.ruler = !state.ruler;
      LS.set("ruler", state.ruler);
      renderControls();
      document.getElementById("specimens").classList.toggle("ruler", state.ruler);
    });

    document.getElementById("shuffle").addEventListener("click", function () {
      var i = SENTENCES.indexOf(state.line);
      var next = i < 0 ? SENTENCES[0] : SENTENCES[(i + 1) % SENTENCES.length];
      state.line = next;
      LS.set("line", next);
      input.value = next;
      renderSpecimens();
    });

    document.getElementById("lang").addEventListener("click", function () {
      state.lang = state.lang === "ar" ? "en" : "ar";
      LS.set("lang", state.lang);
      applyLang();
    });

    applyLang();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else { boot(); }
})();
