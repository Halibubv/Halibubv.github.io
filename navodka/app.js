// Наводка — интерактив сайта: карта с поиском, конструктор сообщения, подбор тарифа.
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";

  /* ---------- шапка: линия при прокрутке ---------- */
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- карта ---------- */
  var svg = document.getElementById("mapSvg");
  var scan = document.getElementById("scan");
  var card = document.getElementById("pinCard");
  var countEl = document.getElementById("mapCount");

  // Детерминированный «случайный» генератор, чтобы карта всегда была одинаковой.
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function drawMap() {
    el("rect", { width: 600, height: 420, fill: "#efe9dc" }, svg);
    var city = el("g", { transform: "rotate(-9 300 210)" }, svg);
    // кварталы с домиками
    var xs = [-80, 10, 95, 190, 270, 360, 450, 540, 640];
    var ys = [-80, 20, 110, 190, 280, 360, 460];
    for (var i = 0; i < xs.length - 1; i++) {
      for (var j = 0; j < ys.length - 1; j++) {
        var x0 = xs[i] + 9, y0 = ys[j] + 9, w = xs[i + 1] - xs[i] - 18, h = ys[j + 1] - ys[j] - 18;
        if ((i === 2 && j === 3) || (i === 6 && j === 1)) { // парки
          el("rect", { x: x0, y: y0, width: w, height: h, rx: 10, fill: "#dce6cf" }, city);
          for (var t = 0; t < 7; t++) el("circle", { cx: x0 + 10 + rnd() * (w - 20), cy: y0 + 10 + rnd() * (h - 20), r: 3 + rnd() * 4, fill: "#c9d8b6" }, city);
          continue;
        }
        var bx = x0;
        while (bx < x0 + w - 12) {
          var bw = 14 + rnd() * 22;
          if (bx + bw > x0 + w) bw = x0 + w - bx;
          var bh = 14 + rnd() * 16;
          el("rect", { x: bx, y: y0, width: bw - 3, height: bh, rx: 2, fill: "#e3dbc9" }, city);
          el("rect", { x: bx, y: y0 + h - bh, width: bw - 3, height: bh, rx: 2, fill: "#e3dbc9" }, city);
          bx += bw;
        }
      }
    }
    // улицы
    xs.forEach(function (x, k) { el("line", { x1: x, y1: -120, x2: x, y2: 540, stroke: "#fbf8f1", "stroke-width": k === 4 ? 12 : 7 }, city); });
    ys.forEach(function (y, k) { el("line", { x1: -120, y1: y, x2: 720, y2: y, stroke: "#fbf8f1", "stroke-width": k === 3 ? 12 : 7 }, city); });
    // проспект по диагонали
    el("line", { x1: -60, y1: 470, x2: 660, y2: -40, stroke: "#fbf8f1", "stroke-width": 14 }, city);
    el("line", { x1: -60, y1: 470, x2: 660, y2: -40, stroke: "#f2c9a8", "stroke-width": 2, "stroke-dasharray": "10 10" }, city);
    // река поверх
    el("path", { d: "M-40 395 C 120 330, 200 430, 330 380 S 520 300, 660 345", fill: "none", stroke: "#cfe0e3", "stroke-width": 34, "stroke-linecap": "round" }, svg);
    el("path", { d: "M-40 395 C 120 330, 200 430, 330 380 S 520 300, 660 345", fill: "none", stroke: "#bcd3d8", "stroke-width": 1.5, "stroke-dasharray": "2 8" }, svg);
    // мост
    el("rect", { x: 236, y: 362, width: 16, height: 52, fill: "#fbf8f1", transform: "rotate(-12 244 388)" }, svg);
  }

  // Вымышленные бизнесы для демонстрации
  var BIZ = [
    { n: "Кофейня «Зерно»", c: "Кофейня", s: "none", tags: [["Сайта нет", "none"], ["ВКонтакте", ""], ["Telegram: личный", "ok"]], ch: "Telegram", x: 300, y: 178 },
    { n: "Барбершоп «Бритва»", c: "Барбершоп", s: "weak", tags: [["Сайт на конструкторе", "weak"], ["Telegram: канал", "weak"], ["WhatsApp", "ok"]], ch: "WhatsApp", x: 372, y: 236 },
    { n: "Автосервис «Гараж 24»", c: "Автосервис", s: "none", tags: [["Сайт не открывается", "none"], ["WhatsApp", "ok"]], ch: "WhatsApp", x: 228, y: 262 },
    { n: "Студия маникюра «Лак»", c: "Красота", s: "weak", tags: [["Только соцсети", "weak"], ["Telegram: личный", "ok"]], ch: "Telegram", x: 250, y: 120 },
    { n: "Пекарня «Колос»", c: "Пекарня", s: "ok", tags: [["Сайт есть", "ok"], ["Бот уже есть", "ok"]], ch: "", x: 420, y: 150 },
    { n: "Шиномонтаж «Колесо»", c: "Автосервис", s: "none", tags: [["Сайта нет", "none"], ["Почта", "ok"]], ch: "почту", x: 160, y: 196 },
    { n: "Фитнес-студия «Пульс»", c: "Спорт", s: "weak", tags: [["Страница на 2ГИС", "weak"], ["Telegram: личный", "ok"]], ch: "Telegram", x: 446, y: 300 },
    { n: "Цветы «Флора»", c: "Цветы", s: "none", tags: [["Сайта нет", "none"], ["Telegram: личный", "ok"]], ch: "Telegram", x: 338, y: 92 },
    { n: "Ремонт телефонов «Плата»", c: "Ремонт", s: "weak", tags: [["Сайт на конструкторе", "weak"], ["Telegram: не найден", ""], ["WhatsApp", "ok"]], ch: "WhatsApp", x: 140, y: 300 },
    { n: "Пиццерия «Тесто»", c: "Кафе", s: "ok", tags: [["Сайт есть", "ok"]], ch: "", x: 192, y: 84 },
    { n: "Салон «Локон»", c: "Красота", s: "none", tags: [["Сайта нет", "none"], ["WhatsApp", "ok"]], ch: "WhatsApp", x: 470, y: 210 },
    { n: "Химчистка «Блеск»", c: "Услуги", s: "none", tags: [["Сайт не открывается", "none"], ["Почта", "ok"]], ch: "почту", x: 330, y: 318 },
    { n: "Тату-студия «Игла»", c: "Красота", s: "weak", tags: [["Только соцсети", "weak"], ["Telegram: личный", "ok"]], ch: "Telegram", x: 404, y: 62 },
    { n: "Ветклиника «Лапа»", c: "Ветеринария", s: "ok", tags: [["Сайт есть", "ok"], ["Telegram: канал", ""]], ch: "", x: 268, y: 214 }
  ];
  var pinLayer, written = 0, timers = [], active = null;

  function pinShape(g) {
    el("path", { d: "M15 1a11 11 0 0 0-11 11c0 8.3 11 17 11 17s11-8.7 11-17A11 11 0 0 0 15 1z" }, g);
    el("circle", { cx: 15, cy: 12, r: 4.2 }, g);
  }

  function updateCount(shown) {
    var target = BIZ.filter(function (b) { return b.s !== "ok"; }).length;
    countEl.textContent = shown < BIZ.length
      ? "Ищем… найдено " + shown
      : "Найдено " + BIZ.length + " · подходят " + target + " · написали " + written;
  }

  function placePins() {
    if (pinLayer) pinLayer.remove();
    pinLayer = el("g", { class: "pin-layer" }, svg);
    timers.forEach(clearTimeout); timers = [];
    written = 0; active = null; card.hidden = true;
    var shown = 0;
    BIZ.forEach(function (b) {
      b.done = false;
      var g = el("g", { class: "pin " + b.s, tabindex: "0", role: "button", "aria-label": b.n, transform: "translate(" + (b.x - 15) + " " + (b.y - 30) + ")" }, pinLayer);
      var inner = el("g", { class: "pin-in" }, g);
      pinShape(inner);
      b.g = g;
      g.addEventListener("click", function () { openCard(b); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(b); } });
      var d = Math.hypot(b.x - 300, b.y - 210);
      var delay = reduce ? 0 : 150 + d / 260 * 1700;
      timers.push(setTimeout(function () { g.classList.add("on"); shown++; updateCount(shown); }, delay));
    });
    if (!reduce) { scan.classList.remove("run"); void scan.offsetWidth; scan.classList.add("run"); }
    updateCount(0);
  }

  function openCard(b) {
    if (active) active.g.classList.remove("active");
    active = b; b.g.classList.add("active");
    var tags = b.tags.map(function (t) { return '<span class="tag' + (t[1] ? " t-" + t[1] : "") + '">' + t[0] + "</span>"; }).join("");
    var btn;
    if (b.s === "ok") btn = '<button class="pc-write skip" type="button" disabled>В конце списка</button>';
    else if (b.done) btn = '<button class="pc-write" type="button" disabled>Написал ✓</button>';
    else btn = '<button class="pc-write" type="button">Написать в ' + b.ch + "</button>";
    card.innerHTML = '<button class="pc-close" type="button" aria-label="Закрыть">×</button>' +
      "<div><h4>" + b.n + '</h4><span class="pc-cat">' + b.c + "</span></div>" + btn +
      '<div class="tags">' + tags + "</div>";
    card.hidden = false;
    card.querySelector(".pc-close").addEventListener("click", function () { card.hidden = true; b.g.classList.remove("active"); active = null; });
    var w = card.querySelector(".pc-write:not([disabled])");
    if (w) w.addEventListener("click", function () {
      b.done = true; written++;
      b.g.setAttribute("class", "pin on active done");
      w.textContent = "Написал ✓"; w.disabled = true;
      updateCount(BIZ.length);
    });
  }

  drawMap();
  // Поиск запускается, когда карта видна
  var mapStarted = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting && !mapStarted) { mapStarted = true; placePins(); o.disconnect(); }
    }, { threshold: 0.35 }).observe(document.getElementById("map"));
  } else { placePins(); }
  document.getElementById("mapAgain").addEventListener("click", placePins);

  /* ---------- проверки: появление строк ---------- */
  var checks = document.querySelectorAll(".check");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = Array.prototype.indexOf.call(checks, e.target);
        setTimeout(function () { e.target.classList.add("in"); }, (i % 7) * 90);
        io.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    checks.forEach(function (c) { io.observe(c); });
  } else { checks.forEach(function (c) { c.classList.add("in"); }); }

  /* ---------- конструктор сообщения ---------- */
  var NICHES = {
    coffee: { label: "Кофейня", biz: "Зерно", title: "Кофейня «Зерно»", gen: "вашей кофейни",
      site: "сайт с меню, ценами и бронированием столика", act: "забронировать стол или заказать навынос",
      bot: "через него гости смогут заказать навынос и забронировать стол" },
    barber: { label: "Барбершоп", biz: "Бритва", title: "Барбершоп «Бритва»", gen: "вашего барбершопа",
      site: "сайт с услугами, ценами, мастерами и онлайн-записью", act: "записаться к мастеру",
      bot: "клиенты будут записываться в пару нажатий, а накануне бот им напомнит" },
    auto: { label: "Автосервис", biz: "Гараж 24", title: "Автосервис «Гараж 24»", gen: "вашего автосервиса",
      site: "сайт с услугами, ценами и записью на ремонт", act: "записаться на ремонт",
      bot: "клиент записывается на ремонт и получает сообщение, когда машина готова" },
    nails: { label: "Студия маникюра", biz: "Лак", title: "Студия «Лак»", gen: "вашей студии",
      site: "сайт с прайсом, работами мастеров и онлайн-записью", act: "выбрать мастера и записаться",
      bot: "запись к мастеру и напоминание о визите за день" },
    fitness: { label: "Фитнес-студия", biz: "Пульс", title: "Фитнес-студия «Пульс»", gen: "вашей студии",
      site: "сайт с расписанием, абонементами и записью на пробное занятие", act: "записаться на пробное занятие",
      bot: "расписание, запись на тренировки и напоминание перед занятием" }
  };
  var STATES = { none: "Сайта нет", social: "Только соцсети", builder: "Сайт на конструкторе" };
  var OFFERS = { both: "Сайты и Telegram-боты", site: "Только сайты" };

  function chips(boxId, name, map, checked) {
    var box = document.getElementById(boxId);
    Object.keys(map).forEach(function (k) {
      var lab = document.createElement("label");
      lab.className = "chip";
      lab.innerHTML = '<input type="radio" name="' + name + '" value="' + k + '"' + (k === checked ? " checked" : "") + "><span>" + (map[k].label || map[k]) + "</span>";
      box.appendChild(lab);
    });
  }
  chips("nicheChips", "niche", NICHES, "coffee");
  chips("stateChips", "state", STATES, "none");
  chips("offerChips", "offer", OFFERS, "both");

  var variant = 0;
  var GREET = ["Здравствуйте!", "Добрый день!", "Добрый день, «{biz}»!"];
  var INTRO = ["Меня зовут {me}, я разрабатываю {what}.", "Я {me}, делаю {what} для малого бизнеса.", "Меня зовут {me}, я занимаюсь {whatIns}."];
  var REASON = {
    none: ["Так вас проще найти в поиске, а клиенты смогут сразу {act}.", "Клиенты найдут вас в поиске и смогут {act} в любое время."],
    social: ["Сайт находят в поиске, и на нём клиент может сразу {act}, не листая ленту.", "Соцсети остаются, а сайт добавит вам клиентов из поиска: на нём можно сразу {act}."]
  };
  var BOTLINE = ["Если у вас ещё нет Telegram-бота, могу сделать и его: {bot}.", "Также могу сделать Telegram-бота: {bot}."];
  var CLOSE = ["Если интересно, пришлю примеры работ и отвечу на вопросы.", "Если вам интересно, бесплатно подготовлю пару вариантов, а если понравится, обсудим стоимость.", "Могу прислать примеры работ, чтобы было понятно, как это будет выглядеть."];
  var BYE = ["Хорошего дня!", "Хорошего дня!", "Спасибо, хорошего дня!"];

  function pick(arr, shift) { return arr[(variant + shift) % arr.length]; }
  function val(name) { return document.querySelector('input[name="' + name + '"]:checked').value; }
  function fill(s, d) { return s.replace(/\{(\w+)\}/g, function (_, k) { return d[k]; }); }

  function buildMessage() {
    var n = NICHES[val("niche")], st = val("state"), of = val("offer");
    var me = (document.getElementById("myName").value || "").trim() || "…";
    var d = {
      biz: n.biz, me: me, act: n.act, bot: n.bot,
      what: of === "both" ? "сайты и Telegram-ботов" : "сайты",
      whatIns: of === "both" ? "сайтами и Telegram-ботами" : "сайтами"
    };
    var parts = [fill(pick(GREET, 0), d), fill(pick(INTRO, 1), d)];
    if (st === "builder") {
      if (of === "both") {
        parts.push("Предлагаю сделать для " + n.gen + " Telegram-бота: " + n.bot + ". Его можно связать с вашим сайтом, и все заявки будут приходить в одно место.");
      } else {
        parts.push("Могу сделать для " + n.gen + " новый " + n.site + ": быстрый, удобный с телефона и без ограничений конструктора.");
      }
    } else {
      var lead = st === "social" ? "Предлагаю сделать для " + n.gen + " отдельный " : "Предлагаю сделать для " + n.gen + " ";
      parts.push(lead + n.site + ". " + fill(pick(REASON[st], 2), d));
      if (of === "both") parts.push(fill(pick(BOTLINE, 1), d));
    }
    parts.push(fill(pick(CLOSE, 0), d));
    parts.push(pick(BYE, 2));
    return { text: parts.join("\n\n"), niche: n };
  }

  var bubble = document.getElementById("bubble");
  var typeTimer = null;
  function render() {
    var m = buildMessage();
    document.getElementById("chatTitle").textContent = m.niche.title;
    document.getElementById("chatAva").textContent = m.niche.biz.charAt(0);
    clearInterval(typeTimer);
    if (reduce) { bubble.textContent = m.text; return; }
    var i = 0;
    bubble.textContent = "";
    var txt = document.createTextNode(""), caret = document.createElement("span");
    caret.className = "caret";
    bubble.appendChild(txt); bubble.appendChild(caret);
    typeTimer = setInterval(function () {
      i = Math.min(m.text.length, i + 5);
      txt.nodeValue = m.text.slice(0, i);
      if (i >= m.text.length) { clearInterval(typeTimer); caret.remove(); }
    }, 16);
  }
  document.getElementById("composer").addEventListener("change", function () { render(); });
  var nameTimer;
  document.getElementById("myName").addEventListener("input", function () { clearTimeout(nameTimer); nameTimer = setTimeout(render, 350); });
  document.getElementById("variantBtn").addEventListener("click", function () { variant++; render(); });
  var copyBtn = document.getElementById("copyBtn");
  copyBtn.addEventListener("click", function () {
    var t = buildMessage().text;
    var done = function () { copyBtn.textContent = "Скопировано"; setTimeout(function () { copyBtn.textContent = "Скопировать"; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () {});
  });
  // Печатаем первый текст, когда блок виден
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { render(); o.disconnect(); } }, { threshold: 0.3 }).observe(bubble);
  } else { render(); }

  /* ---------- подбор тарифа ---------- */
  var range = document.getElementById("volume");
  var out = document.getElementById("volumeOut");
  var hint = document.getElementById("volumeHint");
  var plans = document.querySelectorAll(".plan");
  function kop(rub, n) {
    var k = Math.round(rub / n * 100);
    return k >= 100 ? (k / 100).toFixed(2).replace(".", ",") + " ₽" : k + " коп.";
  }
  function pickPlan() {
    var v = +range.value;
    out.textContent = v >= 5000 ? "5000+" : v;
    var id = v <= 50 ? "free" : v <= 500 ? "start" : v <= 3000 ? "pro" : "unlim";
    plans.forEach(function (p) { p.classList.toggle("fit", p.dataset.plan === id); });
    var perDay = Math.max(1, Math.round(v / 30));
    if (v === 0) { hint.textContent = "Сдвиньте ползунок, и мы подскажем тариф."; return; }
    if (id === "free") { hint.innerHTML = "Хватит <b>бесплатной версии</b>: 50 бизнесов, чтобы попробовать."; return; }
    var p = document.querySelector('.plan[data-plan="' + id + '"]');
    var price = +p.dataset.price, name = p.querySelector("h3").textContent;
    hint.innerHTML = "Это примерно <b>" + perDay + " в день</b>. Подходит «" + name + "»: " + price +
      " ₽ в месяц, это около <b>" + kop(price, v) + "</b> за бизнес.";
  }
  range.addEventListener("input", pickPlan);
  pickPlan();
})();
