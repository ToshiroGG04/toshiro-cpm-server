# TOSHIRO CPM Server

A simple status/configuration API for the TOSHIRO CPM project.

## Endpoints

- `GET /` — confirms the API is running.
- `GET /health` — health check.
- `GET /api/toshiro/status` — reports whether the King Rank feature is enabled.

Example status response:

```json
{
  "ok": true,
  "service": "TOSHIRO CPM",
  "king_rank_enabled": false
}
```

## Deploy on Render

1. Create a GitHub repository named `toshiro-cpm-server`.
2. Upload these files to the repository root.
3. In Render, choose **New + → Blueprint** and connect the repository.
4. Deploy the blueprint.
5. In the Render service environment settings, set `KING_RANK_ENABLED` to `true` only when the feature is implemented and authorized; otherwise leave it `false`.

This starter provides status/configuration only. It does not grant in-game rank, modify game accounts, or collect player passwords. Do not send game-account passwords to this API.
