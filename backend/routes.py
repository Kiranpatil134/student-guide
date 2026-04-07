"""
routes.py — Main API routes for student profile, test submission, and results.
"""
import json
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, User, StudentProfile, TestResult
from ml.questions import get_all_questions
from ml.predict import predict_careers

api_bp = Blueprint("api", __name__)


@api_bp.route("/questions", methods=["GET"])
def get_questions():
    """Return all test questions (public endpoint)."""
    questions = get_all_questions()
    # Strip correct_index from response to prevent cheating
    safe_questions = [
        {k: v for k, v in q.items() if k != "correct_index" and k != "scores"}
        for q in questions
    ]
    return jsonify({"questions": safe_questions}), 200


@api_bp.route("/student/profile", methods=["POST"])
@jwt_required()
def save_profile():
    """Save or update the student's academic profile."""
    user_id = int(get_jwt_identity())
    data = request.get_json()

    profile = StudentProfile.query.filter_by(user_id=user_id).first()
    if not profile:
        profile = StudentProfile(user_id=user_id)
        db.session.add(profile)

    profile.marks_9th  = json.dumps(data.get("marks_9th", {}))
    profile.marks_10th = json.dumps(data.get("marks_10th", {}))
    profile.interests  = ",".join(data.get("interests", []))
    profile.habits     = json.dumps(data.get("habits", {}))
    profile.communication_skill = int(data.get("communication_skill", 3))
    profile.behaviour  = data.get("behaviour", "")

    db.session.commit()
    return jsonify({"message": "Profile saved successfully"}), 200


@api_bp.route("/student/profile", methods=["GET"])
@jwt_required()
def get_profile():
    """Get the student's profile."""
    user_id = int(get_jwt_identity())
    profile = StudentProfile.query.filter_by(user_id=user_id).first()
    if not profile:
        return jsonify({"profile": None}), 200

    return jsonify({
        "profile": {
            "marks_9th":  profile.get_marks_9th(),
            "marks_10th": profile.get_marks_10th(),
            "interests":  profile.get_interests(),
            "habits":     profile.get_habits(),
            "communication_skill": profile.communication_skill,
            "behaviour":  profile.behaviour,
        }
    }), 200


@api_bp.route("/test/submit", methods=["POST"])
@jwt_required()
def submit_test():
    """
    Submit all test answers, run ML prediction, store and return results.
    Body: { "answers": { "1": 2, "2": 0, ... } }
    """
    user_id = int(get_jwt_identity())
    data = request.get_json()
    answers = data.get("answers", {})

    # Load student marks from profile
    profile = StudentProfile.query.filter_by(user_id=user_id).first()
    marks = {}
    if profile:
        m9  = profile.get_marks_9th()
        m10 = profile.get_marks_10th()
        marks = {
            "math_9":    m9.get("math", 0),
            "science_9": m9.get("science", 0),
            "english_9": m9.get("english", 0),
            "social_9":  m9.get("social", 0),
            "lang_9":    m9.get("lang", 0),
            "math_10":   m10.get("math", 0),
            "science_10":m10.get("science", 0),
            "english_10":m10.get("english", 0),
            "social_10": m10.get("social", 0),
            "lang_10":   m10.get("lang", 0),
        }

    questions = get_all_questions()

    # Run ML prediction
    try:
        result = predict_careers(marks, answers, questions)
    except FileNotFoundError:
        return jsonify({"error": "ML model not trained yet. Run train_model.py first."}), 500

    # Save results to DB (overwrite if exists)
    test_result = TestResult.query.filter_by(user_id=user_id).first()
    if not test_result:
        test_result = TestResult(user_id=user_id)
        db.session.add(test_result)

    test_result.answers       = json.dumps(answers)
    test_result.scores        = json.dumps(result["scores"])
    test_result.career_output = json.dumps(result)
    db.session.commit()

    return jsonify(result), 200


@api_bp.route("/results", methods=["GET"])
@jwt_required()
def get_results():
    """Fetch saved results for the current user."""
    user_id = int(get_jwt_identity())
    test_result = TestResult.query.filter_by(user_id=user_id).first()

    if not test_result:
        return jsonify({"results": None}), 200

    return jsonify(test_result.get_career_output()), 200


@api_bp.route("/user/me", methods=["GET"])
@jwt_required()
def get_me():
    """Return current logged-in user details."""
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify({"user": user.to_dict()}), 200


