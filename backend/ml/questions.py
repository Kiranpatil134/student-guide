"""
questions.py — All MCQ questions for the Career Guidance Test
Categories:
  - psychological (20 questions): personality, stress, decision-making
  - academic     (10 questions): logic, math, science
  - reallife     (10 questions): situational, ethics, problem-solving
  - interest     (10 questions): career interest mapping

Each question has:
  id, category, text, options (list of strings), scores (list of ints, one per option)
  For academic/reallife: correct_index marks the right answer
"""

QUESTIONS = [
    # ─────────────────────────────────────────────
    # PSYCHOLOGICAL QUESTIONS (1–20)
    # Higher score = healthier trait for each question
    # ─────────────────────────────────────────────
    {
        "id": 1,
        "category": "psychological",
        "text": "When you face a difficult problem, you usually:",
        "options": [
            "Avoid it and hope it resolves itself",
            "Ask someone for help immediately",
            "Think it through step by step on your own",
            "Try multiple approaches until something works"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 2,
        "category": "psychological",
        "text": "How do you feel before an important exam?",
        "options": [
            "Very anxious — I can't sleep or eat",
            "Somewhat nervous but I manage",
            "Mostly calm with some butterflies",
            "Completely calm and confident"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 3,
        "category": "psychological",
        "text": "When you make a big mistake, you:",
        "options": [
            "Blame yourself for a long time",
            "Feel bad briefly, then move on",
            "Analyze what went wrong and learn from it",
            "Immediately plan how to fix it"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 4,
        "category": "psychological",
        "text": "Which best describes your decision-making style?",
        "options": [
            "I let others decide for me",
            "I decide quickly without much thought",
            "I weigh pros and cons before deciding",
            "I gather all information, then decide carefully"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 5,
        "category": "psychological",
        "text": "How do you usually handle stress?",
        "options": [
            "I shut down and can't function",
            "I distract myself (games, social media)",
            "I talk to friends or family",
            "I exercise, meditate, or use a hobby"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 6,
        "category": "psychological",
        "text": "When working in a group project, you prefer to:",
        "options": [
            "Do as little as possible",
            "Follow instructions given by the leader",
            "Contribute equally and collaborate",
            "Take charge and organize the whole group"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 7,
        "category": "psychological",
        "text": "How often do you set personal goals?",
        "options": [
            "Never — I just go with the flow",
            "Rarely — only when forced",
            "Sometimes — for important things",
            "Always — I plan short and long-term goals"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 8,
        "category": "psychological",
        "text": "When you receive criticism, you:",
        "options": [
            "Get defensive and upset",
            "Feel hurt but say nothing",
            "Listen carefully but sometimes disagree",
            "Welcome it as an opportunity to improve"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 9,
        "category": "psychological",
        "text": "How do you feel about trying new experiences?",
        "options": [
            "I avoid them — I prefer routine",
            "I'm hesitant but sometimes try",
            "I'm open if there's a good reason",
            "I actively seek out new experiences"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 10,
        "category": "psychological",
        "text": "When you are bored, you typically:",
        "options": [
            "Just sit and do nothing",
            "Browse social media endlessly",
            "Find a book, show, or hobby",
            "Start a new project or learn something"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 11,
        "category": "psychological",
        "text": "How well do you manage your time?",
        "options": [
            "Very poorly — always late or missing things",
            "Somewhat poorly — occasional delays",
            "Fairly well — I meet most deadlines",
            "Very well — I prioritize and plan ahead"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 12,
        "category": "psychological",
        "text": "How do you feel about public speaking or presenting?",
        "options": [
            "Terrified — I avoid it completely",
            "Very uncomfortable but I manage",
            "Bit nervous but I can handle it",
            "Confident and enjoy it"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 13,
        "category": "psychological",
        "text": "Which statement best describes you?",
        "options": [
            "I give up easily when things get hard",
            "I try for a while but give up if stuck",
            "I persist but sometimes need encouragement",
            "I never give up — challenges motivate me"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 14,
        "category": "psychological",
        "text": "How do you feel when others share their problems with you?",
        "options": [
            "Uncomfortable — I don't know what to say",
            "I listen but don't engage much",
            "I listen and offer general advice",
            "I listen carefully and try to genuinely help"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 15,
        "category": "psychological",
        "text": "How creative do you think you are?",
        "options": [
            "Not at all creative",
            "Slightly creative in specific areas",
            "Moderately creative in many areas",
            "Very creative — I love inventing new ideas"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 16,
        "category": "psychological",
        "text": "When you fail at something important, you:",
        "options": [
            "Give up and stop trying",
            "Feel very demotivated for a long time",
            "Take a break then try again differently",
            "Immediately analyze the failure and retry"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 17,
        "category": "psychological",
        "text": "How do you usually approach studying?",
        "options": [
            "I cram the night before exams",
            "I study only when tests are near",
            "I study regularly with some revision",
            "I study consistently with a planned schedule"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 18,
        "category": "psychological",
        "text": "How important is money in your future career choice?",
        "options": [
            "Most important — I choose only high-paying fields",
            "Very important — one of the top factors",
            "Important but balanced with interest",
            "Not the main factor — passion comes first"
        ],
        "scores": [1, 2, 3, 4]  # Higher = more values-driven
    },
    {
        "id": 19,
        "category": "psychological",
        "text": "How do you handle situations where two friends are fighting?",
        "options": [
            "I ignore it — not my problem",
            "I take one person's side",
            "I listen to both sides and stay neutral",
            "I actively try to mediate and resolve the conflict"
        ],
        "scores": [1, 2, 3, 4]
    },
    {
        "id": 20,
        "category": "psychological",
        "text": "How confident are you about your future career choice?",
        "options": [
            "Completely lost — no idea what I want",
            "Have a vague idea but very uncertain",
            "Have a general direction but need clarity",
            "Know exactly what I want and am working toward it"
        ],
        "scores": [1, 2, 3, 4]
    },

    # ─────────────────────────────────────────────
    # ACADEMIC / LOGIC QUESTIONS (21–30)
    # correct_index is 0-based
    # ─────────────────────────────────────────────
    {
        "id": 21,
        "category": "academic",
        "text": "If a train travels 60 km in 45 minutes, what is its speed in km/h?",
        "options": ["60 km/h", "80 km/h", "75 km/h", "90 km/h"],
        "scores": [0, 4, 0, 0],
        "correct_index": 1
    },
    {
        "id": 22,
        "category": "academic",
        "text": "Which of the following is NOT a renewable energy source?",
        "options": ["Solar power", "Wind energy", "Coal", "Hydroelectric power"],
        "scores": [0, 0, 4, 0],
        "correct_index": 2
    },
    {
        "id": 23,
        "category": "academic",
        "text": "A shopkeeper buys a product for ₹800 and sells it for ₹1000. What is the profit percentage?",
        "options": ["20%", "25%", "15%", "10%"],
        "scores": [0, 4, 0, 0],
        "correct_index": 1
    },
    {
        "id": 24,
        "category": "academic",
        "text": "What is the chemical formula of water?",
        "options": ["HO", "H₂O₂", "H₂O", "OH"],
        "scores": [0, 0, 4, 0],
        "correct_index": 2
    },
    {
        "id": 25,
        "category": "academic",
        "text": "If 5x + 3 = 28, what is x?",
        "options": ["4", "5", "6", "7"],
        "scores": [0, 4, 0, 0],
        "correct_index": 1
    },
    {
        "id": 26,
        "category": "academic",
        "text": "Which planet is known as the Red Planet?",
        "options": ["Venus", "Jupiter", "Mars", "Saturn"],
        "scores": [0, 0, 4, 0],
        "correct_index": 2
    },
    {
        "id": 27,
        "category": "academic",
        "text": "What is the area of a circle with radius 7 cm? (Use π = 22/7)",
        "options": ["154 cm²", "144 cm²", "164 cm²", "44 cm²"],
        "scores": [4, 0, 0, 0],
        "correct_index": 0
    },
    {
        "id": 28,
        "category": "academic",
        "text": "The process by which plants make their food using sunlight is called:",
        "options": ["Respiration", "Transpiration", "Photosynthesis", "Digestion"],
        "scores": [0, 0, 4, 0],
        "correct_index": 2
    },
    {
        "id": 29,
        "category": "academic",
        "text": "Arrange in ascending order: 3/4, 2/3, 5/6, 7/12",
        "options": [
            "2/3 < 7/12 < 3/4 < 5/6",
            "7/12 < 2/3 < 3/4 < 5/6",
            "5/6 < 3/4 < 2/3 < 7/12",
            "3/4 < 2/3 < 5/6 < 7/12"
        ],
        "scores": [0, 4, 0, 0],
        "correct_index": 1
    },
    {
        "id": 30,
        "category": "academic",
        "text": "Which device converts electrical energy into mechanical energy?",
        "options": ["Generator", "Transformer", "Electric motor", "Battery"],
        "scores": [0, 0, 4, 0],
        "correct_index": 2
    },

    # ─────────────────────────────────────────────
    # REAL-LIFE SCENARIO QUESTIONS (31–40)
    # ─────────────────────────────────────────────
    {
        "id": 31,
        "category": "reallife",
        "text": "You find a wallet with ₹5000 and an ID card. What do you do?",
        "options": [
            "Keep the money",
            "Keep the wallet and ignore the ID",
            "Try to contact the owner using the ID",
            "Hand it to the nearest police station"
        ],
        "scores": [0, 1, 3, 4],
        "correct_index": 3
    },
    {
        "id": 32,
        "category": "reallife",
        "text": "Your friend asks you to copy your homework. You:",
        "options": [
            "Let them copy everything",
            "Refuse completely",
            "Help them understand the concepts instead",
            "Report them to the teacher"
        ],
        "scores": [1, 2, 4, 2],
        "correct_index": 2
    },
    {
        "id": 33,
        "category": "reallife",
        "text": "You have a big exam tomorrow but your favourite show just released a new season. You:",
        "options": [
            "Watch the whole season — exam can wait",
            "Watch a few episodes, then study",
            "Study first, reward yourself with one episode",
            "Skip the show and study all night"
        ],
        "scores": [1, 2, 4, 3],
        "correct_index": 2
    },
    {
        "id": 34,
        "category": "reallife",
        "text": "A classmate is being bullied. You:",
        "options": [
            "Ignore it — not your problem",
            "Laugh along with the bullies",
            "Quietly tell a trusted teacher",
            "Stand up for the classmate and report to authorities"
        ],
        "scores": [1, 0, 3, 4],
        "correct_index": 3
    },
    {
        "id": 35,
        "category": "reallife",
        "text": "You are given ₹500 pocket money. You:",
        "options": [
            "Spend it all immediately on fun",
            "Spend most of it and save a little",
            "Split equally between spending and saving",
            "Save most and spend mindfully"
        ],
        "scores": [1, 2, 3, 4],
        "correct_index": 3
    },
    {
        "id": 36,
        "category": "reallife",
        "text": "You disagree with your teacher's answer. You:",
        "options": [
            "Stay silent — teachers are always right",
            "Complain to friends after class",
            "Politely raise your doubt in class",
            "Research it and respectfully present evidence"
        ],
        "scores": [1, 1, 3, 4],
        "correct_index": 3
    },
    {
        "id": 37,
        "category": "reallife",
        "text": "Your group project partner isn't contributing. You:",
        "options": [
            "Do all the work yourself and complain later",
            "Do nothing and let the project fail",
            "Confront them angrily",
            "Talk to them calmly and redistribute tasks"
        ],
        "scores": [2, 1, 2, 4],
        "correct_index": 3
    },
    {
        "id": 38,
        "category": "reallife",
        "text": "You notice a younger student struggling with math. You:",
        "options": [
            "Ignore them",
            "Tell them to ask the teacher",
            "Offer to help them briefly",
            "Regularly help and mentor them"
        ],
        "scores": [1, 2, 3, 4],
        "correct_index": 3
    },
    {
        "id": 39,
        "category": "reallife",
        "text": "You receive feedback that your project needs major improvement. You:",
        "options": [
            "Feel devastated and give up",
            "Accept it grudgingly but change nothing",
            "Revise the most important parts",
            "Thoroughly revise based on all feedback"
        ],
        "scores": [1, 2, 3, 4],
        "correct_index": 3
    },
    {
        "id": 40,
        "category": "reallife",
        "text": "If you could change one thing about your school, it would be:",
        "options": [
            "Shorter school hours",
            "No exams",
            "Better sports and co-curricular facilities",
            "More practical and skill-based learning"
        ],
        "scores": [1, 1, 3, 4],
        "correct_index": 3
    },

    # ─────────────────────────────────────────────
    # INTEREST MAPPING QUESTIONS (41–50)
    # These map to career clusters
    # ─────────────────────────────────────────────
    {
        "id": 41,
        "category": "interest",
        "text": "Which activity excites you the most?",
        "options": [
            "Building or fixing electronic gadgets",
            "Writing stories, poems, or blogs",
            "Helping sick people or volunteering in hospitals",
            "Managing money, stocks, or business dealings"
        ],
        "scores": [4, 3, 2, 1]  # tech, arts, medical, commerce
    },
    {
        "id": 42,
        "category": "interest",
        "text": "In your free time, you usually:",
        "options": [
            "Code, build apps, or play strategy games",
            "Draw, paint, dance, or make music",
            "Read science books or watch nature documentaries",
            "Follow business news or manage small trades"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 43,
        "category": "interest",
        "text": "Which school subject do you enjoy most?",
        "options": [
            "Mathematics and Physics",
            "English Literature and Social Studies",
            "Biology and Chemistry",
            "Economics and Computer Science"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 44,
        "category": "interest",
        "text": "Which type of career do you find most appealing?",
        "options": [
            "Engineer, Programmer, or Data Scientist",
            "Artist, Designer, or Journalist",
            "Doctor, Nurse, or Researcher",
            "Accountant, Banker, or Entrepreneur"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 45,
        "category": "interest",
        "text": "If you could start a project tomorrow, it would be:",
        "options": [
            "A robot or mobile app",
            "A short film, novel, or art exhibition",
            "A health awareness campaign",
            "A small business or investment club"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 46,
        "category": "interest",
        "text": "Which work environment suits you best?",
        "options": [
            "A tech lab or startup office",
            "A creative studio or open workspace",
            "A hospital, clinic, or research lab",
            "A bank, office, or trading floor"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 47,
        "category": "interest",
        "text": "Which of these skills do you want to develop most?",
        "options": [
            "Programming, AI, or machine learning",
            "Storytelling, design, or performance",
            "Medical knowledge, biology, or psychology",
            "Finance, marketing, or management"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 48,
        "category": "interest",
        "text": "Which problem would you most like to solve?",
        "options": [
            "Climate change through technology",
            "Lack of cultural expression and art",
            "Healthcare for rural communities",
            "Poverty through entrepreneurship"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 49,
        "category": "interest",
        "text": "Which person would you most like to be?",
        "options": [
            "Elon Musk (Technology innovator)",
            "A.R. Rahman (Music composer)",
            "APJ Abdul Kalam (Scientist & educator)",
            "Ratan Tata (Business leader)"
        ],
        "scores": [4, 3, 2, 1]
    },
    {
        "id": 50,
        "category": "interest",
        "text": "What matters most to you in a future career?",
        "options": [
            "Solving complex technical challenges",
            "Creative expression and social impact",
            "Improving human health and well-being",
            "Building wealth and business success"
        ],
        "scores": [4, 3, 2, 1]
    }
]


def get_questions_by_category(category: str):
    """Return questions filtered by category."""
    return [q for q in QUESTIONS if q["category"] == category]


def get_all_questions():
    """Return all questions."""
    return QUESTIONS
