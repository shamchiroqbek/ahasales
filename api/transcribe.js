// Speech to text for the AI search: POST /api/transcribe {audio: base64, type: "audio/webm"} → {text}
// Uses Groq's free Whisper model with the same GROQ_API_KEY as /api/ask.
const hits = new Map(); // per-instance rate limit: 15 recordings / 10 min per IP
function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 600000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 15;
}
const EXT = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "mp4", "audio/mpeg": "mp3", "audio/wav": "wav", "audio/x-m4a": "m4a", "audio/aac": "m4a" };

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const origin = req.headers.origin || "";
  if (origin && !/^https:\/\/ahasales[\w-]*\.vercel\.app$|^http:\/\/localhost(:\d+)?$/.test(origin)) return res.status(403).json({ error: "forbidden" });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: "not_configured" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "x";
  if (limited(ip)) return res.status(429).json({ error: "too_many" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const b64 = String(body.audio || "");
  if (b64.length < 200) return res.status(400).json({ error: "empty" });
  if (b64.length > 3000000) return res.status(413).json({ error: "too_long" }); // ~2 MB of audio, far more than 15 s
  const type = String(body.type || "audio/webm").split(";")[0].trim();
  const ext = EXT[type] || "webm";

  try {
    const form = new FormData();
    form.append("file", new Blob([Buffer.from(b64, "base64")], { type }), "speech." + ext);
    form.append("model", process.env.GROQ_STT_MODEL || "whisper-large-v3-turbo");
    form.append("response_format", "json");
    form.append("temperature", "0");
    // Helps Whisper with product words; it still detects the spoken language itself.
    form.append("prompt", "AHA products: interactive flat panel, IFPD, smart podium, EV charger, kW, air purifier, Android, inch, 전자칠판, 충전기, panel, zaryadlash");
    const r = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST", headers: { Authorization: "Bearer " + process.env.GROQ_API_KEY }, body: form
    });
    if (r.status === 429) return res.status(429).json({ error: "busy" });
    if (!r.ok) { console.error("groq stt", r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ error: "stt_error" }); }
    const d = await r.json();
    return res.status(200).json({ text: String(d.text || "").trim().slice(0, 400) });
  } catch (e) {
    console.error(e); return res.status(502).json({ error: "stt_error" });
  }
};
