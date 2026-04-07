"""
predict.py — Load the trained model and make career predictions.
"""
import os
import json
import pickle
import numpy as np

_dir = os.path.dirname(__file__)


def _load_artifacts():
    with open(os.path.join(_dir, "career_model.pkl"), "rb") as f:
        model = pickle.load(f)
    with open(os.path.join(_dir, "feature_cols.pkl"), "rb") as f:
        feature_cols = pickle.load(f)
    with open(os.path.join(_dir, "career_labels.json")) as f:
        labels = json.load(f)
    with open(os.path.join(_dir, "stream_map.json")) as f:
        stream_map = json.load(f)
    return model, feature_cols, labels, stream_map


def build_feature_vector(marks: dict, answers: dict, questions: list) -> dict:
    """
    Build a feature dict from raw marks + answer dict.

    marks = {
        "math_9": 80, "science_9": 75, "english_9": 70,
        "social_9": 65, "lang_9": 60,
        "math_10": 85, "science_10": 78, "english_10": 72,
        "social_10": 67, "lang_10": 63
    }
    answers = { "1": 2, "2": 3, ... }  (question_id: selected option index 0-based)
    """
    feats = {}

    # Subject marks (use 0 if not provided)
    for key in ["math_9", "science_9", "english_9", "social_9", "lang_9",
                "math_10", "science_10", "english_10", "social_10", "lang_10"]:
        feats[key] = float(marks.get(key, 0))

    # Psychological score: avg score of psych questions (ids 1-20)
    psych_scores = []
    for q in questions:
        if q["category"] == "psychological":
            ans_idx = answers.get(str(q["id"]))
            if ans_idx is not None:
                psych_scores.append(q["scores"][ans_idx])
    feats["psych_score"] = float(np.mean(psych_scores)) if psych_scores else 2.5

    # Academic score: sum of academic correct scores (ids 21-30)
    acad_total = 0
    for q in questions:
        if q["category"] == "academic":
            ans_idx = answers.get(str(q["id"]))
            if ans_idx is not None:
                acad_total += q["scores"][ans_idx]
    feats["academic_score"] = float(acad_total)

    # Real-life score: sum of reallife scores (ids 31-40)
    rl_total = 0
    for q in questions:
        if q["category"] == "reallife":
            ans_idx = answers.get(str(q["id"]))
            if ans_idx is not None:
                rl_total += q["scores"][ans_idx]
    feats["reallife_score"] = float(rl_total)

    # Interest score: sum of interest scores (ids 41-50)
    int_total = 0
    for q in questions:
        if q["category"] == "interest":
            ans_idx = answers.get(str(q["id"]))
            if ans_idx is not None:
                int_total += q["scores"][ans_idx]
    feats["interest_score"] = float(int_total)

    # Interest flags (based on interest question answers)
    tech_score = med_score = com_score = arts_score = sports_score = 0
    for q in questions:
        if q["category"] == "interest":
            ans_idx = answers.get(str(q["id"]))
            if ans_idx is not None:
                if ans_idx == 0:
                    tech_score += 1
                elif ans_idx == 1:
                    arts_score += 1
                elif ans_idx == 2:
                    med_score += 1
                elif ans_idx == 3:
                    com_score += 1

    total_interest_qs = sum(1 for q in questions if q["category"] == "interest") or 1
    feats["tech_interest"] = tech_score / total_interest_qs
    feats["medical_interest"] = med_score / total_interest_qs
    feats["commerce_interest"] = com_score / total_interest_qs
    feats["arts_interest"] = arts_score / total_interest_qs
    feats["sports_interest"] = sports_score / total_interest_qs

    return feats


