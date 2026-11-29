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

const PRETTY = {
  "Content-Type": "application/json; charset=utf-8",
  "Content-Encoding": "identity",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization"
};

function send(res, status, obj) {
  for (const [k, v] of Object.entries(PRETTY)) res.setHeader(k, v);
  res.status(status).send(JSON.stringify(obj, null, 2));
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(204).end();

  const { tool = "veh2num", key = "Demo", q } = req.query || {};

  if (!q) {
    return send(res, 400, {
      success: false,
      ...BRAND,
      error: "missing query param: q",
      example: "/lookup?tool=veh2num&key=Demo&q=DL9C0001"
    });
  }

  const started = Date.now();

  try {
    const url = `${UPSTREAM}?tool=${encodeURIComponent(tool)}&key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}`;
    const r = await fetch(url, {
      headers: { "User-Agent": "SeongXVehicleOsint/1.0", "Accept": "application/json" }
    });

    const text = await r.text();
    let data;
    try { data = JSON.parse(text); }
    catch { data = { raw: text }; }

    return send(res, 200, {
      success: data.success ?? false,
      ...BRAND,
      tool_name: data.tool ?? tool,
      query: q,
      key,
      response_format: "json",
      credits: data.credits || null,
      file: data.file ?? null,
      result: data.result || null,
      result_type: data.result_type || "json",
      duration_ms: data.duration_ms ?? (Date.now() - started),
      upstream_status: r.status
    });
  } catch (e) {
    return send(res, 502, {
      success: false,
      ...BRAND,
      tool,
      query: q,
      error: "upstream_failure",
      message: String(e).slice(0, 300)
    });
  }
}
