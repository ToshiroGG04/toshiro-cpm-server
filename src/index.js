
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method;

    if (method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/") {
      return json({ service: "TOSHIRO CPM", ok: true });
    }

    if (url.pathname === "/health") {
      return json({ ok: true });
    }

    if (url.pathname === "/api/toshiro/status" && method === "GET") {
      const value = await env.TOSHIRO_KV.get("king_rank_enabled");

      return json({
        ok: true,
        service: "TOSHIRO CPM",
        king_rank_enabled: value === "true"
      });
    }

    if (
      url.pathname === "/api/toshiro/admin/king-rank" &&
      method === "POST"
    ) {
      const auth = request.headers.get("Authorization");

      if (!env.ADMIN_TOKEN ||
          auth !== `Bearer ${env.ADMIN_TOKEN}`) {
        return json({ ok: false, error: "Unauthorized" }, 401);
      }

      let body;

      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: "Invalid JSON" }, 400);
      }

      if (
        body.toshiro !== "TOSHIRO" ||
        typeof body.email !== "string" ||
        typeof body.password !== "string" ||
        !body.email.trim() ||
        !body.password
      ) {
        return json({
          ok: false,
          error: "Invalid TOSHIRO request format"
        }, 400);
      }

      return json({
        ok: true,
        service: "TOSHIRO CPM",
        message: "Request format verified",
        game_authentication: false,
        king_rank_activated: false
      });
    }

    return json({ ok: false, error: "Not Found" }, 404);
  }
};


    if (url.pathname === "/api/toshiro/status" && method === "GET") {
      const value = await env.TOSHIRO_KV.get("king_rank_enabled");

      return json({
        ok: true,
        service: "TOSHIRO CPM",
        king_rank_enabled: value === "true"
      });
    }

    if (
      url.pathname === "/api/toshiro/admin/king-rank" &&
      method === "POST"
    ) {
      const auth = request.headers.get("Authorization");
      const expected = env.ADMIN_TOKEN;

      if (!expected || auth !== `Bearer ${expected}`) {
        return json({
          ok: false,
          error: "Unauthorized"
        }, 401);
      }

      let body;

      try {
        body = await request.json();
      } catch {
        return json({
          ok: false,
          error: "Invalid JSON"
        }, 400);
      }

      if (typeof body.enabled !== "boolean") {
        return json({
          ok: false,
          error: "enabled must be true or false"
        }, 400);
      }

      await env.TOSHIRO_KV.put(
        "king_rank_enabled",
        String(body.enabled)
      );

      return json({
        ok: true,
        service: "TOSHIRO CPM",
        king_rank_enabled: body.enabled
      });
    }

    return json({
      ok: false,
      error: "Not Found"
    }, 404);
  }
};