def compute_score_breakdown(feats: dict) -> dict:
    """Return percentage scores for each section (0–100)."""
    avg_marks = np.mean([feats.get(k, 0) for k in
                         ["math_9", "science_9", "english_9", "social_9", "lang_9",
                          "math_10", "science_10", "english_10", "social_10", "lang_10"]])

    psych_pct = ((feats.get("psych_score", 2.5) - 1) / 3) * 100
    academic_pct = (feats.get("academic_score", 0) / 40) * 100
    reallife_pct = (feats.get("reallife_score", 0) / 40) * 100

    return {
        "academic_marks":   round(float(avg_marks), 1),
        "psychological":    round(float(psych_pct), 1),
        "academic_quiz":    round(float(academic_pct), 1),
        "practical":        round(float(reallife_pct), 1),
    }


def predict_careers(marks: dict, answers: dict, questions: list) -> dict:
    """
    Run prediction and return full result payload.
    """
    model, feature_cols, labels, stream_map = _load_artifacts()

    feats = build_feature_vector(marks, answers, questions)
    X = np.array([[feats.get(col, 0) for col in feature_cols]])

    proba = model.predict_proba(X)[0]
    top3_idx = np.argsort(proba)[::-1][:3]

    top3_careers = [
        {
            "career": labels[i],
            "confidence": round(float(proba[i]) * 100, 1),
            "stream": stream_map[labels[i]]["stream"],
            "subjects": stream_map[labels[i]]["subjects"],
            "example_roles": stream_map[labels[i]]["careers"],
        }
        for i in top3_idx
    ]

    scores = compute_score_breakdown(feats)

    # Strengths & Weaknesses
    strengths, weaknesses = analyze_strengths(feats, scores)
    tips = generate_tips(weaknesses, top3_careers[0]["career"])

    return {
        "careers": top3_careers,
        "scores": scores,
        "strengths": strengths,
        "weaknesses": weaknesses,
        "tips": tips,
    }


def analyze_strengths(feats: dict, scores: dict) -> tuple:
    """Rule-based strengths and weaknesses analysis."""
    strengths = []
    weaknesses = []

    if scores["academic_marks"] >= 75:
        strengths.append("Strong academic performance across subjects")
    else:
        weaknesses.append("Academic marks need improvement — focus on weaker subjects")

    if scores["psychological"] >= 65:
        strengths.append("Good emotional resilience and stress management")
    else:
        weaknesses.append("Stress management and mental resilience need attention")

    if scores["academic_quiz"] >= 65:
        strengths.append("Excellent logical and analytical thinking ability")
    else:
        weaknesses.append("Logical reasoning and problem-solving skills need practice")

    if scores["practical"] >= 65:
        strengths.append("Great practical intelligence and ethical decision-making")
    else:
        weaknesses.append("Real-life decision-making and situational judgement needs work")

    avg_marks = scores["academic_marks"]
    if feats.get("math_10", 0) >= 80:
        strengths.append("Strong foundation in Mathematics")
    if feats.get("science_10", 0) >= 80:
        strengths.append("Excellent grasp of Science concepts")
    if feats.get("english_10", 0) >= 80:
        strengths.append("Proficient in English language skills")

    if feats.get("math_10", 0) < 55:
        weaknesses.append("Mathematics in 10th class needs significant improvement")
    if feats.get("science_10", 0) < 55:
        weaknesses.append("Science in 10th class requires more attention")

    return strengths[:5], weaknesses[:4]


def generate_tips(weaknesses: list, top_career: str) -> list:
    """Generate personalized study and career tips."""
    tips = [
        f"Explore resources and online courses related to {top_career}",
        "Create a daily study schedule — consistency beats cramming",
        "Join clubs or communities aligned with your top career choice",
        "Practice mindfulness for 10 minutes each day to reduce stress",
        "Talk to a school counselor or mentor about your career goals",
    ]
    if any("Mathematics" in w for w in weaknesses):
        tips.append("Practice 5 math problems daily — Khan Academy is free and excellent")
    if any("Science" in w for w in weaknesses):
        tips.append("Watch NCERT video lectures for Science to strengthen concepts")
    if any("stress" in w.lower() for w in weaknesses):
        tips.append("Try the 4-7-8 breathing technique before exams to calm anxiety")
    return tips[:6]
