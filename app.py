from pathlib import Path
from flask import Flask, abort, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
SITE_DIR = BASE_DIR / "site"

app = Flask(__name__, static_folder=None)

@app.get("/")
def home():
    return send_from_directory(SITE_DIR, "index.html")

@app.get("/health")
def health():
    return {"status": "ok", "message": "Wedding invitation website is running."}

@app.get("/<path:filename>")
def website_files(filename):
    # Serve CSS, JavaScript, images, fonts and music from the site folder.
    target = (SITE_DIR / filename).resolve()
    if SITE_DIR.resolve() not in target.parents and target != SITE_DIR.resolve():
        abort(404)
    if not target.is_file():
        abort(404)
    return send_from_directory(SITE_DIR, filename)

if __name__ == "__main__":
    port = int(__import__("os").environ.get("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=False)
