// Quote calculator + invoice PDF. Loaded before the main script; the main script calls initQuote(ctx).
// Paste the Google Apps Script web-app URL here once it is deployed (see apps-script/Code.gs).
const QUOTE_API = "https://script.google.com/macros/s/AKfycbyv3Znxz9FtPB60BO9_NCb6QjUgKMVyOSzZaQCDH1hh3tdZqLI7EFF0A_Y0-uIZA1LCpg/exec";

function initQuote(ctx) {
  const { series, podiums, parts, acc, EVC, PURITOPIA, esc, getLang, TG } = ctx;

  // Fallbacks, copied from the "IFPD Price Calculator" sheet on 2026-12-08. Live values replace them when QUOTE_API is set.
  let RATES = { USD: 1, UZS: 12103.79, KRW: 1321.29 };
  let ratesLive = false;
  // Import duty % by country (Import Tax tab, column C).
  const DUTY = {"Armenia":5,"Belarus":5,"Kazakhstan":5,"Kyrgyzstan":5,"Russia":5,"Uzbekistan":0,"Afghanistan":10,"Albania":5,"Algeria":30,"Angola":10,"Argentina":20,"Australia":5,"Austria":14,"Azerbaijan":15,"Bahrain":5,"Bangladesh":25,"Belgium":14,"Bolivia":10,"Bosnia and Herzegovina":5,"Brazil":16,"Bulgaria":14,"Cambodia":15,"Cameroon":30,"Canada":6,"Chile":6,"China":10,"Colombia":5,"Costa Rica":5,"Cote d'Ivoire":20,"Croatia":14,"Cyprus":14,"Czech Republic":14,"Denmark":14,"Dominican Republic":8,"Ecuador":5,"Egypt":10,"Estonia":14,"Ethiopia":30,"Finland":14,"France":14,"Georgia":0,"Germany":14,"Ghana":20,"Greece":14,"Guatemala":5,"Hong Kong":0,"Hungary":14,"Iceland":0,"India":22,"Indonesia":10,"Iran":20,"Iraq":5,"Ireland":14,"Israel":0,"Italy":14,"Japan":0,"Jordan":5,"Kenya":25,"Kuwait":5,"Laos":10,"Latvia":14,"Lebanon":5,"Libya":10,"Lithuania":14,"Luxembourg":14,"Malaysia":0,"Malta":14,"Mexico":15,"Moldova":0,"Mongolia":5,"Montenegro":5,"Morocco":2.5,"Mozambique":20,"Myanmar":10,"Nepal":15,"Netherlands":14,"New Zealand":0,"Nigeria":20,"North Macedonia":5,"Norway":0,"Oman":5,"Pakistan":20,"Panama":5,"Paraguay":10,"Peru":0,"Philippines":7,"Poland":14,"Portugal":14,"Qatar":5,"Romania":14,"Rwanda":25,"Saudi Arabia":5,"Senegal":20,"Serbia":5,"Singapore":0,"Slovakia":14,"Slovenia":14,"South Africa":25,"South Korea":8,"Spain":14,"Sri Lanka":15,"Sweden":14,"Switzerland":0,"Syria":20,"Taiwan":0,"Tajikistan":5,"Tanzania":25,"Thailand":10,"Tunisia":20,"Turkey":14,"Turkmenistan":5,"Uganda":25,"Ukraine":5,"United Arab Emirates":5,"United Kingdom":14,"United States":3.9,"Uruguay":10,"Venezuela":15,"Vietnam":5,"Yemen":10,"Zambia":25,"Zimbabwe":25};
  const TOP = ["Uzbekistan", "Kazakhstan", "Kyrgyzstan", "Tajikistan", "Turkmenistan", "Azerbaijan", "Russia", "Mongolia"];
  const COUNTRIES = TOP.concat(Object.keys(DUTY).filter(c => !TOP.includes(c)).sort());

  // ---------- model tree: Category → Type → Line → Series → Model ----------
  const TREE = { edutech: {}, evc: {}, puritopia: {} };
  const panel = TREE.edutech.Panel = {};
  series.forEach(s => { ((panel[s.line] = panel[s.line] || {})[s.name] = s.models.map(x => x.m)); });
  TREE.edutech["Smart Podiums"] = podiums.map(p => p.m);
  TREE.edutech["Podium Parts"] = parts.map(p => p.m);
  TREE.edutech.Accessories = acc.map(p => p.m);
  EVC.forEach(g => TREE.evc[g.group] = g.items.map(a => a[0]));
  PURITOPIA.forEach(g => TREE.puritopia[g.group] = g.items.map(a => a[0]));

  const L = {
    en: { title: "Quote", lockH: "Enter password", pw: "Password", enter: "Enter", pwBad: "Wrong password.", chip: "Price calculator", lead: "Pick the product, fill in the numbers in order, then create the invoice.",
      s1: "1. Product", s2: "2. Price", s3: "3. Result", s4: "4. Invoice",
      lv: ["Category", "Type", "Line", "Series", "Model"], pick: "Choose…",
      cur: "Currency", rate: "Rate per 1 USD", rLive: "from Google Sheet", rSaved: "saved rate, edit if needed",
      cost: "Cost price (영업원가) per unit, USD", oh: "Overhead %", mg: "Margin %",
      log: "Logistics cost, USD (whole shipment)", addLog: "+ Add cost", vat: "VAT %", vatShow: "Show VAT on invoice", vatIn: "Include VAT in price",
      del: "Delivery type", ctry: "Customs duty: country", duty: "Duty %", qty: "Quantity",
      unit: "Unit price", sub: "Subtotal", vatAmt: "VAT", total: "Total", details: "Calculation details",
      d_oh: "Overhead", d_exw: "EXW price (after margin)", d_log: "Logistics per unit", d_duty: "Customs duty", d_net: "Unit price before VAT",
      no: "Proposal no.", date: "Date", until: "Valid until", create: "Create invoice",
      need: "Choose a model and fill in cost price and quantity first.", badMg: "Margin must be below 100%.",
      saved: "Invoice created and saved to the Google Sheet.", savedLocal: "Invoice created. (Saving to the Google Sheet is not set up yet.)",
      saveErr: "Invoice created, but saving to the Google Sheet failed.",
      tgOpen: "Telegram can't save files. Your browser will open with the invoice ready to download.",
      inv: "Invoice ready", invLead: "Tap the button to download the PDF.", dl: "Download PDF", back: "New quote", making: "Making PDF…" },
    ko: { title: "견적", lockH: "비밀번호 입력", pw: "비밀번호", enter: "들어가기", pwBad: "비밀번호가 틀렸습니다.", chip: "가격 계산기", lead: "제품을 선택하고 순서대로 숫자를 입력한 뒤 인보이스를 만드세요.",
      s1: "1. 제품", s2: "2. 가격", s3: "3. 결과", s4: "4. 인보이스",
      lv: ["카테고리", "유형", "라인", "시리즈", "모델"], pick: "선택…",
      cur: "통화", rate: "1 USD 환율", rLive: "구글 시트 기준", rSaved: "저장된 환율, 필요하면 수정",
      cost: "영업원가 (개당, USD)", oh: "오버헤드 %", mg: "마진 %",
      log: "물류비, USD (전체 선적)", addLog: "+ 비용 추가", vat: "부가세 %", vatShow: "인보이스에 부가세 표시", vatIn: "가격에 부가세 포함",
      del: "인도 조건", ctry: "관세: 국가", duty: "관세 %", qty: "수량",
      unit: "단가", sub: "소계", vatAmt: "부가세", total: "합계", details: "계산 내역",
      d_oh: "오버헤드", d_exw: "EXW 가격 (마진 포함)", d_log: "개당 물류비", d_duty: "관세", d_net: "부가세 전 단가",
      no: "견적 번호", date: "날짜", until: "유효 기간", create: "인보이스 만들기",
      need: "먼저 모델을 선택하고 영업원가와 수량을 입력하세요.", badMg: "마진은 100% 미만이어야 합니다.",
      saved: "인보이스를 만들고 구글 시트에 저장했습니다.", savedLocal: "인보이스를 만들었습니다. (구글 시트 저장은 아직 설정되지 않았습니다.)",
      saveErr: "인보이스는 만들었지만 구글 시트 저장에 실패했습니다.",
      tgOpen: "텔레그램에서는 파일을 저장할 수 없어 브라우저에서 인보이스를 엽니다.",
      inv: "인보이스 준비 완료", invLead: "버튼을 눌러 PDF를 다운로드하세요.", dl: "PDF 다운로드", back: "새 견적", making: "PDF 만드는 중…" },
    uz: { title: "Narx", lockH: "Parolni kiriting", pw: "Parol", enter: "Kirish", pwBad: "Parol notoʻgʻri.", chip: "Narx kalkulyatori", lead: "Mahsulotni tanlang, raqamlarni tartib bilan kiriting va hisob-fakturani yarating.",
      s1: "1. Mahsulot", s2: "2. Narx", s3: "3. Natija", s4: "4. Hisob-faktura",
      lv: ["Kategoriya", "Turi", "Liniya", "Seriya", "Model"], pick: "Tanlang…",
      cur: "Valyuta", rate: "1 USD kursi", rLive: "Google Sheetdan", rSaved: "saqlangan kurs, kerak boʻlsa oʻzgartiring",
      cost: "Tannarx (영업원가), 1 dona, USD", oh: "Ustama xarajat %", mg: "Marja %",
      log: "Logistika, USD (butun yuk)", addLog: "+ Xarajat qoʻshish", vat: "QQS %", vatShow: "QQSni fakturada koʻrsatish", vatIn: "QQS narxga kiritilsin",
      del: "Yetkazish turi", ctry: "Bojxona: davlat", duty: "Boj %", qty: "Soni",
      unit: "Dona narxi", sub: "Oraliq jami", vatAmt: "QQS", total: "Jami", details: "Hisob tafsilotlari",
      d_oh: "Ustama xarajat", d_exw: "EXW narx (marja bilan)", d_log: "1 dona logistika", d_duty: "Bojxona boji", d_net: "QQSsiz dona narxi",
      no: "Taklif raqami", date: "Sana", until: "Amal qilish muddati", create: "Faktura yaratish",
      need: "Avval modelni tanlang, tannarx va sonini kiriting.", badMg: "Marja 100% dan kam boʻlishi kerak.",
      saved: "Faktura yaratildi va Google Sheetga saqlandi.", savedLocal: "Faktura yaratildi. (Google Sheetga saqlash hali sozlanmagan.)",
      saveErr: "Faktura yaratildi, lekin Google Sheetga saqlab boʻlmadi.",
      tgOpen: "Telegram fayl saqlay olmaydi. Faktura brauzerda ochiladi.",
      inv: "Faktura tayyor", invLead: "PDFni yuklab olish uchun tugmani bosing.", dl: "PDF yuklab olish", back: "Yangi hisob", making: "PDF tayyorlanmoqda…" }
  };
  const q = k => (L[getLang()] || L.en)[k] ?? L.en[k];
  const catName = { en: { edutech: "Edutech", evc: "Energy solution", puritopia: "Healthcare" }, ko: { edutech: "Edutech", evc: "에너지 솔루션", puritopia: "헬스케어" }, uz: { edutech: "Edutech", evc: "Energetika", puritopia: "Puritopia" } };

  // ---------- state ----------
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const addDays = (s, n) => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const S = { path: [], cur: "USD", rate: "", cost: "", oh: "", mg: "", log: [""], vat: "", vatShow: true, del: "EXW", ctry: "Uzbekistan", duty: String(DUTY.Uzbekistan), qty: "1",
    no: "", date: today(), until: addDays(today(), 30), invoice: null, msg: "" };
  const nextNo = date => {
    const yy = (date || today()).slice(2, 4); let last = 0;
    try { const s = JSON.parse(localStorage.getItem("aha-quote-no") || "{}"); if (s.yy === yy) last = s.n || 0; } catch (e) {}
    return `${yy}-${String(last + 1).padStart(4, "0")}`;
  };
  const rememberNo = no => { const m = /^(\d{2})-(\d+)$/.exec(no.trim()); if (!m) return; try { const s = JSON.parse(localStorage.getItem("aha-quote-no") || "{}"); if (s.yy !== m[1] || +m[2] > (s.n || 0)) localStorage.setItem("aha-quote-no", JSON.stringify({ yy: m[1], n: +m[2] })); } catch (e) {} };
  S.no = nextNo(S.date);

  if (QUOTE_API) fetch(QUOTE_API + "?action=rates").then(r => r.json()).then(d => {
    if (d && d.rates) { RATES = Object.assign(RATES, d.rates); ratesLive = true; if (!S.rate || S.cur === "USD") S.rate = ""; const el = document.querySelector(".qpage"); if (el) refresh(el, true); }
  }).catch(() => {});

  // ---------- math ----------
  const num = v => { const n = parseFloat(String(v).replace(/[\s,]/g, "")); return isFinite(n) ? n : 0; };
  const dec = c => c === "USD" ? 2 : 0;
  const round = (v, c) => { const f = Math.pow(10, dec(c)); return Math.round(v * f) / f; };
  const fmt = (v, c) => (c === "USD" ? "$" : "") + v.toLocaleString("en-US", { minimumFractionDigits: dec(c), maximumFractionDigits: dec(c) }) + (c === "USD" ? "" : " " + c);
  const model = () => { const n = S.path.length; return n && !isNaN(n) && leaf(S.path) ? S.path[n - 1] : ""; };
  function leaf(path) { let node = TREE; for (const p of path) { if (Array.isArray(node)) return node.includes(p); node = node && node[p]; } return false; }
  function calc() {
    const rate = num(S.rate) || RATES[S.cur] || 1, c = num(S.cost), qty = Math.max(0, Math.floor(num(S.qty))), m = num(S.mg) / 100;
    const oh = c * num(S.oh) / 100, exw = m < 1 ? (c + oh) / (1 - m) : NaN;
    const logTotal = S.log.reduce((a, v) => a + num(v), 0), logU = qty ? logTotal / qty : 0;
    const pre = exw + logU, duty = pre * num(S.duty) / 100, net = pre + duty, vatP = num(S.vat) / 100;
    // Invoice figures in the chosen currency. With VAT hidden, the unit price includes VAT.
    const unit = round((S.vatShow ? net : net * (1 + vatP)) * rate, S.cur);
    const sub = round(unit * qty, S.cur), vatAmt = S.vatShow ? round(sub * vatP, S.cur) : 0;
    return { rate, c, qty, oh, exw, logTotal, logU, duty, net, vatP, unit, sub, vatAmt, total: round(sub + vatAmt, S.cur), ok: !!model() && c > 0 && qty > 0 && m < 1, badMg: m >= 1 };
  }

  // ---------- view ----------
  const opt = (v, label, sel) => `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(label)}</option>`;
  function selectsHTML() {
    let node = TREE, h = "";
    for (let i = 0; ; i++) {
      const keys = Array.isArray(node) ? node : Object.keys(node);
      const lvLabel = q("lv")[Array.isArray(node) ? 4 : Math.min(i, 3)];
      h += `<label class="qf"><span>${esc(lvLabel)}</span><select data-qlv="${i}"><option value="">${esc(q("pick"))}</option>${keys.map(k => opt(k, i === 0 ? (catName[getLang()] || catName.en)[k] : k, S.path[i] === k)).join("")}</select></label>`;
      const p = S.path[i]; if (!p || Array.isArray(node)) break;
      node = node[p];
    }
    return h;
  }
  const field = (k, label, type = "number", extra = "") => `<label class="qf"><span>${esc(label)}</span><input data-q="${k}" type="${type}" inputmode="decimal" value="${esc(S[k])}" ${extra}></label>`;
  function resultHTML() {
    const r = calc(), C = S.cur, u = v => fmt(round(v, "USD"), "USD");
    return `<div class="qrow"><span>${q("unit")}</span><b>${r.ok ? fmt(r.unit, C) : "—"}</b></div>
      <div class="qrow"><span>${q("qty")}</span><b>${r.qty || "—"}</b></div>
      <div class="qrow"><span>${q("sub")}</span><b>${r.ok ? fmt(r.sub, C) : "—"}</b></div>
      ${S.vatShow && num(S.vat) ? `<div class="qrow"><span>${q("vatAmt")} ${num(S.vat)}%</span><b>${r.ok ? fmt(r.vatAmt, C) : "—"}</b></div>` : ""}
      <div class="qrow qtot"><span>${q("total")}</span><b>${r.ok ? fmt(r.total, C) : "—"}</b></div>
      ${r.badMg ? `<p class="qwarn">${q("badMg")}</p>` : ""}
      ${r.ok ? `<details class="qdet"><summary>${q("details")}</summary>
        <div class="qrow"><span>${q("cost").replace(/,? ?USD|\(.*?\)/g, "").trim()}</span><b>${u(r.c)}</b></div>
        <div class="qrow"><span>+ ${q("d_oh")} ${num(S.oh)}%</span><b>${u(r.oh)}</b></div>
        <div class="qrow"><span>= ${q("d_exw")} ${num(S.mg)}%</span><b>${u(r.exw)}</b></div>
        <div class="qrow"><span>+ ${q("d_log")}</span><b>${u(r.logU)}</b></div>
        <div class="qrow"><span>+ ${q("d_duty")} ${num(S.duty)}%</span><b>${u(r.duty)}</b></div>
        <div class="qrow"><span>= ${q("d_net")}</span><b>${u(r.net)}</b></div>
        ${C !== "USD" ? `<div class="qrow"><span>× ${q("rate")}</span><b>${r.rate.toLocaleString("en-US")}</b></div>` : ""}
      </details>` : ""}`;
  }
  // Access gate: a simple shared password (checked by hash, remembered on this device).
  const PASS_HASH = "f89aa1820c7cea0e6da00f3c4e99e78cd21cd1541fb9a877ea36ebcb102f2248";
  let unlocked = false;
  try { unlocked = localStorage.getItem("aha-quote-key") === PASS_HASH; } catch (e) {}
  const sha = async t => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, "0")).join("");
  function lockHTML() {
    return `<div class="wrap qpage"><div class="pagehead"><div><span class="chipline"><i></i>${q("chip")}</span><h1>${q("title")}</h1></div></div>
    <section class="qcard qlock"><h3>${q("lockH")}</h3><form class="qform" data-qlock>
      <label class="qf"><span>${q("pw")}</span><input type="password" data-qpw autocomplete="current-password" autofocus></label>
      <button type="submit" class="btn red qgo">${q("enter")}</button><p class="qmsg" id="qmsg" role="status"></p></form></section></div>`;
  }
  function html() {
    if (S.invoice) return invoiceOnlyHTML();
    if (!unlocked) return lockHTML();
    const rateNow = num(S.rate) || RATES[S.cur];
    return `<div class="wrap qpage"><div class="pagehead"><div><span class="chipline"><i></i>${q("chip")}</span><h1>${q("title")}</h1><p class="lead">${q("lead")}</p></div></div>
    <div class="qgrid">
      <div class="qcol">
        <section class="qcard"><h3>${q("s1")}</h3><div class="qsel">${selectsHTML()}</div></section>
        <section class="qcard"><h3>${q("s2")}</h3><div class="qform">
          <label class="qf"><span>${q("cur")}</span><select data-q="cur">${Object.keys(RATES).map(c => opt(c, c, S.cur === c)).join("")}</select></label>
          ${S.cur !== "USD" ? `<label class="qf"><span>${q("rate")} <small>${ratesLive && !S.rate ? q("rLive") : q("rSaved")}</small></span><input data-q="rate" type="number" inputmode="decimal" value="${esc(S.rate || rateNow)}"></label>` : ""}
          ${field("cost", q("cost"), "number", 'min="0" step="any"')}
          <div class="qpair">${field("oh", q("oh"), "number", 'min="0" step="any"')}${field("mg", q("mg"), "number", 'min="0" max="99" step="any"')}</div>
          <div class="qf"><span>${q("log")}</span>${S.log.map((v, i) => `<input data-qlog="${i}" type="number" inputmode="decimal" min="0" step="any" value="${esc(v)}">`).join("")}<button type="button" class="qlink" data-qaddlog>${q("addLog")}</button></div>
          ${field("vat", q("vat"), "number", 'min="0" step="any"')}
          <div class="qseg" role="radiogroup"><button type="button" data-qvat="1" aria-pressed="${S.vatShow}">${q("vatShow")}</button><button type="button" data-qvat="0" aria-pressed="${!S.vatShow}">${q("vatIn")}</button></div>
          <label class="qf"><span>${q("del")}</span><select data-q="del">${opt("EXW", "EXW", true)}</select></label>
          <div class="qpair"><label class="qf"><span>${q("ctry")}</span><select data-q="ctry">${COUNTRIES.map(c => opt(c, c, S.ctry === c)).join("")}</select></label>${field("duty", q("duty"), "number", 'min="0" step="any"')}</div>
          ${field("qty", q("qty"), "number", 'min="1" step="1" inputmode="numeric"')}
        </div></section>
      </div>
      <div class="qcol qside">
        <section class="qcard"><h3>${q("s3")}</h3><div class="qmodel">${esc(model() || "—")}</div><div id="qres">${resultHTML()}</div></section>
        <section class="qcard"><h3>${q("s4")}</h3><div class="qform">
          ${field("no", q("no"), "text", 'autocomplete="off"')}
          <div class="qpair">${field("date", q("date"), "date")}${field("until", q("until"), "date")}</div>
          <button type="button" class="btn red qgo" data-qcreate>${q("create")}</button>
          <p class="qmsg" id="qmsg" role="status">${esc(S.msg)}</p>
        </div></section>
      </div>
    </div></div>`;
  }
  function invoiceOnlyHTML() {
    const v = S.invoice;
    return `<div class="wrap qpage"><div class="pagehead"><div><span class="chipline"><i></i>${esc(v.no)}</span><h1>${q("inv")}</h1><p class="lead">${q("invLead")}</p></div></div>
    <section class="qcard qinv"><div class="qmodel">${esc(v.model)}</div>
      <div class="qrow"><span>${q("qty")}</span><b>${v.qty}</b></div><div class="qrow"><span>${q("unit")}</span><b>${fmt(v.unit, v.cur)}</b></div>
      ${v.vatShow ? `<div class="qrow"><span>${q("vatAmt")} ${v.vatPct}%</span><b>${fmt(v.vatAmt, v.cur)}</b></div>` : ""}
      <div class="qrow qtot"><span>${q("total")}</span><b>${fmt(v.total, v.cur)}</b></div>
      <div class="acts"><button type="button" class="btn red" data-qdl>${q("dl")}</button><button type="button" class="btn" data-qnew>${q("back")}</button></div>
      <p class="qmsg" id="qmsg" role="status"></p></section></div>`;
  }
  function refresh(el, full) {
    if (full) { el.outerHTML = html(); return; }
    const r = el.querySelector("#qres"); if (r) r.innerHTML = resultHTML();
    const m = el.querySelector(".qmodel"); if (m) m.textContent = model() || "—";
  }
  const msg = t => { S.msg = t; const m = document.getElementById("qmsg"); if (m) m.textContent = t; };

  // ---------- events (delegated once, on document) ----------
  document.addEventListener("submit", async e => {
    const f = e.target.closest && e.target.closest("[data-qlock]"); if (!f) return;
    e.preventDefault();
    const pw = f.querySelector("[data-qpw]").value;
    if (pw && await sha(pw) === PASS_HASH) { unlocked = true; try { localStorage.setItem("aha-quote-key", PASS_HASH); } catch (er) {} refresh(page(), true); }
    else { msg(q("pwBad")); f.querySelector("[data-qpw]").select(); }
  });
  const page = () => document.querySelector(".qpage");
  document.addEventListener("input", e => {
    const el = e.target, p = page(); if (!p || !p.contains(el)) return;
    if (el.dataset.q && el.tagName === "INPUT") { S[el.dataset.q] = el.value; if (el.dataset.q === "date" && /^\d{2}-\d{4}$/.test(S.no)) {} refresh(p); }
    else if (el.dataset.qlog !== undefined) { S.log[+el.dataset.qlog] = el.value; refresh(p); }
  });
  document.addEventListener("change", e => {
    const el = e.target, p = page(); if (!p || !p.contains(el)) return;
    if (el.dataset.qlv !== undefined) { const i = +el.dataset.qlv; S.path = S.path.slice(0, i); if (el.value) S.path[i] = el.value; refresh(p, true); return; }
    if (el.tagName !== "SELECT" || !el.dataset.q) return;
    const k = el.dataset.q; S[k] = el.value;
    if (k === "cur") S.rate = "";
    if (k === "ctry") S.duty = String(DUTY[el.value] ?? 0);
    refresh(p, true);
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button"), p = page(); if (!b || !p || !p.contains(b)) return;
    if (b.dataset.qaddlog !== undefined) { S.log.push(""); refresh(p, true); const ins = page().querySelectorAll("[data-qlog]"); ins[ins.length - 1].focus(); return; }
    if (b.dataset.qvat !== undefined) { S.vatShow = b.dataset.qvat === "1"; refresh(p, true); return; }
    if (b.dataset.qcreate !== undefined) { create(b); return; }
    if (b.dataset.qdl !== undefined) { makePdf(S.invoice, b); return; }
    if (b.dataset.qnew !== undefined) { S.invoice = null; history.replaceState(null, "", "#quote"); refresh(p, true); return; }
  });

  // ---------- create, save, PDF ----------
  async function create(btn) {
    const r = calc();
    if (r.badMg) { msg(q("badMg")); return; }
    if (!r.ok) { msg(q("need")); return; }
    const inv = { no: S.no.trim() || nextNo(S.date), date: S.date, until: S.until, model: model(), qty: r.qty, cur: S.cur, unit: r.unit, sub: r.sub,
      vatShow: S.vatShow && num(S.vat) > 0, vatPct: num(S.vat), vatAmt: r.vatAmt, total: r.total, del: S.del, ctry: S.ctry,
      catLine: [CAT_EN[S.path[0]] || S.path[0]].concat(S.path.slice(1, -1).filter(x => x !== "Panel")).join(" / ") };
    rememberNo(inv.no);
    let saveNote = "";
    if (QUOTE_API) {
      const who = TG && TG.initDataUnsafe && TG.initDataUnsafe.user ? "Telegram: " + [TG.initDataUnsafe.user.first_name, TG.initDataUnsafe.user.username && "@" + TG.initDataUnsafe.user.username].filter(Boolean).join(" ") : "Website";
      const row = [new Date().toISOString(), inv.no, inv.date, inv.until, CAT_EN[S.path[0]] || S.path[0] || "", S.path.slice(1, -1).join(" › "), inv.model, inv.cur, r.rate, r.c, num(S.oh), num(S.mg), r.logTotal,
        inv.qty, inv.del, S.ctry, num(S.duty), num(S.vat), inv.vatShow ? "Shown" : "In price", inv.unit, inv.sub, inv.vatAmt, inv.total, who];
      try {
        // text/plain keeps this a simple request (no preflight); Google's reply is readable, so we know if the row was saved.
        const res = await fetch(QUOTE_API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "save", row }) });
        const txt = await res.text(); let d = null; try { d = JSON.parse(txt); } catch (e) {}
        if (d && d.ok) saveNote = "";
        else { saveNote = q("saveErr") + " (" + (d ? JSON.stringify(d) : "HTTP " + res.status + " " + txt.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120)) + ")"; console.warn("save failed", res.status, txt); }
      } catch (err) { saveNote = q("saveErr") + " (" + (err && err.message || err) + ")"; console.warn("save failed", err); }
    }
    S.no = nextNo(S.date);
    if (TG) {
      // Telegram's in-app view can't save files: open the invoice (prices only, no cost data) in the browser.
      msg((saveNote ? saveNote + " " : "") + q("tgOpen"));
      const url = location.origin + location.pathname + "#invoice=" + encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(inv)))));
      try { TG.openLink(url); } catch (er) { location.href = url; }
      return;
    }
    msg(saveNote);
    await makePdf(inv, btn);
    refresh(page(), true);
  }

  // Reopened from Telegram with #invoice=… : show just the invoice with a download button.
  function fromHash() {
    const m = /#invoice=([^&]+)/.exec(location.hash); if (!m) return false;
    try { S.invoice = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1]))))); return true; } catch (e) { return false; }
  }

  let pdflib = null;
  const loadPdfLib = () => pdflib || (pdflib = new Promise((ok, no) => {
    if (window.PDFLib) return ok(window.PDFLib);
    const s = document.createElement("script"); s.src = "vendor/pdf-lib.min.js";
    s.onload = () => ok(window.PDFLib); s.onerror = no; document.head.appendChild(s);
  }));
  const dmy = d => d ? d.split("-").reverse().join(".") : "";
  const CAT_EN = { edutech: "Edutech", evc: "Energy solution", puritopia: "Healthcare" };

  // Fills the company template (pdf/proposal-template.pdf, 794 × 1123 pt) by writing each value into its box.
  async function makePdf(v, btn) {
    const label = btn ? btn.textContent : ""; if (btn) { btn.disabled = true; btn.textContent = q("making"); }
    try {
      const { PDFDocument, StandardFonts, rgb } = await loadPdfLib();
      const bytes = await fetch("pdf/proposal-template.pdf").then(r => { if (!r.ok) throw new Error("template " + r.status); return r.arrayBuffer(); });
      const doc = await PDFDocument.load(bytes), pg = doc.getPages()[0], H = pg.getHeight();
      const reg = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);
      const ink = rgb(0.08, 0.086, 0.11), red = rgb(0.89, 0.149, 0.184), money = n => fmt(n, v.cur).replace(/\u00a0/g, " ");
      // y values are measured from the top of the page (text baseline)
      const put = (text, x, y, size = 13, font = reg, color = ink, maxW = 470) => {
        let t = String(text || "");
        while (t.length > 1 && font.widthOfTextAtSize(t, size) > maxW) t = t.slice(0, -2) + "…";
        pg.drawText(t, { x, y: H - y, size, font, color });
      };
      // header: proposal no. / date / valid until (under the small labels, above the lines)
      put(v.no, 48, 299, 14, bold); put(dmy(v.date), 238, 299, 14, bold); put(dmy(v.until), 428, 299, 14, bold);
      // rows: boxes start at x≈245 pt; row centres are 56 pt apart from y=362
      const rows = [v.catLine, v.model, String(v.qty), v.del === "EXW" ? "EXW (Ex Works)" : v.del, v.ctry, money(v.unit),
        v.vatShow ? `${v.vatPct}%  ·  ${money(v.vatAmt)}` : (v.vatPct ? "Included in unit price" : "—")];
      rows.forEach((t, i) => put(t, 261, 367 + i * 56, 13, i === 1 ? bold : reg));
      // total, right-aligned in the pink box
      const tot = money(v.total), ts = 22;
      pg.drawText(tot, { x: 722 - bold.widthOfTextAtSize(tot, ts), y: H - 788, size: ts, font: bold, color: red });
      doc.setTitle(`AHA Commercial Proposal ${v.no}`);
      await save(new Blob([await doc.save()], { type: "application/pdf" }), `AHA-Proposal-${v.no}.pdf`);
    } catch (err) { console.warn(err); msg("PDF error: " + (err && err.message || err)); }
    finally { if (btn) { btn.disabled = false; btn.textContent = label; } }
  }
  async function save(blob, name) {
    try { if (window.claude && claude.use) { const d = await claude.use("downloads"); await d.save({ filename: name, data: blob }); return; } } catch (e) { if (e && e.code === "declined") return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  return { html, fromHash };
}
