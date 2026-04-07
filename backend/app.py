"""
app.py — Flask application entry point for the Career Guidance API
"""
import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from models import db
from auth import auth_bp
from routes import api_bp


def create_app():
    app = Flask(__name__)

    # ── Configuration ─────────────────────────────────────────────────────────
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    app.config["SQLALCHEMY_DATABASE_URI"] = (
        f"sqlite:///{os.path.join(BASE_DIR, 'database.db')}"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["JWT_SECRET_KEY"] = os.environ.get("JWT_SECRET_KEY", "career-guide-super-secret-2024")
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = False  # tokens don't expire during dev

    # ── Extensions ────────────────────────────────────────────────────────────
    CORS(app, origins=["http://localhost:5173", "http://127.0.0.1:5173"])
    db.init_app(app)
    JWTManager(app)

    # ── Blueprints ────────────────────────────────────────────────────────────
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(api_bp,  url_prefix="/api")

    # ── Create DB tables ──────────────────────────────────────────────────────
    with app.app_context():
        db.create_all()

    @app.route("/")
    def health():
        return {"status": "Career Guidance API running ✅"}, 200

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)
