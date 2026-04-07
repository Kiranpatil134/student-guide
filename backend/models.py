"""
models.py — SQLAlchemy database models for the Career Guidance App
"""
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json

db = SQLAlchemy()


class User(db.Model):
    """Stores registered user accounts."""
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(200), unique=True, nullable=False)
    password_hash = db.Column(db.String(300), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    profile = db.relationship("StudentProfile", backref="user", uselist=False)
    results = db.relationship("TestResult", backref="user", uselist=False)

    def to_dict(self):
        return {"id": self.id, "name": self.name, "email": self.email}


class StudentProfile(db.Model):
    """Stores student academic marks and personal data."""
    __tablename__ = "student_profiles"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)

    # 9th class marks (stored as JSON string)
    marks_9th = db.Column(db.Text, default="{}")
    # 10th class marks (stored as JSON string)
    marks_10th = db.Column(db.Text, default="{}")

    # Interests: comma-separated list
    interests = db.Column(db.Text, default="")
    # Habits: JSON object
    habits = db.Column(db.Text, default="{}")
    # Communication skill rating (1-5)
    communication_skill = db.Column(db.Integer, default=3)
    # Behaviour notes
    behaviour = db.Column(db.String(500), default="")

    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def get_marks_9th(self):
        return json.loads(self.marks_9th or "{}")

    def get_marks_10th(self):
        return json.loads(self.marks_10th or "{}")

    def get_interests(self):
        return self.interests.split(",") if self.interests else []

    def get_habits(self):
        return json.loads(self.habits or "{}")


class TestResult(db.Model):
    """Stores submitted test answers and ML prediction results."""
    __tablename__ = "test_results"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)

    # All 50 answers stored as JSON {question_id: selected_option_index}
    answers = db.Column(db.Text, default="{}")

    # Score breakdown {academic: float, psychological: float, logical: float}
    scores = db.Column(db.Text, default="{}")

    # ML output {careers: [...], stream: str, strengths: [...], weaknesses: [...], tips: [...]}
    career_output = db.Column(db.Text, default="{}")

    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)

    def get_answers(self):
        return json.loads(self.answers or "{}")

    def get_scores(self):
        return json.loads(self.scores or "{}")

    def get_career_output(self):
        return json.loads(self.career_output or "{}")