@api_bp.route("/ai/ask", methods=["POST"])
@jwt_required()
def ai_assistant():
    """AI assistant for career guidance questions based on user's results."""
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    data = request.get_json()
    question = data.get("question", "").strip()

    if not question:
        return jsonify({"error": "Question cannot be empty"}), 400

    # Get user's results
    test_result = TestResult.query.filter_by(user_id=user_id).first()
    if not test_result:
        return jsonify({"error": "No test results found"}), 404

    result_data = test_result.get_career_output()
    top_career = result_data.get("careers", [{}])[0].get("career", "your chosen career")

    # Rule-based AI responses
    response_text = generate_ai_response(question, result_data, user.name, top_career)

    return jsonify({
        "question": question,
        "answer": response_text,
        "career": top_career
    }), 200


@api_bp.route("/results/download-pdf", methods=["GET"])
@jwt_required()
def download_results_pdf():
    """Generate and download results as PDF."""
    from flask import make_response
    from io import BytesIO
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
        from reportlab.lib.units import inch
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
        from reportlab.lib import colors
    except ImportError:
        return jsonify({"error": "PDF generation library not installed"}), 500

    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    test_result = TestResult.query.filter_by(user_id=user_id).first()

    if not test_result:
        return jsonify({"error": "No results to download"}), 404

    result_data = test_result.get_career_output()

    # Create PDF
    pdf_buffer = BytesIO()
    doc = SimpleDocTemplate(pdf_buffer, pagesize=A4, topMargin=0.5*inch, bottomMargin=0.5*inch)
    styles = getSampleStyleSheet()
    story = []

    # Title
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#2563eb'),
        spaceAfter=30,
        alignment=1
    )
    story.append(Paragraph("Career Guidance Assessment Report", title_style))
    story.append(Spacer(1, 0.2*inch))

    # User info
    info_data = [[f"Student: {user.name}", f"Email: {user.email}"], 
                 [f"Generated: {test_result.submitted_at.strftime('%Y-%m-%d %H:%M')}", ""]]
    info_table = Table(info_data, colWidths=[3*inch, 3*inch])
    info_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#f0f9ff')),
        ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
    ]))
    story.append(info_table)
    story.append(Spacer(1, 0.3*inch))

    # Top 3 careers
    story.append(Paragraph("Top Career Recommendations", styles['Heading2']))
    careers_data = [["Career Path", "Compatibility", "Stream", "Key Subjects"]]
    for c in result_data.get("careers", [])[:3]:
        careers_data.append([
            c.get("career", ""),
            f"{c.get('confidence', 0)}%",
            c.get("stream", ""),
            ", ".join(c.get("subjects", [])[:2])
        ])
    careers_table = Table(careers_data, colWidths=[2*inch, 1.2*inch, 1.3*inch, 1.5*inch])
    careers_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#2563eb')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 11),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    story.append(careers_table)
    story.append(Spacer(1, 0.2*inch))

    # Scores breakdown
    story.append(Paragraph("Performance Scores", styles['Heading2']))
    scores = result_data.get("scores", {})
    scores_data = [["Score Category", "Percentage"]]
    for key, val in scores.items():
        scores_data.append([key.replace("_", " ").title(), f"{val}%"])
    scores_table = Table(scores_data, colWidths=[3*inch, 2*inch])
    scores_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#059669')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    story.append(scores_table)
    story.append(Spacer(1, 0.2*inch))

    # Strengths & Weaknesses
    story.append(Paragraph("Strengths & Areas for Improvement", styles['Heading2']))
    story.append(Paragraph("<b>Strengths:</b>", styles['Normal']))
    for strength in result_data.get("strengths", []):
        story.append(Paragraph(f"• {strength}", styles['Normal']))
    story.append(Spacer(1, 0.1*inch))
    story.append(Paragraph("<b>Areas to Improve:</b>", styles['Normal']))
    for weakness in result_data.get("weaknesses", []):
        story.append(Paragraph(f"• {weakness}", styles['Normal']))
    story.append(Spacer(1, 0.2*inch))

    # Tips
    story.append(Paragraph("Personalized Tips", styles['Heading2']))
    for i, tip in enumerate(result_data.get("tips", [])[:5], 1):
        story.append(Paragraph(f"<b>{i}.</b> {tip}", styles['Normal']))

    # Build PDF
    doc.build(story)
    pdf_buffer.seek(0)

    response = make_response(pdf_buffer.getvalue())
    response.headers['Content-Disposition'] = f'attachment; filename="CareerGuidance_{user.id}_{test_result.submitted_at.strftime("%Y%m%d")}.pdf"'
    response.headers['Content-Type'] = 'application/pdf'
    return response


