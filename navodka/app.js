// Наводка — сайт: шапка, пример окна программы с карточками бизнесов.
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var top = document.querySelector(".top");
  function onScroll() { top.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Вымышленные бизнесы. Цвета меток те же, что в программе.
  var ST = {
    none: ["Без сайта", "var(--none)"],
    social: ["Только соцсети", "var(--social)"],
    template: ["Шаблон", "var(--template)"],
    dead: ["Сайт не работает", "var(--dead)"],
    manual: ["Свой сайт", "var(--manual)"]
  };
  var BIZ = [
    { cat: "Кафе и кофейни", nm: "Кофейня «Зерно»", adr: "ул. Садовая, 14", p: 86, st: "none", extra: ["мобильный"], ch: "tg", icons: ["phone", "tg"] },
    { cat: "Барбершопы", nm: "Барбершоп «Бритва»", adr: "пр. Мира, 3", p: 81, st: "social", extra: ["мобильный"], ch: "wa", icons: ["phone", "wa", "tg"] },
    { cat: "Автосервисы", nm: "Автосервис «Гараж 24»", adr: "ул. Заводская, 52", p: 77, st: "dead", extra: [], ch: "wa", icons: ["phone", "wa"] },
    { cat: "Салоны красоты", nm: "Студия маникюра «Лак»", adr: "ул. Ленина, 8", p: 72, st: "template", extra: ["Tilda"], ch: "tg", icons: ["phone", "tg", "wa"] },
    { cat: "Фитнес и спорт", nm: "Фитнес-студия «Пульс»", adr: "адрес не указан", p: 58, st: "social", extra: [], ch: "mail", icons: ["phone", "mail"] },
    { cat: "Пекарни", nm: "Пекарня «Колос»", adr: "ул. Цветочная, 21", p: 34, st: "manual", extra: ["есть бот"], ch: "", icons: ["phone"] }
  ];

  function ic(id) { return '<svg><use href="#i-' + id + '"/></svg>'; }
  function ringColor(p) { return p >= 70 ? "#4fd890" : p >= 45 ? "#ffc35c" : "#8b90a6"; }

  function card(b) {
    var s = ST[b.st];
    var tags = '<span class="tag" style="--c:' + s[1] + '">' + s[0] + "</span>" +
      b.extra.map(function (t) { return '<span class="tag g">' + t + "</span>"; }).join("");
    var icons = b.icons.map(function (i) { return '<span class="ic">' + ic(i) + "</span>"; }).join("");
    var w = b.ch
      ? '<button class="wbtn" type="button" data-ch="' + b.ch + '">Написать<span class="via">' + ic(b.ch) + "</span></button>"
      : '<button class="wbtn done" type="button" style="opacity:.55" disabled>' + ic("phone") + "Позвонить</button>";
    return '<article class="card glass">' +
      '<div class="hd"><div class="ttl"><div class="cat">' + b.cat + '</div><div class="nm">' + b.nm + '</div><div class="adr">' + b.adr + "</div></div>" +
      '<div class="ring" style="--p:' + b.p + ";--c:" + ringColor(b.p) + '" title="Потенциал клиента"><b>' + b.p + "</b></div></div>" +
      '<div class="tags">' + tags + "</div>" +
      '<div class="ft">' + icons + '<span class="sp"></span>' + w + '<button class="fav" type="button" aria-label="В избранное">' + ic("star") + "</button></div>" +
      "</article>";
  }

  var grid = document.getElementById("wGrid");
  var nums = document.querySelectorAll("#wStats b[data-n]");
  var timers = [];

  function countUp() {
    nums.forEach(function (el) {
      var n = +el.dataset.n;
      if (reduce) { el.textContent = n; return; }
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function run() {
    timers.forEach(clearTimeout); timers = [];
    grid.innerHTML = BIZ.map(card).join("");
    var cards = grid.querySelectorAll(".card");
    cards.forEach(function (c, i) {
      if (reduce) c.classList.add("in");
      else timers.push(setTimeout(function () { c.classList.add("in"); }, 120 + i * 110));
    });
    countUp();
  }

  grid.addEventListener("click", function (e) {
    var w = e.target.closest(".wbtn:not(.done)");
    if (w) {
      var ch = w.dataset.ch;
      w.classList.add("done");
      w.innerHTML = ic("check") + 'Написал<span class="via">' + ic(ch) + "</span>";
      return;
    }
    var f = e.target.closest(".fav");
    if (f) f.classList.toggle("on");
  });
  document.getElementById("findBtn").addEventListener("click", run);

  if ("IntersectionObserver" in window && !reduce) {
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { run(); o.disconnect(); }
    }, { threshold: 0.2 }).observe(document.querySelector(".win"));
  } else { run(); }
})();
