"""
train_model.py — Train the Random Forest career prediction model.
Run this once: python train_model.py
"""
import os
import json
import pickle
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

# ─── Career labels ───────────────────────────────────────────────────────────
CAREER_LABELS = [
    "Science & Technology",    # 0
    "Medicine & Healthcare",   # 1
    "Commerce & Finance",      # 2
    "Arts & Humanities",       # 3
    "Law & Social Sciences",   # 4
    "Design & Creative Arts",  # 5
    "Sports & Fitness",        # 6
]

# Stream recommendations per career
STREAM_MAP = {
    "Science & Technology": {
        "stream": "Science",
        "subjects": ["Physics", "Chemistry", "Mathematics", "Computer Science / Biology"],
        "careers": ["Software Engineer", "Data Scientist", "Aerospace Engineer", "Robotics Engineer"]
    },
    "Medicine & Healthcare": {
        "stream": "Science",
        "subjects": ["Physics", "Chemistry", "Biology", "Psychology (optional)"],
        "careers": ["Doctor (MBBS)", "Pharmacist", "Nurse", "Biomedical Researcher"]
    },
    "Commerce & Finance": {
        "stream": "Commerce",
        "subjects": ["Accountancy", "Business Studies", "Economics", "Mathematics (optional)"],
        "careers": ["Chartered Accountant", "Investment Banker", "Entrepreneur", "Financial Analyst"]
    },
    "Arts & Humanities": {
        "stream": "Arts / Humanities",
        "subjects": ["History", "Political Science", "Sociology", "English Literature"],
        "careers": ["Journalist", "UPSC Officer", "Lawyer", "Historian"]
    },
    "Law & Social Sciences": {
        "stream": "Arts / Commerce",
        "subjects": ["Political Science", "Economics", "Sociology", "Legal Studies"],
        "careers": ["Advocate", "Judge", "Policy Analyst", "Social Worker"]
    },
    "Design & Creative Arts": {
        "stream": "Arts / Science (Architecture)",
        "subjects": ["Fine Arts", "English", "Computer Applications", "Physics (for Architecture)"],
        "careers": ["Graphic Designer", "Architect", "Fashion Designer", "UX/UI Designer"]
    },
    "Sports & Fitness": {
        "stream": "Physical Education / Science",
        "subjects": ["Physical Education", "Biology", "Psychology", "Nutrition"],
        "careers": ["Professional Athlete", "Sports Coach", "Physiotherapist", "Sports Psychologist"]
    }
}

np.random.seed(42)
N = 800  # synthetic data points


def generate_dataset():
    """Generate synthetic student dataset."""
    records = []

    for i in range(N):
        # career label (ground truth) — weighted toward common ones
        label = np.random.choice(len(CAREER_LABELS), p=[0.25, 0.18, 0.20, 0.12, 0.10, 0.10, 0.05])

        # ── Subject marks (0–100) — correlated with career ──────────────────
        base = {
            0: {"math": 80, "science": 82, "english": 65, "social": 60, "lang": 60},   # tech
            1: {"math": 72, "science": 88, "english": 68, "social": 65, "lang": 65},   # medical
            2: {"math": 75, "science": 60, "english": 70, "social": 72, "lang": 68},   # commerce
            3: {"math": 55, "science": 50, "english": 85, "social": 82, "lang": 80},   # arts
            4: {"math": 60, "science": 58, "english": 80, "social": 85, "lang": 75},   # law
            5: {"math": 62, "science": 65, "english": 75, "social": 70, "lang": 68},   # design
            6: {"math": 50, "science": 68, "english": 60, "social": 58, "lang": 55},   # sports
        }[label]

        def mark(base_val):
            return float(np.clip(np.random.normal(base_val, 8), 30, 100))

        row = {
            "math_9":    mark(base["math"]),
            "science_9": mark(base["science"]),
            "english_9": mark(base["english"]),
            "social_9":  mark(base["social"]),
            "lang_9":    mark(base["lang"]),
            "math_10":   mark(base["math"] + 2),
            "science_10":mark(base["science"] + 2),
            "english_10":mark(base["english"] + 2),
            "social_10": mark(base["social"] + 2),
            "lang_10":   mark(base["lang"] + 2),
        }

        # ── Psychological score (avg of 20 psych answers, each 1–4) ─────────
        psych_base = {0: 3.2, 1: 3.0, 2: 2.8, 3: 3.1, 4: 3.3, 5: 3.2, 6: 3.0}[label]
        row["psych_score"] = float(np.clip(np.random.normal(psych_base, 0.4), 1, 4))

        # ── Academic quiz score (0–40) ────────────────────────────────────────
        acad_base = {0: 34, 1: 30, 2: 28, 3: 22, 4: 25, 5: 26, 6: 20}[label]
        row["academic_score"] = float(np.clip(np.random.normal(acad_base, 5), 0, 40))

        # ── Real-life score (0–40) ────────────────────────────────────────────
        rl_base = {0: 30, 1: 32, 2: 30, 3: 28, 4: 35, 5: 28, 6: 25}[label]
        row["reallife_score"] = float(np.clip(np.random.normal(rl_base, 5), 0, 40))

        # ── Interest score (0–40) — highest weight for matching career ───────
        int_base = {0: 38, 1: 35, 2: 34, 3: 36, 4: 32, 5: 37, 6: 30}[label]
        row["interest_score"] = float(np.clip(np.random.normal(int_base, 4), 0, 40))

        # ── Interest flags (1 hot-ish) ────────────────────────────────────────
        for j, name in enumerate(["tech_interest", "medical_interest", "commerce_interest",
                                   "arts_interest", "sports_interest"]):
            row[name] = 1.0 if label == [0, 1, 2, 3, 6][j] else float(np.random.randint(0, 2))

        row["label"] = label
        records.append(row)

    return pd.DataFrame(records)


def train():
    df = generate_dataset()

    feature_cols = [c for c in df.columns if c != "label"]
    X = df[feature_cols].values
    y = df["label"].values

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    clf = RandomForestClassifier(n_estimators=200, max_depth=12, random_state=42, class_weight="balanced")
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    print("=== Model Evaluation ===")
    print(classification_report(y_test, y_pred, target_names=CAREER_LABELS))

    # Save model artifacts
    save_dir = os.path.dirname(__file__)
    with open(os.path.join(save_dir, "career_model.pkl"), "wb") as f:
        pickle.dump(clf, f)

    with open(os.path.join(save_dir, "feature_cols.pkl"), "wb") as f:
        pickle.dump(feature_cols, f)

    with open(os.path.join(save_dir, "career_labels.json"), "w") as f:
        json.dump(CAREER_LABELS, f)

    with open(os.path.join(save_dir, "stream_map.json"), "w") as f:
        json.dump(STREAM_MAP, f)

    print("✅ Model saved to career_model.pkl")


if __name__ == "__main__":
    train()
