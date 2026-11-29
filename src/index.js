export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        service: "TOSHIRO CPM",
        ok: true
      });
    }

    if (url.pathname === "/health") {
      return Response.json({ ok: true });
    }

    if (url.pathname === "/api/toshiro/status") {
      return Response.json({
        ok: true,
        service: "TOSHIRO CPM",
        king_rank_enabled:
          env.KING_RANK_ENABLED === "true"
      });
    }

    return Response.json(
      { ok: false, error: "Not Found" },
      { status: 404 }
    );
  }
};