def generate_ai_response(question: str, result_data: dict, user_name: str, top_career: str) -> str:
    """Generate AI response based on user question and their results."""
    q_lower = question.lower()

    # Extract useful data
    scores = result_data.get("scores", {})
    careers = result_data.get("careers", [])
    strengths = result_data.get("strengths", [])
    weaknesses = result_data.get("weaknesses", [])
    tips = result_data.get("tips", [])

    # Question routing
    if any(w in q_lower for w in ["what", "career", "which", "best", "should i choose"]):
        subjects = careers[0].get("subjects", []) if careers else []
        roles = careers[0].get("example_roles", []) if careers else []
        return (f"Based on your assessment, {top_career} is your best match! "
                f"You scored well in this area. "
                f"To pursue this, focus on: {', '.join(subjects[:2] if subjects else ['core subjects'])}. "
                f"This can lead to roles like: {', '.join(roles[:3] if roles else ['various opportunities'])}. "
                f"Start by excelling in these subjects and exploring internships in this field.")

    elif any(w in q_lower for w in ["improve", "weak", "work on", "better", "develop"]):
        if weaknesses:
            return (f"Hi {user_name}! Your assessment shows areas to focus on: {', '.join(weaknesses[:2])}. "
                    f"Here's what I recommend: 1) Take extra classes or online courses, 2) Practice consistently, "
                    f"3) Find a mentor in this area, 4) Join study groups. "
                    f"Remember, improvement is a journey. Start small and build up!")
        return "You're doing great! Keep leveraging your strengths."

    elif any(w in q_lower for w in ["stream", "subjects", "choose stream", "commerce", "science", "arts"]):
        stream = careers[0].get("stream", "Science") if careers else "Science"
        subjects = careers[0].get("subjects", []) if careers else []
        return (f"For your top career path ({top_career}), the recommended stream is: {stream}. "
                f"Key subjects to take: {', '.join(subjects[:4] if subjects else ['major subjects'])}. "
                f"This combination will give you the strongest foundation for your career goals.")

    elif any(w in q_lower for w in ["score", "performance", "marks", "how did i do"]):
        avg_score = sum(scores.values()) / len(scores) if scores else 0
        return (f"Great! Your overall performance score is {avg_score:.1f}%. "
                f"Breakdown: Academic {scores.get('academic_marks', 0)}%, "
                f"Psychological {scores.get('psychological', 0)}%, "
                f"Academic Quiz {scores.get('academic_quiz', 0)}%, "
                f"Practical {scores.get('practical', 0)}%. "
                f"Focus on boosting your weaker areas!")

    elif any(w in q_lower for w in ["strengths", "strong", "good at", "excel"]):
        if strengths:
            return (f"Excellent! Your key strengths are: {', '.join(strengths[:3])}. "
                    f"These are your competitive advantages! Build on these to differentiate yourself "
                    f"in your chosen career. Highlight these in interviews and applications.")
        return "You have a balanced skill set across multiple areas!"

    elif any(w in q_lower for w in ["tips", "advice", "how to", "guide", "help"]):
        tip_response = f"Here are my top tips for {user_name}:\n"
        for i, tip in enumerate(tips[:4], 1):
            tip_response += f"{i}. {tip}\n"
        return tip_response.strip()

    elif any(w in q_lower for w in ["other careers", "alternatives", "options", "different", "explore"]):
        alt_career = careers[1].get("career", "") if len(careers) > 1 else ""
        if alt_career:
            alt_stream = careers[1].get("stream", "")
            return (f"Great question! Your second-best match is {alt_career} (stream: {alt_stream}). "
                    f"You have flexibility here. If {top_career} doesn't feel right, "
                    f"{alt_career} is a solid alternative with {careers[1].get('confidence', 0)}% compatibility.")
        return f"Your top match {top_career} is significantly stronger than other options, but keep exploring!"

    else:
        return (f"Hi {user_name}! Based on your career assessment, you're a great fit for {top_career}. "
                f"Feel free to ask me about your career path, stream selection, skills to develop, "
                f"or how to improve your scores. I'm here to help guide your decision!")

