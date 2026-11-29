const UPSTREAM = "https://altaf-api-maker.base44.app/functions/lookup";

const BRAND = {
  tool: "SeongXVehicleOsint",
  developer: {
    name: "Seong Je Gium",
    telegram: "@SeongEra",
    channel: "https://t.me/black_hats_Op",
    owner: "https://t.me/SeongEra"
  },
  notice: "Provided for educational and research purposes only. Not for illegal use."
};

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.status(204).end();

  const { tool = "veh2num", key = "Demo", q } = req.query || {};

  if (!q) {
    return res.status(400).json({
      success: false,
      ...BRAND,
      error: "missing query param: q",
      example: "/lookup?tool=veh2num&key=Demo&q=DL9C0001"
    });
  }

  const started = Date.now();

  try {
    const upstreamUrl = `${UPSTREAM}?tool=${encodeURIComponent(tool)}&key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}`;
    const r = await fetch(upstreamUrl, {
      headers: {
        "User-Agent": "SeongXVehicleOsint/1.0",
        "Accept": "application/json"
      }
    });

    const text = await r.text();
    let data;
    try { data = JSON.parse(text); }
    catch { data = { raw: text }; }

    // rewrap with your branding, drop Altaf's developer block
    const out = {
      success: data.success ?? false,
      ...BRAND,
      tool,
      query: q,
      key,
      response_format: "json",
      credits: data.credits || null,
      file: data.file ?? null,
      result: data.result || null,
      result_type: data.result_type || "json",
      duration_ms: data.duration_ms ?? (Date.now() - started),
      upstream_status: r.status
    };

    return res.status(r.status === 200 ? 200 : 200).json(out);
  } catch (e) {
    return res.status(502).json({
      success: false,
      ...BRAND,
      tool,
      query: q,
      error: "upstream_failure",
      message: String(e).slice(0, 300)
    });
  }
}
