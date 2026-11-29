function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, OPTIONS",
      "access-control-allow-headers": "Content-Type"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, OPTIONS",
          "access-control-allow-headers": "Content-Type"
        }
      });
    }

    if (request.method !== "GET") {
      return json({ ok: false, error: "method_not_allowed" }, 405);
    }

    if (url.pathname === "/") {
      return json({
        ok: true,
        service: "TOSHIRO CPM",
        message: "TOSHIRO CPM Worker is running"
      });
    }

    if (url.pathname === "/health") {
      return json({ ok: true, service: "TOSHIRO CPM" });
    }

    if (url.pathname === "/api/toshiro/status") {
      const enabled = String(env.KING_RANK_ENABLED || "false").toLowerCase() === "true";
      return json({
        ok: true,
        service: "TOSHIRO CPM",
        king_rank_enabled: enabled
      });
    }

    return json({ ok: false, error: "not_found" }, 404);
  }
};
