/* HARF - one plate per face. Reads ?f=<slug>. */
(function () {
  "use strict";

  var LS = {
    get: function (k, d) {
      try { var v = localStorage.getItem("harf." + k); return v === null ? d : JSON.parse(v); }
      catch (e) { return d; }
    }
  };

  var lang = LS.get("lang", "ar");
  var digitsPref = LS.get("digits", null);
  var line = LS.get("line", "");
  var size = LS.get("size", 54);
  var weight = LS.get("weight", 400);

  var params = new URLSearchParams(location.search);
  var qpLang = params.get("lang");
  if (qpLang === "en" || qpLang === "ar") { lang = qpLang; }
  var slug = params.get("f");
  var idx = FACES.map(function (f) { return f.slug; }).indexOf(slug);
  if (idx < 0) idx = 0;
  var face = FACES[idx];

  var ABJAD = "أبجد هوز حطي كلمن سعفص قرشت ثخذ ضظغ";
  var LADDER = [
    [96, "أبجد هوز"],
    [72, "أبجد هوز حطي"],
    [54, "أبجد هوز حطي كلمن"],
    [40, ABJAD],
    [30, ABJAD],
    [22, ABJAD],
    [17, null],
    [14, null],
    [12, null]
  ];

  function C() { return COPY[lang]; }
  function digitMode() { return digitsPref || (lang === "ar" ? "ar" : "lat"); }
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
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function family() { return '"' + face.lat + '", serif'; }

  function arabic(node, size, lh) {
    node.dir = "rtl";
    node.lang = "ar";
    node.style.fontFamily = family();
    if (size) node.style.fontSize = size;
    if (lh) node.style.lineHeight = String(lh);
    return node;
  }

  /* mixed Arabic / Latin run: Latin sits inside <bdi> so the bidi order never breaks */
  function mixedRun() {
    var p = document.getElementById("mixed");
    p.textContent = "";
    var parts = [
      ["حرف ", false], ["HARF", true], [" · نسخة ", false],
      ["2026", true], [" · صفيحة ", false], ["12", true]
    ];
    parts.forEach(function (part) {
      if (part[1]) {
        var b = document.createElement("bdi");
        b.className = "lat";
        b.dir = "ltr";
        b.textContent = part[0];
        p.appendChild(b);
      } else {
        p.appendChild(document.createTextNode(part[0]));
      }
    });
  }

  function render() {
    var c = C();

    document.documentElement.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.dir = c.dir;

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (node) {
      var path = node.getAttribute("data-i18n").split(".");
      var val = c;
      path.forEach(function (p) { val = val && val[p]; });
      if (typeof val === "string") node.textContent = val;
    });
    document.getElementById("lang").textContent = c.other;

    /* title block */
    var name = document.getElementById("pname");
    name.textContent = face.ar;
    arabic(name, null, 1.18);
    document.getElementById("platin").textContent = face.lat;
    document.getElementById("plateIndex").textContent =
      (lang === "ar" ? "صفيحة " : "Plate ") + num(idx + 1) + " / " + num(FACES.length);

    /* facts */
    var facts = document.getElementById("pfacts");
    facts.textContent = "";
    function fact(k, v, isLatin) {
      var f = el("div", "f");
      f.appendChild(el("span", "k", k));
      var val = el("span", "v");
      if (isLatin) { val.dir = "ltr"; val.className = "v lat"; }
      val.textContent = v;
      f.appendChild(val);
      facts.appendChild(f);
    }
    fact(c.sheet.plate, CLASSES[face.cls][lang]);
    fact(c.sheet.designer, face.designers, true);
    fact(c.sheet.weights, face.weights.map(num).join(" · "), false);
    fact(c.sheet.licence, "SIL Open Font License 1.1", true);

    /* source link */
    var src = el("div", "f");
    src.appendChild(el("span", "k", c.sheet.source));
    var link = el("a", "v", "Google Fonts · " + face.lat);
    link.href = "https://fonts.google.com/specimen/" + face.google.replace(/ /g, "+");
    link.rel = "noopener";
    link.target = "_blank";
    src.appendChild(link);
    facts.appendChild(src);

    /* the reader's own line */
    var yl = document.getElementById("yourLine");
    yl.textContent = "";
    yl.className = "your-line";
    if (line && line.trim()) {
      yl.textContent = toDigits(line.trim());
      arabic(yl, "min(" + size + "px, 9vw)", face.lh);
      yl.style.fontWeight = String(weight);
    } else {
      yl.className = "your-line none";
      yl.appendChild(document.createTextNode(c.sheet.noLine + " "));
      var to = el("a", null, c.sheet.toSetting);
      to.href = "index.html#setting";
      to.style.borderBottom = "1px solid currentColor";
      yl.appendChild(to);
    }

    /* size ladder */
    var ladder = document.getElementById("ladder");
    ladder.textContent = "";
    LADDER.forEach(function (step) {
      var row = el("div", "ladder-row");
      row.appendChild(el("span", "n", num(step[0])));
      var t = el("span", "t", step[1] || face.sample);
      arabic(t, step[0] + "px", 1.55);
      row.appendChild(t);
      ladder.appendChild(row);
    });

    /* running text: the Arabic paragraph is always set in the face itself;
       in English mode its translation follows in the Latin book face. */
    var rt = document.getElementById("runText");
    rt.textContent = COPY.ar.sheet.paragraph;
    arabic(rt, null, face.lh);
    var rtEn = document.getElementById("runTextEn");
    if (rtEn) rtEn.remove();
    if (lang === "en") {
      rtEn = el("p", "run-text-en", c.sheet.paragraph);
      rtEn.dir = "ltr";
      rt.insertAdjacentElement("afterend", rtEn);
    }

    /* numerals: two groups with real air between them, so a zero never
       reads as the separator dot */
    var nl = document.getElementById("nums");
    nl.textContent = "";
    nl.dir = "rtl";
    nl.lang = "ar";
    nl.style.fontFamily = family();
    var g1 = el("span", null, "٠١٢٣٤٥٦٧٨٩");
    var sep = el("span", "numsep", "·");
    var g2 = el("span", null, "0123456789");
    g2.dir = "ltr";
    nl.appendChild(g1); nl.appendChild(sep); nl.appendChild(g2);

    /* mixed + marks */
    mixedRun();
    var mx = document.getElementById("mixed");
    mx.style.fontFamily = family();
    mx.dir = "rtl";
    mx.lang = "ar";

    var mk = document.getElementById("marks");
    mk.textContent = c.sheet.marksLine;
    arabic(mk, null, face.lh > 2 ? 2.2 : 2.0);

    /* weights */
    var wr = document.getElementById("wrows");
    wr.textContent = "";
    face.weights.forEach(function (w) {
      var row = el("div", "wrow");
      row.appendChild(el("span", "n", num(w)));
      var t = el("span", "t", face.sample);
      arabic(t, null, 1.6);
      t.style.fontWeight = String(w);
      row.appendChild(t);
      wr.appendChild(row);
    });

    /* prev / next */
    var prev = FACES[(idx - 1 + FACES.length) % FACES.length];
    var next = FACES[(idx + 1) % FACES.length];
    var pv = document.getElementById("prev");
    pv.textContent = (lang === "ar" ? "→ " : "← ") + prev.ar + " · " + c.sheet.prev;
    pv.href = "sheet.html?f=" + prev.slug;
    var nx = document.getElementById("next");
    nx.textContent = c.sheet.next + " · " + next.ar + (lang === "ar" ? " ←" : " →");
    nx.href = "sheet.html?f=" + next.slug;

    document.title = (lang === "ar" ? "حرف · " + face.ar : "HARF · " + face.lat) + " — " + c.sheet.plate;
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("harf.lang", JSON.stringify(lang)); } catch (e) {}
    render();
  });

  render();
})();
