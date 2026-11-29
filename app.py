import os
from flask import Flask, jsonify

app = Flask(__name__)

def king_rank_enabled():
    return os.getenv("KING_RANK_ENABLED", "false").strip().lower() in {
        "1", "true", "yes", "on"
    }

@app.get("/")
def home():
    return jsonify({
        "ok": True,
        "service": "TOSHIRO CPM",
        "message": "TOSHIRO CPM API is running"
    })

@app.get("/health")
def health():
    return jsonify({"ok": True, "service": "TOSHIRO CPM"}), 200

@app.get("/api/toshiro/status")
def status():
    return jsonify({
        "ok": True,
        "service": "TOSHIRO CPM",
        "king_rank_enabled": king_rank_enabled()
    })

if __name__ == "__main__":
    port = int(os.getenv("PORT", "10000"))
    app.run(host="0.0.0.0", port=port)
