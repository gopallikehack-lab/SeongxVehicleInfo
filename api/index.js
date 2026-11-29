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

export default function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Content-Encoding", "identity");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Origin", "*");

  res.status(200).send(JSON.stringify({
    ...BRAND,
    endpoints: {
      lookup: {
        method: "GET",
        path: "/lookup",
        params: {
          tool: "veh2num (default) | veh2chassis | veh2engine | num2veh ...",
          key: "Demo or your API key",
          q: "query value (reg number, mobile, chassis, engine)"
        },
        example: "/lookup?tool=veh2num&key=Demo&q=DL9C0001"
      }
    },
    version: "1.0.0"
  }, null, 2));
}
