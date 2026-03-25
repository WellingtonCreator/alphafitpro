# AlphaFit Pro - Routine Generation System
# Generates structured workout routines with 15-day rotation

import random
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from exercise_database import EXERCISE_DATABASE, GOAL_TEMPLATES, DIFFICULTY_LEVELS

def get_current_routine_cycle() -> int:
    """Calculate which 15-day cycle we're in (for routine rotation)"""
    # Base date - when routines started
    base_date = datetime(2025, 1, 1)
    today = datetime.utcnow()
    days_elapsed = (today - base_date).days
    return days_elapsed // 15  # Which 15-day period

def get_routine_seed(user_id: str, cycle: int, goal: str) -> int:
    """Generate consistent seed for routine generation"""
    seed_string = f"{user_id}-{cycle}-{goal}"
    return hash(seed_string)

def select_exercises_for_routine(
    goal: str,
    difficulty: str,
    num_exercises: int = 6,
    seed: Optional[int] = None
) -> List[Dict[str, Any]]:
    """Select exercises based on goal, difficulty, and variation"""
    
    if seed:
        random.seed(seed)
    
    goal_template = GOAL_TEMPLATES.get(goal, GOAL_TEMPLATES["hypertrophy"])
    difficulty_config = DIFFICULTY_LEVELS.get(difficulty, DIFFICULTY_LEVELS["intermediate"])
    
    preferred_exercises = goal_template["preferred_exercises"]
    available_exercises = []
    
    # Get full exercise data for preferred exercises
    for ex_id in preferred_exercises:
        if ex_id in EXERCISE_DATABASE:
            exercise = EXERCISE_DATABASE[ex_id].copy()
            # Filter by difficulty
            ex_difficulty = exercise.get("difficulty", "intermediate")
            if difficulty == "beginner" and ex_difficulty == "advanced":
                continue
            available_exercises.append(exercise)
    
    # Ensure variety - balance muscle groups
    muscle_groups = {
        "legs": [],
        "chest": [],
        "back": [],
        "shoulders": [],
        "arms": [],
        "core": [],
        "full_body": []
    }
    
    for ex in available_exercises:
        group = ex.get("muscle_group", "full_body")
        if group in muscle_groups:
            muscle_groups[group].append(ex)
    
    selected = []
    groups_order = ["full_body", "legs", "chest", "back", "shoulders", "core", "arms"]
    
    # Select exercises ensuring variety
    for group in groups_order:
        if len(selected) >= num_exercises:
            break
        if muscle_groups[group]:
            ex = random.choice(muscle_groups[group])
            if ex not in selected:
                selected.append(ex)
                muscle_groups[group].remove(ex)
    
    # Fill remaining slots
    remaining = [ex for ex in available_exercises if ex not in selected]
    while len(selected) < num_exercises and remaining:
        ex = random.choice(remaining)
        selected.append(ex)
        remaining.remove(ex)
    
    random.shuffle(selected)
    
    # Adjust sets/reps based on goal and difficulty
    reps_range = goal_template["reps_range"]
    intensity_mod = difficulty_config["intensity_modifier"]
    rest_mod = difficulty_config["rest_modifier"]
    
    for ex in selected:
        if goal == "mobility":
            ex["adjusted_sets"] = max(2, int(ex["default_sets"] * 0.6))
            ex["adjusted_reps"] = 1
            ex["adjusted_duration"] = int(ex["default_duration_seconds"] * 1.5)
        else:
            ex["adjusted_sets"] = int(ex["default_sets"] * intensity_mod)
            ex["adjusted_reps"] = random.randint(reps_range[0], reps_range[1])
            ex["adjusted_duration"] = ex["default_duration_seconds"]
        
        ex["adjusted_rest"] = int(ex["rest_seconds"] * rest_mod)
    
    return selected

