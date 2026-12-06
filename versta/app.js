/* ВЕРСТА — логика демо-сайта. Без библиотек. */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rub = (n) => (n / 1e6).toLocaleString("ru-RU", { maximumFractionDigits: 1 }) + " млн ₽";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------------- Данные ---------------- */
  // Цены условные (демо). Характеристики по данным производителей, округлены.
  const CARS = [
    { id: "911", brand: "Porsche", model: "911 Turbo S", code: "911", body: "coupe", year: 2025, km: 0, hp: 650, acc: 2.7, vmax: 330, price: 38500000, img: "car-911", hero: true },
    { id: "bentley", brand: "Bentley", model: "Continental GT", code: "GT", body: "coupe", year: 2025, km: 0, hp: 659, acc: 3.6, vmax: 333, price: 36900000, img: "car-bentley", hero: true },
    { id: "urus", brand: "Lamborghini", model: "Urus SE", code: "SE", body: "suv", year: 2025, km: 0, hp: 800, acc: 3.4, vmax: 312, price: 45500000, img: "car-urus", hero: true },
    { id: "g63", brand: "Mercedes-AMG", model: "G 63", code: "G63", body: "suv", year: 2024, km: 6200, hp: 585, acc: 4.4, vmax: 220, price: 29900000, img: "car-g63" },
    { id: "cullinan", brand: "Rolls-Royce", model: "Cullinan Series II", code: "RR", body: "suv", year: 2025, km: 0, hp: 571, acc: 5.2, vmax: 250, price: 68000000, img: "car-cullinan" },
    { id: "db12", brand: "Aston Martin", model: "DB12", code: "DB12", body: "coupe", year: 2024, km: 3100, hp: 680, acc: 3.6, vmax: 325, price: 32000000, img: "car-db12" },
    { id: "roma", brand: "Ferrari", model: "Roma", code: "ROMA", body: "coupe", year: 2023, km: 11800, hp: 620, acc: 3.4, vmax: 320, price: 27500000, img: "car-roma" },
    { id: "maybach", brand: "Mercedes-Maybach", model: "S 680", code: "S680", body: "sedan", year: 2025, km: 0, hp: 612, acc: 4.5, vmax: 250, price: 34000000, img: "car-maybach" },
  ];

  const BRANDS = [
    { name: "Porsche", city: "Штутгарт", match: ["Porsche"], img: "car-911" },
    { name: "Bentley", city: "Крю", match: ["Bentley"], img: "car-bentley" },
    { name: "Lamborghini", city: "Сант-Агата", match: ["Lamborghini"], img: "car-urus" },
    { name: "Rolls-Royce", city: "Гудвуд", match: ["Rolls-Royce"], img: "car-cullinan" },
    { name: "Mercedes", city: "Штутгарт", match: ["Mercedes-AMG", "Mercedes-Maybach"], img: "car-g63" },
    { name: "Aston Martin", city: "Гейдон", match: ["Aston Martin"], img: "car-db12" },
    { name: "Ferrari", city: "Маранелло", match: ["Ferrari"], img: "car-roma" },
    { name: "Land Rover", city: "Солихалл", match: ["Land Rover"], img: null },
  ];

  const SERVICES = [
    { id: "polish", n: "01", title: "Детейлинг и полировка", text: "Мойка в три фазы, полировка в два-три шага, керамика или воск. Снимаем паутинку и голограммы.", price: "от 45 000 ₽", term: "1–3 дня", img: "svc-polish" },
    { id: "paint", n: "02", title: "Покраска кузова и дисков", text: "Полная покраска или отдельные детали. Подбираем цвет по коду или делаем свой выкрас.", price: "от 1,2 млн ₽", term: "18–21 день", img: "svc-paint" },
    { id: "light", n: "03", title: "Замена фар и оптики", text: "Меняем фары на штатные светодиодные или матричные, полируем и бронируем стекло.", price: "от 60 000 ₽", term: "1–2 дня", img: "svc-light" },
    { id: "sensor", n: "04", title: "Датчики удара", text: "Модуль под обшивкой записывает удары и толчки и шлёт уведомление, если машину задели.", price: "от 28 000 ₽", term: "4 часа", img: "svc-sensor" },
    { id: "tyres", n: "05", title: "Шины и диски", text: "Шиномонтаж без рычага, балансировка, кованые диски под заказ и сезонное хранение.", price: "от 12 000 ₽", term: "2 часа", img: "svc-tyres" },
    { id: "custom", n: "06", title: "Авто под заказ", text: "Находим машину в нужной комплектации и цвете, проверяем, привозим и оформляем.", price: "по запросу", term: "от 30 дней", img: "svc-custom" },
  ];

  const PAINTS = [
    { id: "white", name: "Белый лёд", hex: "#f4f4f2", desc: "Холодный белый без желтизны. Подчёркивает чёрный карбон.", code: "PNT-01" },
    { id: "chalk", name: "Мел", hex: "#b9b8b3", desc: "Тёплый светло-серый, почти бетон. Классика для 911.", code: "PNT-02" },
    { id: "black", name: "Обсидиан", hex: "#141416", desc: "Глубокий чёрный. Любит полировку и не прощает царапин.", code: "PNT-03" },
    { id: "pink", name: "Розовый кварц", hex: "#d69aab", desc: "Пыльно-розовый, как на нашем плакате с GT3 RS.", code: "PNT-04" },
    { id: "violet", name: "Ультрафиолет", hex: "#4b2a9a", desc: "Густой фиолетовый с синим отливом на солнце.", code: "PNT-05" },
    { id: "green", name: "Британский зелёный", hex: "#173c2c", desc: "Тёмно-зелёный, почти чёрный в тени.", code: "PNT-06" },
    { id: "lime", name: "Лайм", hex: "#c9f25d", desc: "Самый громкий цвет в палитре. Видно за версту.", code: "PNT-07" },
  ];

  const WORKS = [
    {
      id: "gt3", brand: "Porsche", model: "911 GT3 RS", big: "GT3 RS", bg: "#c28095", ink: "#4d1a2c", light: "#f7e3ea",
      img: "poster-gt3", white: "poster-gt3-white", gallery: ["poster-gt3", "poster-gt3-white", "det-gt3-wing", "det-gt3-wheel"],
      specs: [["engine", "4,0 л", "оппозитный 6"], ["power", "525 л.с.", "мощность"], ["speed", "296 км/ч", "максимальная"], ["timer", "3,2 с", "0–100 км/ч"]],
      text: "Хозяин хотел машину, которую не перепутают ни с одной другой на трек-дне. Перекрасили в пыльно-розовый, карбон оставили открытым.",
      done: ["Покраска кузова «розовый кварц»", "Полиуретановая плёнка на капот и бампер", "Керамика на кузов и диски"], term: "21 день",
    },
    {
      id: "g63", brand: "Mercedes-AMG", model: "G 63", big: "G 63", bg: "#c2ab8f", ink: "#3a2e1d", light: "#f4ecdf",
      img: "poster-g63", white: "poster-g63-white", gallery: ["poster-g63", "poster-g63-white", "det-g63-light", "det-g63-cabin"],
      specs: [["engine", "4,0 л", "V8 битурбо"], ["power", "585 л.с.", "мощность"], ["speed", "220 км/ч", "максимальная"], ["timer", "4,4 с", "0–100 км/ч"]],
      text: "Чёрный «гелик» превратили в песочный сатин. Заодно поменяли фары и поставили датчик удара: машина часто стоит у офиса.",
      done: ["Сатиновая плёнка «песок»", "Замена фар на светодиодные", "Датчик удара с уведомлениями"], term: "9 дней",
    },
    {
      id: "supra", brand: "Toyota", model: "GR Supra", big: "SUPRA", bg: "#9e90d2", ink: "#211849", light: "#ece8fb",
      img: "poster-supra", white: "poster-supra-white", gallery: ["poster-supra", "poster-supra-white", "det-supra-rear", "det-supra-polish"],
      specs: [["engine", "3,0 л", "рядный 6"], ["power", "340 л.с.", "мощность"], ["speed", "250 км/ч", "максимальная"], ["timer", "4,3 с", "0–100 км/ч"]],
      text: "Глубокий фиолетовый с синим отливом. После покраски — полировка в три шага, новые шины и кованые диски.",
      done: ["Покраска «ультрафиолет»", "Полировка и керамика", "Шиномонтаж и кованые диски"], term: "24 дня",
    },
  ];

  const ICONS = {
    engine: '<path d="M4 9h3l2-2h6l2 2h2v3h2v4h-2v3h-4l-2 2H9l-2-2H4z" /><path d="M2 12v4"/>',
    power: '<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>',
    speed: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 17 4-5"/><circle cx="12" cy="17" r="1.2"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 13V9M10 2h4M12 2v3"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
  const src = (name) => `img/${name}.jpg`;

  /* ---------------- Шапка и меню ---------------- */
  const top = $("#top");
  const onScroll = () => top.classList.toggle("is-solid", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = top.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    top.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }));

  /* ---------------- Подиум ---------------- */
  const heroCars = CARS.filter((c) => c.hero);
  const stageCars = $("#stageCars");
  const picker = $("#picker");
  const gauges = $("#gauges");
  const DUR = 7000;
  let cur = 0;
  let timer = null;

  stageCars.innerHTML = heroCars.map((c, i) =>
    `<img class="stage__car${i === 0 ? " is-on" : ""}" src="${src(c.img)}" alt="${esc(c.brand + " " + c.model)} в шоуруме" width="1536" height="1024"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`
  ).join("");

  picker.innerHTML = heroCars.map((c, i) =>
    `<button class="picker__tab" type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">
      <span class="mono">0${i + 1}</span><b>${esc(c.brand)} ${esc(c.model)}</b>
      <span class="picker__bar"><i></i></span>
    </button>`
  ).join("") +
    `<div class="picker__nav">
      <button class="round" type="button" data-step="-1" aria-label="Предыдущая машина">←</button>
      <button class="round" type="button" data-step="1" aria-label="Следующая машина">→</button>
    </div>`;
  picker.style.setProperty("--dur", DUR + "ms");

  const R = 30;
  const C = 2 * Math.PI * R;
  const GAUGES = [
    { key: "hp", label: "л.с.", max: 850, fmt: (v) => v },
    { key: "acc", label: "с до 100", max: 6, inv: true, fmt: (v) => v.toLocaleString("ru-RU") },
    { key: "vmax", label: "км/ч", max: 350, fmt: (v) => v },
  ];
  gauges.innerHTML = GAUGES.map((g) =>
    `<div class="gauge">
      <div class="gauge__wrap">
        <svg viewBox="0 0 72 72" aria-hidden="true"><circle class="g-bg" cx="36" cy="36" r="${R}"/><circle class="g-val" cx="36" cy="36" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
        <span class="gauge__num" data-k="${g.key}">0</span>
      </div>
      <span class="gauge__label">${g.label}</span>
    </div>`
  ).join("");

  function countTo(el, to, fmt) {
    if (reduce) { el.textContent = fmt(to); return; }
    const from = parseFloat(el.dataset.v || 0);
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      const v = from + (to - from) * e;
      el.textContent = fmt(Number.isInteger(to) ? Math.round(v) : Math.round(v * 10) / 10);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    el.dataset.v = to;
  }

  function showCar(i) {
    const c = heroCars[i];
    $$(".stage__car", stageCars).forEach((img, k) => {
      img.classList.toggle("is-on", k === i);
      img.classList.toggle("is-off", k !== i && k === cur);
    });
    $$(".picker__tab", picker).forEach((t, k) => {
      t.setAttribute("aria-selected", k === i);
      const bar = $(".picker__bar i", t);
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    });
    const code = $("#stageCode");
    code.style.opacity = 0;
    setTimeout(() => { code.textContent = c.code; code.style.opacity = 1; }, reduce ? 0 : 250);
    $("#specBrand").textContent = c.brand;
    $("#specName").textContent = c.model;
    $("#specPrice").textContent = rub(c.price);
    $("#specLink").onclick = () => setTimeout(() => focusCar(c.id), 50);
    GAUGES.forEach((g, k) => {
      const v = c[g.key];
      const share = g.inv ? Math.max(.08, 1 - v / g.max) : v / g.max;
      $$(".g-val", gauges)[k].style.strokeDashoffset = C * (1 - Math.min(1, share));
      countTo($(`[data-k="${g.key}"]`, gauges), v, g.fmt);
    });
    cur = i;
  }

  function play() {
    clearInterval(timer);
    if (reduce) return;
    timer = setInterval(() => showCar((cur + 1) % heroCars.length), DUR);
  }

  picker.addEventListener("click", (e) => {
    const tab = e.target.closest(".picker__tab");
    const st = e.target.closest("[data-step]");
    if (tab) showCar(+tab.dataset.i);
    else if (st) showCar((cur + +st.dataset.step + heroCars.length) % heroCars.length);
    else return;
    play();
  });
  picker.addEventListener("keydown", (e) => {
    if (!e.target.classList.contains("picker__tab")) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + heroCars.length) % heroCars.length;
    showCar(n);
    $$(".picker__tab", picker)[n].focus();
    play();
  });
  const hero = $(".hero");
  hero.addEventListener("mouseenter", () => { clearInterval(timer); picker.classList.add("is-paused"); });
  hero.addEventListener("mouseleave", () => { picker.classList.remove("is-paused"); play(); });

  requestAnimationFrame(() => showCar(0));
  play();

  /* ---------------- Марки ---------------- */
  const countBrand = (b) => CARS.filter((c) => b.match.includes(c.brand)).length;
  $("#brandGrid").innerHTML = BRANDS.map((b) => {
    const n = countBrand(b);
    return `<button class="brand" type="button" data-brand="${esc(b.name)}">
      ${b.img ? `<img class="brand__img" src="${src(b.img)}" alt="" loading="lazy">` : ""}
      <span class="brand__top"><span class="mono">${esc(b.city)}</span><span class="brand__count" title="Машин в наличии">${n}</span></span>
      <span><span class="brand__name">${esc(b.name)}</span>
      <span class="brand__go">${n ? "Смотреть в наличии →" : "Привезём под заказ →"}</span></span>
    </button>`;
  }).join("");

  $("#brandGrid").addEventListener("click", (e) => {
    const b = e.target.closest(".brand");
    if (!b) return;
    const brand = BRANDS.find((x) => x.name === b.dataset.brand);
    if (!countBrand(brand)) {
      setGoal("studio", "custom");
      $("#book").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      return;
    }
    state.brand = brand.name;
    renderChips();
    renderCars();
    $("#stock").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* ---------------- Каталог ---------------- */
  const state = { brand: "all", body: "all", sort: "price-desc" };
  const chipBrands = BRANDS.filter((b) => countBrand(b));

  function renderChips() {
    $("#brandChips").innerHTML = [{ name: "all" }, ...chipBrands].map((b) =>
      `<button class="chip" type="button" data-b="${esc(b.name)}" aria-pressed="${state.brand === b.name}">${b.name === "all" ? "Все марки" : esc(b.name)}</button>`
    ).join("");
  }

  const monthly = (price) => {
    // Демо-расчёт: взнос 30 %, 60 месяцев, ставка 15,9 % годовых.
    const r = 0.159 / 12, n = 60, body = price * 0.7;
    return Math.round(body * r / (1 - Math.pow(1 + r, -n)) / 1000) * 1000;
  };

  function renderCars() {
    const brand = BRANDS.find((b) => b.name === state.brand);
    let list = CARS.filter((c) => (state.brand === "all" || brand.match.includes(c.brand)) && (state.body === "all" || c.body === state.body));
    const s = {
      "price-desc": (a, b) => b.price - a.price,
      "price-asc": (a, b) => a.price - b.price,
      power: (a, b) => b.hp - a.hp,
      accel: (a, b) => a.acc - b.acc,
    }[state.sort];
    list.sort(s);
    $("#found").innerHTML = `Найдено: <b>${list.length}</b>`;
    $("#cars").innerHTML = list.length ? list.map((c) => `
      <article class="car" id="car-${c.id}">
        <div class="car__pic">
          <img src="${src(c.img)}" alt="${esc(c.brand + " " + c.model)}, ${c.year}" loading="lazy" width="1536" height="1024">
          <span class="car__tag${c.km ? "" : " car__tag--new"}">${c.km ? "С пробегом" : "Новый"}</span>
        </div>
        <div class="car__body">
          <p class="mono">${esc(c.brand)}</p>
          <h3 class="car__name">${esc(c.model)}</h3>
          <p class="car__meta">${c.year} · ${c.km ? c.km.toLocaleString("ru-RU") + " км" : "без пробега"} · ${({ coupe: "купе", suv: "внедорожник", sedan: "седан" })[c.body]}</p>
          <div class="car__specs">
            <div><b>${c.hp}</b><span>л.с.</span></div>
            <div><b>${c.acc.toLocaleString("ru-RU")} с</b><span>0–100 км/ч</span></div>
            <div><b>${c.vmax}</b><span>км/ч</span></div>
          </div>
          <div class="car__foot">
            <p class="car__price">${rub(c.price)}<small>или от ${monthly(c.price).toLocaleString("ru-RU")} ₽/мес</small></p>
            <button class="btn btn--light btn--sm" type="button" data-drive="${c.id}">Тест-драйв</button>
          </div>
        </div>
      </article>`).join("")
      : `<p class="empty">Таких машин сейчас нет в шоуруме. <a href="#book" data-custom style="color:var(--accent)">Привезём под заказ →</a></p>`;
  }

  function focusCar(id) {
    state.brand = "all"; state.body = "all";
    renderChips();
    $$("#bodySeg button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.body === "all"));
    renderCars();
    const el = $("#car-" + id);
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      el.classList.add("is-flash");
      setTimeout(() => el.classList.remove("is-flash"), 1600);
    }
  }

  $("#brandChips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.brand = b.dataset.b;
    renderChips();
    renderCars();
  });
  $("#bodySeg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.body = b.dataset.body;
    $$("#bodySeg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderCars();
  });
  $("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; renderCars(); });
  $("#cars").addEventListener("click", (e) => {
    const d = e.target.closest("[data-drive]");
    if (d) { setGoal("drive", d.dataset.drive); $("#book").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
    if (e.target.closest("[data-custom]")) setGoal("studio", "custom");
  });
  renderChips();
  renderCars();

  /* ---------------- Услуги ---------------- */
  $("#services").innerHTML = SERVICES.map((s) => `
    <article class="svc reveal">
      <div class="svc__pic"><img src="${src(s.img)}" alt="" loading="lazy" width="1024" height="1280"></div>
      <div class="svc__body">
        <span class="mono">${s.n}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        <div class="svc__foot">
          <span><b>${s.price}</b><small>${s.term}</small></span>
          <button class="icon-btn" type="button" data-svc="${s.id}" aria-label="Записаться: ${esc(s.title)}">→</button>
        </div>
      </div>
    </article>`).join("");
  $("#services").addEventListener("click", (e) => {
    const b = e.target.closest("[data-svc]");
    if (!b) return;
    setGoal("studio", b.dataset.svc);
    $("#book").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* ---------------- Конфигуратор ---------------- */
  let paint = PAINTS[0];
  let finish = "gloss";
  $("#cfgImgs").innerHTML = PAINTS.map((p, i) =>
    `<img class="cfg__img${i === 0 ? " is-on" : ""}" data-p="${p.id}" src="${src("cfg-" + p.id)}" alt="Porsche 911 GT3 RS в цвете «${esc(p.name)}»" loading="lazy" width="1536" height="1024">`
  ).join("");
  $("#swatches").innerHTML = PAINTS.map((p, i) =>
    `<button class="sw" type="button" role="radio" aria-checked="${i === 0}" data-p="${p.id}" style="--c:${p.hex}" title="${esc(p.name)}"><span class="visually-hidden">${esc(p.name)}</span></button>`
  ).join("");

  function setPaint(id) {
    paint = PAINTS.find((p) => p.id === id);
    $$(".cfg__img").forEach((im) => im.classList.toggle("is-on", im.dataset.p === id));
    $$(".sw").forEach((s) => s.setAttribute("aria-checked", s.dataset.p === id));
    $("#cfgName").textContent = paint.name;
    $("#cfgDesc").textContent = paint.desc;
    $("#cfgCode").textContent = paint.code + (finish === "satin" ? " · S" : "");
    $("#cfgPrice").textContent = finish === "satin" ? "от 1,45 млн ₽" : "от 1,2 млн ₽";
    $("#cfgTerm").textContent = finish === "satin" ? "21–24 дня" : "18–21 день";
  }
  $("#swatches").addEventListener("click", (e) => {
    const s = e.target.closest(".sw");
    if (s) setPaint(s.dataset.p);
  });
  $("#swatches").addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const i = (PAINTS.indexOf(paint) + k + PAINTS.length) % PAINTS.length;
    setPaint(PAINTS[i].id);
    $$(".sw")[i].focus();
  });
  $("#finishSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    finish = b.dataset.finish;
    $$("#finishSeg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("#cfgImgs").classList.toggle("is-satin", finish === "satin");
    setPaint(paint.id);
  });
  $("#cfgBook").addEventListener("click", () => setGoal("studio", "paint", `Покраска 911 GT3 RS в «${paint.name}», ${finish === "satin" ? "сатин" : "глянец"}`));
  setPaint("white");

  /* ---------------- Плакаты ---------------- */
  let mode = "poster";
  function renderPosters() {
    $("#posters").innerHTML = WORKS.map((w) => `
      <button class="poster reveal is-in" type="button" data-w="${w.id}" style="--bg:${w.bg};--ink:${w.ink};--light:${w.light}" aria-label="Открыть работу: ${esc(w.brand + " " + w.model)}">
        <span class="poster__brand">${esc(w.brand)}</span>
        <span class="poster__big" aria-hidden="true">${esc(w.big)}</span>
        <img class="poster__img" src="${src(mode === "white" ? w.white : w.img)}" alt="" loading="lazy" width="1024" height="1536">
        <span class="poster__specs">${w.specs.map(([k, v, l]) => `<span>${icon(k)}<b>${v}</b><small>${l}</small></span>`).join("")}</span>
        <span class="poster__foot"><span>${esc(w.done[0])}</span><span class="poster__open">Смотреть фото →</span></span>
      </button>`).join("");
  }
  $("#posterMode").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    mode = b.dataset.mode;
    $$("#posterMode button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("#posters").classList.toggle("is-white", mode === "white");
    $$(".poster").forEach((p) => {
      const w = WORKS.find((x) => x.id === p.dataset.w);
      $(".poster__img", p).src = src(mode === "white" ? w.white : w.img);
    });
  });
  renderPosters();

  /* ---------------- Галерея ---------------- */
  const lb = $("#lb");
  let lbWork = null, lbI = 0, lbLast = null;
  function lbShow(i) {
    lbI = (i + lbWork.gallery.length) % lbWork.gallery.length;
    $("#lbImg").src = src(lbWork.gallery[lbI]);
    $("#lbImg").alt = `${lbWork.brand} ${lbWork.model}, фото ${lbI + 1}`;
    $("#lbCount").textContent = `${lbI + 1} / ${lbWork.gallery.length}`;
    $$(".lb__thumbs button").forEach((t, k) => t.setAttribute("aria-current", k === lbI));
  }
  function lbOpen(id) {
    lbWork = WORKS.find((w) => w.id === id);
    lbLast = document.activeElement;
    lb.style.setProperty("--bg", lbWork.bg);
    $("#lbBrand").textContent = lbWork.brand + " · " + lbWork.term;
    $("#lbTitle").textContent = lbWork.model;
    $("#lbText").textContent = lbWork.text;
    $("#lbList").innerHTML = lbWork.done.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#lbThumbs").innerHTML = lbWork.gallery.map((g, k) => `<button type="button" data-k="${k}" aria-label="Фото ${k + 1}"><img src="${src(g)}" alt=""></button>`).join("");
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbShow(mode === "white" ? 1 : 0);
    $("#lbClose").focus();
  }
  function lbClose() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lbLast) lbLast.focus();
  }
  $("#posters").addEventListener("click", (e) => {
    const p = e.target.closest(".poster");
    if (p) lbOpen(p.dataset.w);
  });
  $("#lbClose").addEventListener("click", lbClose);
  $("#lbPrev").addEventListener("click", () => lbShow(lbI - 1));
  $("#lbNext").addEventListener("click", () => lbShow(lbI + 1));
  $("#lbThumbs").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (t) lbShow(+t.dataset.k);
  });
  lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowRight") lbShow(lbI + 1);
    if (e.key === "ArrowLeft") lbShow(lbI - 1);
    if (e.key === "Tab") {
      const f = $$("button", lb);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  let tx = null;
  $(".lb__media").addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $(".lb__media").addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) lbShow(lbI + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* ---------------- Видеоотчёт ---------------- */
  // «Ролик» из фото: медленный наезд камеры и смена планов, как в настоящем видео из студии.
  const SHOTS = [
    { img: "poster-gt3", cap: "Кузов: покраска «розовый кварц»", pan: "pan-a" },
    { img: "det-gt3-wing", cap: "Антикрыло и задние фонари", pan: "pan-b" },
    { img: "det-gt3-wheel", cap: "Диски и суппорты после керамики", pan: "pan-c" },
    { img: "poster-gt3-white", cap: "Готово к выдаче", pan: "pan-d" },
  ];
  const SHOT = 6000;
  const view = $("#playerView");
  view.innerHTML = SHOTS.map((s, i) => `<img class="shot ${s.pan}${i === 0 ? " is-on" : ""}" src="${src(s.img)}" alt="" loading="lazy">`).join("");
  $("#chapters").innerHTML = SHOTS.map((s, i) => `<button type="button" class="chap" data-i="${i}" aria-label="Фрагмент ${i + 1}: ${esc(s.cap)}"><i></i></button>`).join("");
  let shot = 0, playing = !reduce, t0 = 0, elapsed = 0, raf = null;
  const total = SHOTS.length * SHOT;
  const fmtT = (ms) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  function setShot(i) {
    shot = i;
    $$(".shot", view).forEach((im, k) => {
      im.classList.toggle("is-on", k === i);
      if (k === i) { im.style.animation = "none"; void im.offsetWidth; im.style.animation = ""; }
    });
    $("#playerCap").textContent = SHOTS[i].cap;
  }
  function paintBars() {
    $$(".chap i").forEach((b, k) => {
      const p = Math.min(1, Math.max(0, (elapsed - k * SHOT) / SHOT));
      b.style.width = p * 100 + "%";
    });
    $("#playerTime").textContent = `${fmtT(elapsed)} / ${fmtT(total)}`;
  }
  function tick(t) {
    if (!t0) t0 = t - elapsed;
    elapsed = (t - t0) % total;
    const i = Math.floor(elapsed / SHOT);
    if (i !== shot) setShot(i);
    paintBars();
    raf = requestAnimationFrame(tick);
  }
  function setPlaying(p) {
    playing = p;
    $("#player").classList.toggle("is-paused", !p);
    $("#playBtn").setAttribute("aria-label", p ? "Пауза" : "Смотреть");
    $("#playIcon").innerHTML = p
      ? '<rect x="2" y="1" width="3.5" height="12" fill="currentColor"/><rect x="8.5" y="1" width="3.5" height="12" fill="currentColor"/>'
      : '<path d="M3 1l10 6-10 6z" fill="currentColor"/>';
    cancelAnimationFrame(raf);
    if (p) { t0 = 0; raf = requestAnimationFrame(tick); }
  }
  $("#playBtn").addEventListener("click", () => setPlaying(!playing));
  $("#chapters").addEventListener("click", (e) => {
    const c = e.target.closest(".chap");
    if (!c) return;
    elapsed = +c.dataset.i * SHOT;
    t0 = 0;
    setShot(+c.dataset.i);
    paintBars();
  });
  // Играем только когда блок на экране.
  const pushIO = new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { $("#push").classList.add("is-in"); pushIO.disconnect(); }
  }, { threshold: 0.3 });
  pushIO.observe($(".phone"));
  let seen = false;
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (!en.isIntersecting) return;
    if (!seen) { seen = true; setPlaying(!reduce); }
    else if (playing) { t0 = 0; raf = requestAnimationFrame(tick); }
  }, { threshold: 0.35 }).observe($("#player"));
  setShot(0);
  paintBars();
  const now = new Date();
  $("#phoneTime").textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  /* ---------------- Запись ---------------- */
  const whatSel = $("#whatSel");
  let goal = "drive", extra = "";
  function setGoal(g, pick, note = "") {
    goal = g;
    extra = note;
    $$("#goalSeg button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.goal === g));
    $("#whatLabel").textContent = g === "drive" ? "Машина" : "Услуга";
    whatSel.innerHTML = g === "drive"
      ? CARS.map((c) => `<option value="${c.id}">${esc(c.brand + " " + c.model)}</option>`).join("")
      : SERVICES.map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join("");
    if (pick) whatSel.value = pick;
    renderSlots();
    summary();
  }
  $("#goalSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) setGoal(b.dataset.goal);
  });
  whatSel.addEventListener("change", () => { extra = ""; renderSlots(); summary(); });

  const DOW = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
  const MON = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const days = [];
  for (let i = 1; i <= 7; i++) { const d = new Date(); d.setDate(d.getDate() + i); days.push(d); }
  let day = 0, slot = null;
  $("#days").innerHTML = days.map((d, i) =>
    `<button class="day" type="button" data-d="${i}" aria-pressed="${i === 0}"><span>${DOW[d.getDay()]}</span><b>${d.getDate()}</b></button>`
  ).join("");
  $("#days").addEventListener("click", (e) => {
    const b = e.target.closest(".day");
    if (!b) return;
    day = +b.dataset.d;
    $$(".day").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderSlots();
    summary();
  });

  const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00", "20:00"];
  function busy(i) {
    // Псевдослучайная, но стабильная занятость: зависит от дня и выбранного пункта.
    const seed = days[day].getDate() * 7 + whatSel.selectedIndex * 3 + i * 5;
    return seed % 4 === 0;
  }
  function renderSlots() {
    const sunday = days[day].getDay() === 0;
    const list = goal === "studio" && sunday ? [] : TIMES.slice(0, goal === "studio" ? 7 : 8);
    slot = null;
    $("#slots").innerHTML = list.length
      ? list.map((t, i) => `<button class="slot" type="button" data-t="${t}" aria-pressed="false"${busy(i) ? " disabled aria-label=\"" + t + ", занято\"" : ""}>${t}</button>`).join("")
      : `<p class="form__sum" style="grid-column:1/-1">В воскресенье студия не работает. Выберите другой день.</p>`;
  }
  $("#slots").addEventListener("click", (e) => {
    const b = e.target.closest(".slot");
    if (!b || b.disabled) return;
    slot = b.dataset.t;
    $$(".slot").forEach((x) => x.setAttribute("aria-pressed", x === b));
    summary();
  });
  function summary() {
    const d = days[day];
    const what = extra || whatSel.options[whatSel.selectedIndex]?.text || "";
    $("#formSum").innerHTML = `<b>${esc(what)}</b><br>${DOW[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}${slot ? ", " + slot : ", время не выбрано"}`;
  }

  const phone = $("#fPhone");
  phone.addEventListener("input", () => {
    let v = phone.value.replace(/\D/g, "");
    if (v.startsWith("8")) v = "7" + v.slice(1);
    if (v && !v.startsWith("7")) v = "7" + v;
    v = v.slice(0, 11);
    const p = [v.slice(1, 4), v.slice(4, 7), v.slice(7, 9), v.slice(9, 11)];
    let out = v ? "+7" : "";
    if (p[0]) out += " (" + p[0];
    if (p[0].length === 3) out += ")";
    if (p[1]) out += " " + p[1];
    if (p[2]) out += "-" + p[2];
    if (p[3]) out += "-" + p[3];
    phone.value = out;
  });

  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName");
    const errs = [];
    name.setAttribute("aria-invalid", !name.value.trim());
    if (!name.value.trim()) errs.push("имя");
    const okPhone = phone.value.replace(/\D/g, "").length === 11;
    phone.setAttribute("aria-invalid", !okPhone);
    if (!okPhone) errs.push("телефон");
    if (!slot) errs.push("время");
    if (!$("#fAgree").checked) errs.push("согласие");
    if (errs.length) { $("#formErr").textContent = "Заполните: " + errs.join(", ") + "."; return; }
    $("#formErr").textContent = "";
    const d = days[day];
    const what = extra || whatSel.options[whatSel.selectedIndex].text;
    $("#doneText").textContent = `${name.value.trim()}, ждём вас ${d.getDate()} ${MON[d.getMonth()]} в ${slot}: ${what}. В настоящем салоне менеджер перезвонил бы для подтверждения, а здесь это демо и заявка никуда не ушла.`;
    $("#formBody").hidden = true;
    $("#done").classList.add("is-on");
    $("#done").focus();
  });
  $("#again").addEventListener("click", () => {
    $("#form").reset();
    $("#formBody").hidden = false;
    $("#done").classList.remove("is-on");
    setGoal(goal);
  });
  setGoal("drive");

  /* ---------------- Появление при прокрутке ---------------- */
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));
})();
