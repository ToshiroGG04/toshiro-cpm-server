# TOSHIRO CPM Cloudflare Worker

This project is a Cloudflare Worker (JavaScript), not a Flask/Python server.

## Routes
- `GET /` — service welcome/status
- `GET /health` — health check
- `GET /api/toshiro/status` — returns `king_rank_enabled`

## Deploy
Connect this repository to Cloudflare Workers Builds, or use Wrangler.

Build command: `npm install`
Deploy command: `npx wrangler deploy`
Root directory: `/`

Do not use `pip install -r requirements.txt` for this Worker. The old Flask
`app.py`, `requirements.txt`, and `render.yaml` are not needed.

The status endpoint only reports a configuration flag. It does not grant
King Rank in a game or implement an account-changing operation. Keep
`KING_RANK_ENABLED` false until an authorized backend implementation exists.