def generate_routine(
    user_id: str,
    goal: str = "hypertrophy",
    difficulty: str = "intermediate",
    routine_number: int = 1,
    week_number: int = 1
) -> Dict[str, Any]:
    """Generate a complete routine with all exercise details"""
    
    cycle = get_current_routine_cycle()
    seed = get_routine_seed(user_id, cycle, goal) + routine_number
    
    goal_template = GOAL_TEMPLATES.get(goal, GOAL_TEMPLATES["hypertrophy"])
    difficulty_config = DIFFICULTY_LEVELS.get(difficulty, DIFFICULTY_LEVELS["intermediate"])
    
    num_exercises = min(difficulty_config["max_exercises"], 6 + routine_number)
    
    exercises = select_exercises_for_routine(
        goal=goal,
        difficulty=difficulty,
        num_exercises=num_exercises,
        seed=seed
    )
    
    # Calculate total duration
    total_duration = 0
    for ex in exercises:
        ex_time = ex["adjusted_duration"] * ex["adjusted_sets"]
        rest_time = ex["adjusted_rest"] * (ex["adjusted_sets"] - 1)
        total_duration += ex_time + rest_time
    total_duration = total_duration // 60  # Convert to minutes
    
    # Format exercises for output
    formatted_exercises = []
    for i, ex in enumerate(exercises, 1):
        if goal == "mobility":
            reps_text = f"{ex['adjusted_sets']} séries de {ex['adjusted_duration']}s"
        else:
            reps_text = f"{ex['adjusted_sets']} séries de {ex['adjusted_reps']} repetições"
        
        formatted_exercises.append({
            "order": i,
            "id": ex["id"],
            "name": ex["name"],
            "name_en": ex["name_en"],
            "description": ex["description"],
            "reps": reps_text,
            "sets": ex["adjusted_sets"],
            "reps_number": ex["adjusted_reps"] if goal != "mobility" else None,
            "duration_seconds": ex["adjusted_duration"],
            "rest_seconds": ex["adjusted_rest"],
            "video_url": ex["video_url"],
            "video_thumbnail": ex["video_thumbnail"],
            "video_duration": ex["video_duration"],
            "equipment": ex["equipment"],
            "difficulty": ex["difficulty"],
            "muscle_group": ex["muscle_group"],
            "target_muscles": ex["target_muscles"],
            "safety_tips": ex["safety_tips"],
            "common_mistakes": ex["common_mistakes"],
            "calories_per_minute": ex["calories_per_minute"]
        })
    
    # Generate routine name
    routine_names = {
        "hypertrophy": [
            "Treino de Força Total",
            "Construção Muscular",
            "Power Building",
            "Força & Massa"
        ],
        "weight_loss": [
            "Queima Intensa",
            "Cardio Blast",
            "Fat Burner",
            "Metabolismo Acelerado"
        ],
        "mobility": [
            "Mobilidade & Recuperação",
            "Flexibilidade Ativa",
            "Restauração Corporal",
            "Movimento Fluido"
        ]
    }
    
    random.seed(seed)
    routine_name = random.choice(routine_names.get(goal, routine_names["hypertrophy"]))
    
    # Determine start and end dates
    base_date = datetime(2025, 1, 1)
    cycle_start = base_date + timedelta(days=cycle * 15)
    cycle_end = cycle_start + timedelta(days=14)
    
    difficulty_labels = {
        "beginner": "Iniciante",
        "intermediate": "Intermediário",
        "advanced": "Avançado"
    }
    
    return {
        "routine_id": f"routine_{user_id}_{cycle}_{routine_number}_{goal}",
        "routine_name": f"{routine_name} – Semana {week_number}",
        "goal": goal_template["name"],
        "goal_description": goal_template["description"],
        "level": difficulty_labels.get(difficulty, "Intermediário"),
        "cycle_number": cycle + 1,
        "valid_from": cycle_start.strftime("%Y-%m-%d"),
        "valid_until": cycle_end.strftime("%Y-%m-%d"),
        "total_duration_minutes": total_duration,
        "total_exercises": len(formatted_exercises),
        "estimated_calories": sum(
            ex["calories_per_minute"] * (ex["duration_seconds"] / 60) * ex["sets"]
            for ex in formatted_exercises
        ),
        "tempo_recommendation": goal_template.get("tempo", "3-1-2-0"),
        "rest_between_exercises": goal_template["rest_seconds"],
        "exercises": formatted_exercises,
        "warmup_recommendation": "5-10 minutos de aquecimento leve antes de iniciar",
        "cooldown_recommendation": "5 minutos de alongamento estático após o treino",
        "generated_at": datetime.utcnow().isoformat(),
        "next_routine_date": (cycle_end + timedelta(days=1)).strftime("%Y-%m-%d")
    }

def generate_full_program(
    user_id: str,
    goal: str = "hypertrophy",
    difficulty: str = "intermediate",
    routines_per_week: int = 3
) -> Dict[str, Any]:
    """Generate a complete 15-day program with multiple routines"""
    
    cycle = get_current_routine_cycle()
    
    # Generate different routines for the 15-day cycle
    routines = []
    
    # Week 1
    for i in range(routines_per_week):
        focus_areas = ["full_body", "upper_body", "lower_body"]
        routine = generate_routine(
            user_id=user_id,
            goal=goal,
            difficulty=difficulty,
            routine_number=i + 1,
            week_number=1
        )
        routine["focus_area"] = focus_areas[i % len(focus_areas)]
        routine["week"] = 1
        routine["day_in_week"] = i + 1
        routines.append(routine)
    
    # Week 2 (slightly progressed)
    for i in range(routines_per_week):
        focus_areas = ["full_body", "upper_body", "lower_body"]
        routine = generate_routine(
            user_id=user_id,
            goal=goal,
            difficulty=difficulty,
            routine_number=i + 4,  # Different seed for variety
            week_number=2
        )
        routine["focus_area"] = focus_areas[i % len(focus_areas)]
        routine["week"] = 2
        routine["day_in_week"] = i + 1
        routines.append(routine)
    
    base_date = datetime(2025, 1, 1)
    cycle_start = base_date + timedelta(days=cycle * 15)
    cycle_end = cycle_start + timedelta(days=14)
    
    return {
        "program_id": f"program_{user_id}_{cycle}_{goal}",
        "program_name": f"Programa {GOAL_TEMPLATES[goal]['name']} - Ciclo {cycle + 1}",
        "goal": goal,
        "difficulty": difficulty,
        "cycle_number": cycle + 1,
        "valid_from": cycle_start.strftime("%Y-%m-%d"),
        "valid_until": cycle_end.strftime("%Y-%m-%d"),
        "total_routines": len(routines),
        "routines_per_week": routines_per_week,
        "routines": routines,
        "progression_notes": [
            "Na segunda semana, aumente a intensidade em 5-10%",
            "Mantenha a forma perfeita antes de aumentar carga",
            "Descanse adequadamente entre os dias de treino"
        ],
        "generated_at": datetime.utcnow().isoformat()
    }

# Pre-generated sample routines for different goals
SAMPLE_ROUTINES = {
    "hypertrophy_beginner": generate_routine("sample", "hypertrophy", "beginner", 1, 1),
    "hypertrophy_intermediate": generate_routine("sample", "hypertrophy", "intermediate", 1, 1),
    "hypertrophy_advanced": generate_routine("sample", "hypertrophy", "advanced", 1, 1),
    "weight_loss_beginner": generate_routine("sample", "weight_loss", "beginner", 1, 1),
    "weight_loss_intermediate": generate_routine("sample", "weight_loss", "intermediate", 1, 1),
    "mobility_beginner": generate_routine("sample", "mobility", "beginner", 1, 1),
}
