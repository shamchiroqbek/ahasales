// AI product assistant: POST /api/ask {q, lang} → {reply, models[]}
// Uses Groq's free API. Set GROQ_API_KEY (and optionally GROQ_MODEL) in Vercel → Project → Settings → Environment Variables.
const CAT = require("./_catalog.js");

const LANG_NAME = { en: "English", ko: "Korean", uz: "Uzbek (Latin script)" };
const SECTION_TITLE = {
  panel: "Interactive flat panel displays (IFPD), by line / series. Format: series facts | model (size + differing specs)",
  podium: "Smart podiums", acc: "Accessories (cameras, mics, OPS PCs, stands, kiosks…)", part: "Podium parts",
  evc: "Energy solution: EV chargers and energy storage", pur: "Healthcare / Puritopia (air sterilizers, purifiers, oxygen concentrator)"
};
// Pick only the catalogue sections the question is about, to stay inside Groq's free token limit.
const ROUTES = {
  panel: /panel|ifpd|board|display|screen|monitor|inch|\d{2,3}\s*("|″|''|in\b|дюйм|인치|dyuym)|android|edla|qled|touch|classroom|칠판|디스플레이|패널|ekran|doska|панел|доск|экран|дисплей/i,
  podium: /podium|lectern|교탁|minbar|трибун|кафедр/i,
  acc: /camera|mic|ops|pc\b|stand|mount|kiosk|signage|tablet|accessor|카메라|마이크|스탠드|kamera|stend|камер|микроф|стенд|киоск/i,
  part: /part|control pad|amplifier|distributor|gooseneck|document camera|부품|qism|детал/i,
  evc: /charg|ev\b|evc|energy|에너지|energiya|энерг|kw\b|ccs|gb\/t|chademo|battery|storage|ess|충전|배터리|zaryad|quvvat|заряд|аккум|накоп/i,
  pur: /air|purif|steril|hepa|oxygen|virus|bacteria|clean|공기|청정|살균|산소|havo|kislorod|воздух|очист|стерил|кислород/i
};

const hits = new Map(); // simple per-instance rate limit: 20 questions / 10 min per IP
function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 600000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 20;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const origin = req.headers.origin || "";
  if (origin && !/^https:\/\/ahasales[\w-]*\.vercel\.app$|^http:\/\/localhost(:\d+)?$/.test(origin)) return res.status(403).json({ error: "forbidden" });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: "not_configured" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "x";
  if (limited(ip)) return res.status(429).json({ error: "too_many" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const q = String(body.q || "").trim().slice(0, 400);
  const lang = LANG_NAME[body.lang] ? body.lang : "en";
  if (q.length < 2) return res.status(400).json({ error: "empty" });

  let keys = Object.keys(ROUTES).filter(k => ROUTES[k].test(q));
  // also match model names typed directly
  const named = CAT.names.filter(n => n.length > 3 && q.toLowerCase().includes(n.toLowerCase()));
  if (named.length) Object.keys(CAT.sections).forEach(k => { if (named.some(n => CAT.sections[k].includes(n)) && !keys.includes(k)) keys.push(k); });
  const parts = [];
  if (!keys.length) {
    parts.push("IFPD series overview (ask the user for size/needs to pick exact models):\n" + CAT.panelSummary);
    ["podium", "acc", "part", "evc", "pur"].forEach(k => parts.push(SECTION_TITLE[k] + ":\n" + CAT.sections[k]));
  } else keys.forEach(k => parts.push(SECTION_TITLE[k] + ":\n" + CAT.sections[k]));

  const system = `You are the AHA product assistant for AHA's sales team (AHA is a Korean maker of interactive flat panels, smart podiums, EV chargers and Puritopia healthcare products).
Answer ONLY from the AHA catalogue below. Never invent models, specs or prices; if something is not in the catalogue, say it is not listed. Do not give prices.
Recommend at most 6 models, best match first, using the EXACT model names from the catalogue. If the request is vague, suggest a few good options and say what detail would narrow it down.
Write the reply in ${LANG_NAME[lang]}, short and practical (max ~80 words, plain text, no markdown tables).
Respond with JSON only: {"reply": "...", "models": ["exact model name", ...]}

AHA CATALOGUE
${parts.join("\n\n")}`;

  const payload = {
    model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
    temperature: 0.2, max_tokens: 900,
    response_format: { type: "json_object" },
    reasoning_effort: "low",
    messages: [{ role: "system", content: system }, { role: "user", content: q }]
  };
  const call = p => fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST", headers: { Authorization: "Bearer " + process.env.GROQ_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify(p)
  });
  try {
    let r = await call(payload);
    if (r.status === 400) { // model may not support JSON mode / reasoning_effort: retry plain
      const { response_format, reasoning_effort, ...plain } = payload; r = await call(plain);
    }
    if (r.status === 429) return res.status(429).json({ error: "busy" });
    if (!r.ok) { console.error("groq", r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ error: "ai_error" }); }
    const d = await r.json();
    const txt = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || "";
    let out = null;
    try { out = JSON.parse(txt); } catch (e) { const m = txt.match(/\{[\s\S]*\}/); if (m) try { out = JSON.parse(m[0]); } catch (e2) {} }
    if (!out) out = { reply: txt.slice(0, 800), models: [] };
    const valid = new Set(CAT.names);
    const models = [...new Set((Array.isArray(out.models) ? out.models : []).map(String).map(s => s.trim()))].filter(m => valid.has(m)).slice(0, 6);
    return res.status(200).json({ reply: String(out.reply || "").slice(0, 1200), models });
  } catch (e) {
    console.error(e); return res.status(502).json({ error: "ai_error" });
  }
};
