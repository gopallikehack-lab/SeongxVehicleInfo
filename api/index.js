const branding = {
    tool: "SeongxVehicleInfo",
    developer: "Seong Je Gium",
    channel: "https://t.me/black_hats_Op",
    owner: "https://t.me/SeongEra"
};

const vehicles = [
    {
        manufacturer: "NISSAN",
        model: "SUNNY",
        variant: "1.5 XV",
        fuel_type: "PETROL",
        engine_capacity: "1498 cc",
        body_type: "Motor Car (LMV)",
        seats: 5
    }
];

export default function handler(req, res) {
    function send(status, data) {
        res.setHeader(
            "Content-Type",
            "application/json; charset=utf-8"
        );

        res.setHeader("Cache-Control", "no-store");

        return res.status(status).send(
            JSON.stringify(data, null, 4)
        );
    }

    try {
        const url = new URL(req.url, "http://localhost");
        const q = url.searchParams.get("q")?.trim();

        if (!q) {
            return send(200, {
                success: true,
                status: "Online",
                ...branding,
                version: "1.0.0",
                usage: "/?q=Nissan%20Sunny"
            });
        }

        const start = Date.now();

        const results = vehicles.filter(vehicle =>
            `${vehicle.manufacturer} ${vehicle.model}`
                .toLowerCase()
                .includes(q.toLowerCase())
        );

        return send(results.length ? 200 : 404, {
            ...branding,
            success: results.length > 0,
            response_format: "json",
            result: {
                vehicles: results
            },
            result_type: "json",
            duration_ms: Date.now() - start
        });

    } catch {
        return send(500, {
            ...branding,
            success: false,
            error: "Internal server error"
        });
    }
}
