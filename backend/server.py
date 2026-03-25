from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta
import jwt
import bcrypt
from bson import ObjectId
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET_KEY', 'alphafit-secret-key')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24 * 7  # 7 days

# Create the main app
app = FastAPI(title="AlphaFit Pro API")

# Create router with /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ============== MODELS ==============

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserProfile(BaseModel):
    fitness_level: str = "beginner"  # beginner, intermediate, advanced
    goals: List[str] = []  # weight_loss, muscle_gain, endurance, flexibility
    available_time: int = 30  # minutes per session
    equipment: List[str] = []  # dumbbells, barbell, resistance_bands, none
    weight: Optional[float] = None
    height: Optional[float] = None
    age: Optional[int] = None

class UserProfileUpdate(BaseModel):
    name: Optional[str] = None
    fitness_level: Optional[str] = None
    goals: Optional[List[str]] = None
    available_time: Optional[int] = None
    equipment: Optional[List[str]] = None
    weight: Optional[float] = None
    height: Optional[float] = None
    age: Optional[int] = None

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    profile: Optional[Dict[str, Any]] = None
    is_premium: bool = False
    streak: int = 0
    created_at: datetime

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class Exercise(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    muscle_group: str
    equipment: str
    duration_seconds: int
    reps: Optional[int] = None
    sets: Optional[int] = None
    rest_seconds: int = 30
    video_placeholder: str = "https://via.placeholder.com/400x300?text=Exercise+Video"
    video_url: Optional[str] = None
    video_id: Optional[str] = None
    video_thumbnail: Optional[str] = None
    instructions: List[str] = []

class Workout(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    name: str
    description: str
    exercises: List[Exercise]
    total_duration: int
    difficulty: str
    generated_at: datetime = Field(default_factory=datetime.utcnow)
    completed: bool = False
    completed_at: Optional[datetime] = None

class ProgressEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    date: datetime = Field(default_factory=datetime.utcnow)
    weight: Optional[float] = None
    bmi: Optional[float] = None
    body_fat: Optional[float] = None
    notes: Optional[str] = None

class ProgressCreate(BaseModel):
    weight: Optional[float] = None
    bmi: Optional[float] = None
    body_fat: Optional[float] = None
    notes: Optional[str] = None

class Achievement(BaseModel):
    id: str
    name: str
    description: str
    icon: str
    unlocked: bool = False
    unlocked_at: Optional[datetime] = None

class WorkoutGenerateRequest(BaseModel):
    focus_area: Optional[str] = None  # upper_body, lower_body, full_body, cardio, core

# ============== HELPER FUNCTIONS ==============

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.utcnow() + timedelta(hours=JWT_EXPIRATION_HOURS)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        user = await db.users.find_one({"_id": ObjectId(user_id)})
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

def user_to_response(user: dict) -> UserResponse:
    return UserResponse(
        id=str(user["_id"]),
        email=user["email"],
        name=user["name"],
        profile=user.get("profile"),
        is_premium=user.get("is_premium", False),
        streak=user.get("streak", 0),
        created_at=user.get("created_at", datetime.utcnow())
    )

# ============== AI WORKOUT GENERATION ==============

async def generate_ai_workout(user: dict, focus_area: Optional[str] = None) -> Workout:
    """Generate personalized workout using OpenAI GPT-5.2"""
    from emergentintegrations.llm.chat import LlmChat, UserMessage
    
    profile = user.get("profile", {})
    fitness_level = profile.get("fitness_level", "beginner")
    goals = profile.get("goals", ["general_fitness"])
    available_time = profile.get("available_time", 30)
    equipment = profile.get("equipment", ["none"])
    
    system_prompt = """You are an expert fitness coach AI. Generate personalized workouts based on user profiles.
    Return workouts in valid JSON format ONLY. No markdown, no explanation, just the JSON object.
    
    The JSON must have this exact structure:
    {
        "name": "Workout Name",
        "description": "Brief description",
        "exercises": [
            {
                "name": "Exercise Name",
                "description": "Brief description",
                "muscle_group": "chest/back/legs/shoulders/arms/core/full_body",
                "equipment": "none/dumbbells/barbell/resistance_bands/bodyweight",
                "duration_seconds": 45,
                "reps": 12,
                "sets": 3,
                "rest_seconds": 30,
                "instructions": ["Step 1", "Step 2", "Step 3"]
            }
        ],
        "total_duration": 30,
        "difficulty": "beginner/intermediate/advanced"
    }
    """
    
    user_prompt = f"""Create a {available_time}-minute workout for a {fitness_level} level user.
    
    User Goals: {', '.join(goals) if goals else 'general fitness'}
    Available Equipment: {', '.join(equipment) if equipment else 'none (bodyweight only)'}
    Focus Area: {focus_area if focus_area else 'full body'}
    
    Create 5-8 exercises that fit the time and equipment constraints.
    Ensure proper warm-up and cool-down exercises are included.
    Return ONLY valid JSON, no other text."""
    
    try:
        llm_key = os.environ.get('EMERGENT_LLM_KEY')
        chat = LlmChat(
            api_key=llm_key,
            session_id=f"workout-{str(user['_id'])}",
            system_message=system_prompt
        ).with_model("openai", "gpt-5.2")
        
        response = await chat.send_message(UserMessage(text=user_prompt))
        
        # Parse the JSON response
        import json
        # Clean the response - remove markdown code blocks if present
        clean_response = response.strip()
        if clean_response.startswith("```json"):
            clean_response = clean_response[7:]
        if clean_response.startswith("```"):
            clean_response = clean_response[3:]
        if clean_response.endswith("```"):
            clean_response = clean_response[:-3]
        
        workout_data = json.loads(clean_response.strip())
        
        exercises = []
        for ex in workout_data.get("exercises", []):
            exercise = Exercise(
                name=ex.get("name", "Unknown Exercise"),
                description=ex.get("description", ""),
                muscle_group=ex.get("muscle_group", "full_body"),
                equipment=ex.get("equipment", "none"),
                duration_seconds=ex.get("duration_seconds", 45),
                reps=ex.get("reps"),
                sets=ex.get("sets"),
                rest_seconds=ex.get("rest_seconds", 30),
                instructions=ex.get("instructions", [])
            )
            # Try to match video from exercise database
            exercise = _match_video_to_exercise(exercise)
            exercises.append(exercise)
        
        workout = Workout(
            user_id=str(user["_id"]),
            name=workout_data.get("name", "Custom Workout"),
            description=workout_data.get("description", "AI-generated personalized workout"),
            exercises=exercises,
            total_duration=workout_data.get("total_duration", available_time),
            difficulty=workout_data.get("difficulty", fitness_level)
        )
        
        return workout
        
    except Exception as e:
        logger.error(f"AI workout generation error: {e}")
        # Return a fallback workout
        return generate_fallback_workout(user, focus_area)

def _exercise_from_db(db_key: str) -> Optional[Exercise]:
    """Create an Exercise object from the exercise database"""
    from exercise_database import EXERCISE_DATABASE
    ex_data = EXERCISE_DATABASE.get(db_key)
    if not ex_data:
        return None
    return Exercise(
        id=ex_data["id"],
        name=ex_data["name"],
        description=ex_data["description"],
        muscle_group=ex_data["muscle_group"],
        equipment=ex_data["equipment"],
        duration_seconds=ex_data.get("default_duration_seconds", 45),
        reps=ex_data.get("default_reps"),
        sets=ex_data.get("default_sets"),
        rest_seconds=ex_data.get("rest_seconds", 30),
        video_url=ex_data.get("video_url"),
        video_id=ex_data.get("video_id"),
        video_thumbnail=ex_data.get("video_thumbnail"),
        instructions=ex_data.get("instructions", [])
    )

def _match_video_to_exercise(exercise: Exercise) -> Exercise:
    """Try to match an exercise to the database and attach video info using keyword matching"""
    from exercise_database import EXERCISE_DATABASE
    name_lower = exercise.name.lower()
    
    # Exact match first
    for key, ex_data in EXERCISE_DATABASE.items():
        db_name = ex_data.get("name", "").lower()
        db_name_en = ex_data.get("name_en", "").lower()
        if name_lower == db_name or name_lower == db_name_en:
            exercise.video_url = ex_data.get("video_url")
            exercise.video_id = ex_data.get("video_id")
            exercise.video_thumbnail = ex_data.get("video_thumbnail")
            return exercise
    
    # Keyword-based matching
    exercise_keywords = {
        "squat": ["squat_bodyweight", "squat_jump"],
        "push-up": ["pushup_standard", "pushup_diamond"],
        "pushup": ["pushup_standard", "pushup_diamond"],
        "push up": ["pushup_standard", "pushup_diamond"],
        "plank": ["plank_standard", "plank_side"],
        "lunge": ["lunge_walking"],
        "deadlift": ["deadlift_romanian"],
        "burpee": ["burpee"],
        "mountain climber": ["mountain_climber"],
        "jumping jack": ["jumping_jack"],
        "high knee": ["high_knees"],
        "glute bridge": ["glute_bridge"],
        "hip thrust": ["glute_bridge"],
        "bicep curl": ["bicep_curl"],
        "curl": ["bicep_curl"],
        "tricep": ["tricep_dip"],
        "shoulder press": ["shoulder_press_dumbbell"],
        "overhead press": ["shoulder_press_dumbbell"],
        "lateral raise": ["lateral_raise"],
        "row": ["row_dumbbell"],
        "bent over row": ["row_dumbbell"],
        "calf raise": ["calf_raise"],
        "leg raise": ["leg_raise"],
        "crunch": ["crunch_bicycle"],
        "bicycle": ["crunch_bicycle"],
        "dead bug": ["dead_bug"],
        "superman": ["superman"],
        "bird dog": ["bird_dog"],
        "stretch": ["cobra_stretch"],
        "cool down": ["cobra_stretch"],
        "warm up": ["jumping_jack"],
        "warm-up": ["jumping_jack"],
        "cool-down": ["cobra_stretch"],
        "chest fly": ["chest_fly_dumbbell"],
        "bench press": ["bench_press_dumbbell"],
        "goblet": ["squat_goblet"],
        "thruster": ["thruster_dumbbell"],
        "step up": ["step_up"],
        "step-up": ["step_up"],
        "russian twist": ["russian_twist"],
        "wall sit": ["wall_sit"],
        "box jump": ["box_jump"],
    }
    
    for keyword, db_keys in exercise_keywords.items():
        if keyword in name_lower:
            for db_key in db_keys:
                ex_data = EXERCISE_DATABASE.get(db_key)
                if ex_data:
                    exercise.video_url = ex_data.get("video_url")
                    exercise.video_id = ex_data.get("video_id")
                    exercise.video_thumbnail = ex_data.get("video_thumbnail")
                    return exercise
    
    # Partial match on database names
    for key, ex_data in EXERCISE_DATABASE.items():
        db_name = ex_data.get("name", "").lower()
        db_name_en = ex_data.get("name_en", "").lower()
        if db_name_en in name_lower or name_lower in db_name_en or db_name in name_lower or name_lower in db_name:
            exercise.video_url = ex_data.get("video_url")
            exercise.video_id = ex_data.get("video_id")
            exercise.video_thumbnail = ex_data.get("video_thumbnail")
            return exercise
    
    # Fallback: assign a generic exercise video based on muscle group
    muscle_group_fallback = {
        "chest": "pushup_standard",
        "back": "row_dumbbell",
        "legs": "squat_bodyweight",
        "shoulders": "shoulder_press_dumbbell",
        "arms": "bicep_curl",
        "core": "plank_standard",
        "full_body": "jumping_jack",
        "glutes": "glute_bridge",
        "cardio": "jumping_jack",
    }
    
    muscle = exercise.muscle_group.lower() if exercise.muscle_group else "full_body"
    fallback_key = muscle_group_fallback.get(muscle, "jumping_jack")
    ex_data = EXERCISE_DATABASE.get(fallback_key)
    if ex_data:
        exercise.video_url = ex_data.get("video_url")
        exercise.video_id = ex_data.get("video_id")
        exercise.video_thumbnail = ex_data.get("video_thumbnail")
    
    return exercise

# Focus area to exercise database keys mapping
FOCUS_AREA_EXERCISES = {
    "full_body": ["jumping_jack", "squat_bodyweight", "pushup_standard", "plank_standard", "lunge_walking", "mountain_climber", "glute_bridge"],
    "upper_body": ["pushup_standard", "pushup_diamond", "shoulder_press_dumbbell", "row_dumbbell", "bicep_curl", "tricep_dip", "lateral_raise"],
    "lower_body": ["squat_bodyweight", "lunge_walking", "deadlift_romanian", "glute_bridge", "calf_raise", "squat_jump"],
    "core": ["plank_standard", "plank_side", "crunch_bicycle", "mountain_climber", "leg_raise", "dead_bug"],
    "cardio": ["jumping_jack", "high_knees", "burpee", "squat_jump", "mountain_climber", "lunge_walking"],
}

def generate_fallback_workout(user: dict, focus_area: Optional[str] = None) -> Workout:
    """Generate a workout using the exercise database with video demos"""
    profile = user.get("profile", {})
    available_time = profile.get("available_time", 30)
    fitness_level = profile.get("fitness_level", "beginner")
    
    # Get exercise keys for focus area
    area = focus_area if focus_area in FOCUS_AREA_EXERCISES else "full_body"
    exercise_keys = FOCUS_AREA_EXERCISES[area]
    
    exercises = []
    for key in exercise_keys:
        ex = _exercise_from_db(key)
        if ex:
            exercises.append(ex)
    
    # Fallback if no exercises found from database
    if not exercises:
        exercises = [
            Exercise(
                name="Jumping Jacks", description="Classic cardio warm-up",
                muscle_group="full_body", equipment="none", duration_seconds=60,
                reps=30, sets=1, instructions=["Stand with feet together", "Jump spreading arms and legs", "Return to start"]
            ),
            Exercise(
                name="Push-ups", description="Upper body strength",
                muscle_group="chest", equipment="none", duration_seconds=45,
                reps=10, sets=3, instructions=["Plank position", "Lower chest", "Push up"]
            ),
            Exercise(
                name="Squats", description="Lower body strength",
                muscle_group="legs", equipment="none", duration_seconds=45,
                reps=15, sets=3, instructions=["Feet shoulder-width", "Lower hips", "Stand up"]
            ),
        ]
    
    area_names = {
        "full_body": "Corpo Inteiro",
        "upper_body": "Superior",
        "lower_body": "Inferior",
        "core": "Core",
        "cardio": "Cardio"
    }
    
    return Workout(
        user_id=str(user["_id"]),
        name=f"Treino {area_names.get(area, 'Completo')}",
        description=f"Treino personalizado de {available_time} minutos",
        exercises=exercises,
        total_duration=available_time,
        difficulty=fitness_level
    )

# ============== AUTH ROUTES ==============

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    # Check if user exists
    existing = await db.users.find_one({"email": user_data.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_doc = {
        "email": user_data.email.lower(),
        "password_hash": hash_password(user_data.password),
        "name": user_data.name,
        "profile": {},
        "is_premium": False,
        "streak": 0,
        "last_workout_date": None,
        "created_at": datetime.utcnow()
    }
    
    result = await db.users.insert_one(user_doc)
    user_doc["_id"] = result.inserted_id
    
    # Create default achievements
    achievements = [
        {"user_id": str(result.inserted_id), "name": "First Steps", "description": "Complete your first workout", "icon": "🏃", "unlocked": False},
        {"user_id": str(result.inserted_id), "name": "Week Warrior", "description": "Maintain a 7-day streak", "icon": "🔥", "unlocked": False},
        {"user_id": str(result.inserted_id), "name": "Month Master", "description": "Maintain a 30-day streak", "icon": "🏆", "unlocked": False},
        {"user_id": str(result.inserted_id), "name": "Iron Will", "description": "Complete 50 workouts", "icon": "💪", "unlocked": False},
        {"user_id": str(result.inserted_id), "name": "Consistency King", "description": "Log progress for 14 consecutive days", "icon": "📊", "unlocked": False},
    ]
    await db.achievements.insert_many(achievements)
    
    token = create_token(str(result.inserted_id), user_data.email)
    
    return TokenResponse(
        access_token=token,
        user=user_to_response(user_doc)
    )

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email.lower()})
    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    token = create_token(str(user["_id"]), user["email"])
    
    return TokenResponse(
        access_token=token,
        user=user_to_response(user)
    )

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(user: dict = Depends(get_current_user)):
    return user_to_response(user)

# ============== PROFILE ROUTES ==============

@api_router.put("/profile", response_model=UserResponse)
async def update_profile(profile_update: UserProfileUpdate, user: dict = Depends(get_current_user)):
    update_data = {}
    
    if profile_update.name:
        update_data["name"] = profile_update.name
    
    profile = user.get("profile", {})
    if profile_update.fitness_level:
        profile["fitness_level"] = profile_update.fitness_level
    if profile_update.goals:
        profile["goals"] = profile_update.goals
    if profile_update.available_time:
        profile["available_time"] = profile_update.available_time
    if profile_update.equipment:
        profile["equipment"] = profile_update.equipment
    if profile_update.weight:
        profile["weight"] = profile_update.weight
    if profile_update.height:
        profile["height"] = profile_update.height
    if profile_update.age:
        profile["age"] = profile_update.age
    
    update_data["profile"] = profile
    
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": update_data}
    )
    
    updated_user = await db.users.find_one({"_id": user["_id"]})
    return user_to_response(updated_user)

# ============== WORKOUT ROUTES ==============

@api_router.post("/workouts/generate", response_model=Workout)
async def generate_workout(request: WorkoutGenerateRequest, user: dict = Depends(get_current_user)):
    """Generate a new AI-powered workout"""
    # Check if user is premium or has free workouts left
    if not user.get("is_premium", False):
        # Allow 3 free workouts per week
        week_ago = datetime.utcnow() - timedelta(days=7)
        weekly_workouts = await db.workouts.count_documents({
            "user_id": str(user["_id"]),
            "generated_at": {"$gte": week_ago}
        })
        if weekly_workouts >= 3:
            raise HTTPException(
                status_code=403,
                detail="Free workout limit reached. Upgrade to Premium for unlimited workouts!"
            )
    
    workout = await generate_ai_workout(user, request.focus_area)
    
    # Save workout to database
    workout_dict = workout.dict()
    await db.workouts.insert_one(workout_dict)
    
    return workout

@api_router.get("/workouts", response_model=List[Workout])
async def get_workouts(user: dict = Depends(get_current_user), limit: int = 10):
    """Get user's workout history"""
    workouts = await db.workouts.find(
        {"user_id": str(user["_id"])}
    ).sort("generated_at", -1).limit(limit).to_list(limit)
    
    return [Workout(**w) for w in workouts]

@api_router.get("/workouts/today", response_model=Optional[Workout])
async def get_todays_workout(user: dict = Depends(get_current_user)):
    """Get today's workout or generate one"""
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    
    workout = await db.workouts.find_one({
        "user_id": str(user["_id"]),
        "generated_at": {"$gte": today_start}
    })
    
    if workout:
        return Workout(**workout)
    
    return None

@api_router.post("/workouts/{workout_id}/complete")
async def complete_workout(workout_id: str, user: dict = Depends(get_current_user)):
    """Mark a workout as completed and update streak"""
    workout = await db.workouts.find_one({
        "id": workout_id,
        "user_id": str(user["_id"])
    })
    
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    
    # Update workout
    await db.workouts.update_one(
        {"id": workout_id},
        {"$set": {"completed": True, "completed_at": datetime.utcnow()}}
    )
    
    # Update user streak
    today = datetime.utcnow().date()
    last_workout = user.get("last_workout_date")
    
    new_streak = user.get("streak", 0)
    if last_workout:
        last_date = last_workout.date() if isinstance(last_workout, datetime) else last_workout
        if (today - last_date).days == 1:
            new_streak += 1
        elif (today - last_date).days > 1:
            new_streak = 1
    else:
        new_streak = 1
    
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"streak": new_streak, "last_workout_date": datetime.utcnow()}}
    )
    
    # Check for achievements
    await check_achievements(str(user["_id"]), new_streak)
    
    return {"message": "Workout completed!", "streak": new_streak}

async def check_achievements(user_id: str, streak: int):
    """Check and unlock achievements"""
    # Check workout count
    workout_count = await db.workouts.count_documents({
        "user_id": user_id,
        "completed": True
    })
    
    if workout_count >= 1:
        await db.achievements.update_one(
            {"user_id": user_id, "name": "First Steps"},
            {"$set": {"unlocked": True, "unlocked_at": datetime.utcnow()}}
        )
    
    if streak >= 7:
        await db.achievements.update_one(
            {"user_id": user_id, "name": "Week Warrior"},
            {"$set": {"unlocked": True, "unlocked_at": datetime.utcnow()}}
        )
    
    if streak >= 30:
        await db.achievements.update_one(
            {"user_id": user_id, "name": "Month Master"},
            {"$set": {"unlocked": True, "unlocked_at": datetime.utcnow()}}
        )
    
    if workout_count >= 50:
        await db.achievements.update_one(
            {"user_id": user_id, "name": "Iron Will"},
            {"$set": {"unlocked": True, "unlocked_at": datetime.utcnow()}}
        )

# ============== PROGRESS ROUTES ==============

@api_router.post("/progress", response_model=ProgressEntry)
async def add_progress(progress: ProgressCreate, user: dict = Depends(get_current_user)):
    """Add a new progress entry"""
    entry = ProgressEntry(
        user_id=str(user["_id"]),
        weight=progress.weight,
        bmi=progress.bmi,
        body_fat=progress.body_fat,
        notes=progress.notes
    )
    
    await db.progress.insert_one(entry.dict())
    
    # Update user profile weight if provided
    if progress.weight:
        await db.users.update_one(
            {"_id": user["_id"]},
            {"$set": {"profile.weight": progress.weight}}
        )
    
    return entry

@api_router.get("/progress", response_model=List[ProgressEntry])
async def get_progress(user: dict = Depends(get_current_user), limit: int = 30):
    """Get user's progress history"""
    entries = await db.progress.find(
        {"user_id": str(user["_id"])}
    ).sort("date", -1).limit(limit).to_list(limit)
    
    return [ProgressEntry(**e) for e in entries]

@api_router.get("/progress/stats")
async def get_progress_stats(user: dict = Depends(get_current_user)):
    """Get progress statistics and trends"""
    entries = await db.progress.find(
        {"user_id": str(user["_id"])}
    ).sort("date", 1).to_list(100)
    
    if not entries:
        return {
            "current_weight": None,
            "weight_change": None,
            "current_bmi": None,
            "current_body_fat": None,
            "entries_count": 0,
            "trend": "neutral"
        }
    
    latest = entries[-1] if entries else {}
    first = entries[0] if len(entries) > 1 else latest
    
    weight_change = None
    if latest.get("weight") and first.get("weight"):
        weight_change = round(latest["weight"] - first["weight"], 2)
    
    # Determine trend
    trend = "neutral"
    if len(entries) >= 3:
        recent_weights = [e.get("weight") for e in entries[-3:] if e.get("weight")]
        if len(recent_weights) >= 2:
            if recent_weights[-1] < recent_weights[0]:
                trend = "decreasing"
            elif recent_weights[-1] > recent_weights[0]:
                trend = "increasing"
    
    return {
        "current_weight": latest.get("weight"),
        "weight_change": weight_change,
        "current_bmi": latest.get("bmi"),
        "current_body_fat": latest.get("body_fat"),
        "entries_count": len(entries),
        "trend": trend
    }

# ============== ACHIEVEMENTS ROUTES ==============

@api_router.get("/achievements", response_model=List[Achievement])
async def get_achievements(user: dict = Depends(get_current_user)):
    """Get user's achievements"""
    achievements = await db.achievements.find(
        {"user_id": str(user["_id"])}
    ).to_list(100)
    
    # Map MongoDB _id to id field for Pydantic model
    for achievement in achievements:
        if "_id" in achievement:
            achievement["id"] = str(achievement["_id"])
            del achievement["_id"]
    
    return [Achievement(**a) for a in achievements]

# ============== PREMIUM/SUBSCRIPTION ROUTES (STRIPE) ==============

from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest

# Stripe configuration
STRIPE_API_KEY = os.environ.get("STRIPE_API_KEY", "")

# Fixed subscription packages (amounts in dollars, NOT from frontend)
SUBSCRIPTION_PACKAGES = {
    "monthly": {"amount": 9.99, "currency": "usd", "days": 30, "label": "Monthly"},
    "yearly": {"amount": 59.99, "currency": "usd", "days": 365, "label": "Yearly"},
}

class CheckoutRequest(BaseModel):
    plan: str  # "monthly" or "yearly"
    origin_url: str  # window.location.origin from frontend

@api_router.post("/checkout/create")
async def create_checkout_session(
    request: CheckoutRequest,
    http_request: Request,
    user: dict = Depends(get_current_user)
):
    """Create a Stripe checkout session for subscription"""
    if request.plan not in SUBSCRIPTION_PACKAGES:
        raise HTTPException(status_code=400, detail="Invalid plan. Use 'monthly' or 'yearly'.")
    
    package = SUBSCRIPTION_PACKAGES[request.plan]
    user_id = str(user["_id"])
    user_email = user.get("email", "")
    
    # Build success/cancel URLs from frontend origin
    origin = request.origin_url.rstrip("/")
    success_url = f"{origin}/payment-success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{origin}/premium"
    
    # Initialize Stripe
    host_url = str(http_request.base_url).rstrip("/")
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    # Create checkout session
    checkout_request = CheckoutSessionRequest(
        amount=package["amount"],
        currency=package["currency"],
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "user_id": user_id,
            "user_email": user_email,
            "plan": request.plan,
            "days": str(package["days"]),
        }
    )
    
    session: CheckoutSessionResponse = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Create payment transaction record
    await db.payment_transactions.insert_one({
        "session_id": session.session_id,
        "user_id": user_id,
        "user_email": user_email,
        "plan": request.plan,
        "amount": package["amount"],
        "currency": package["currency"],
        "payment_status": "initiated",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    })
    
    return {
        "url": session.url,
        "session_id": session.session_id,
    }

@api_router.get("/checkout/status/{session_id}")
async def check_checkout_status(
    session_id: str,
    http_request: Request,
    user: dict = Depends(get_current_user)
):
    """Check payment status and activate premium if paid"""
    # Check if already processed
    transaction = await db.payment_transactions.find_one({"session_id": session_id})
    if transaction and transaction.get("payment_status") == "paid":
        return {
            "status": "complete",
            "payment_status": "paid",
            "already_processed": True,
        }
    
    # Poll Stripe for status
    host_url = str(http_request.base_url).rstrip("/")
    webhook_url = f"{host_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    checkout_status: CheckoutStatusResponse = await stripe_checkout.get_checkout_status(session_id)
    
    # Update transaction
    update_data = {
        "payment_status": checkout_status.payment_status,
        "status": checkout_status.status,
        "updated_at": datetime.utcnow(),
    }
    
    await db.payment_transactions.update_one(
        {"session_id": session_id},
        {"$set": update_data}
    )
    
    # If paid, activate premium
    if checkout_status.payment_status == "paid":
        plan = checkout_status.metadata.get("plan", "monthly")
        days = int(checkout_status.metadata.get("days", "30"))
        user_id = checkout_status.metadata.get("user_id", str(user["_id"]))
        
        await db.users.update_one(
            {"_id": user["_id"]},
            {"$set": {
                "is_premium": True,
                "premium_plan": plan,
                "premium_started_at": datetime.utcnow(),
                "premium_expires_at": datetime.utcnow() + timedelta(days=days),
            }}
        )
    
    return {
        "status": checkout_status.status,
        "payment_status": checkout_status.payment_status,
        "amount_total": checkout_status.amount_total,
        "currency": checkout_status.currency,
    }

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhooks"""
    try:
        body = await request.body()
        signature = request.headers.get("Stripe-Signature", "")
        
        host_url = str(request.base_url).rstrip("/")
        webhook_url = f"{host_url}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
        
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        if webhook_response.payment_status == "paid":
            user_id = webhook_response.metadata.get("user_id")
            plan = webhook_response.metadata.get("plan", "monthly")
            days = int(webhook_response.metadata.get("days", "30"))
            
            if user_id:
                # Check if not already processed
                transaction = await db.payment_transactions.find_one({
                    "session_id": webhook_response.session_id,
                    "payment_status": "paid"
                })
                
                if not transaction:
                    await db.payment_transactions.update_one(
                        {"session_id": webhook_response.session_id},
                        {"$set": {
                            "payment_status": "paid",
                            "updated_at": datetime.utcnow(),
                        }}
                    )
                    
                    await db.users.update_one(
                        {"_id": ObjectId(user_id)},
                        {"$set": {
                            "is_premium": True,
                            "premium_plan": plan,
                            "premium_started_at": datetime.utcnow(),
                            "premium_expires_at": datetime.utcnow() + timedelta(days=days),
                        }}
                    )
        
        return {"status": "ok"}
    except Exception as e:
        logger.error(f"Webhook error: {e}")
        return {"status": "error", "message": str(e)}

@api_router.get("/subscription/status")
async def get_subscription_status(user: dict = Depends(get_current_user)):
    """Get user's subscription status"""
    return {
        "is_premium": user.get("is_premium", False),
        "plan": user.get("premium_plan"),
        "started_at": user.get("premium_started_at"),
        "expires_at": user.get("premium_expires_at"),
    }

# ============== ENGAGEMENT ROUTES ==============

# Weekly Challenges System
WEEKLY_CHALLENGES = [
    {"id": "5_workouts", "name": "Warrior Week", "description": "Complete 5 workouts this week", "target": 5, "type": "workouts", "xp": 500, "icon": "flame"},
    {"id": "3_cardio", "name": "Cardio Crusher", "description": "Complete 3 cardio workouts", "target": 3, "type": "cardio_workouts", "xp": 300, "icon": "heart"},
    {"id": "log_progress_3", "name": "Track Master", "description": "Log progress 3 times this week", "target": 3, "type": "progress_logs", "xp": 200, "icon": "analytics"},
    {"id": "7_day_streak", "name": "Iron Will", "description": "Maintain a 7-day workout streak", "target": 7, "type": "streak", "xp": 700, "icon": "trophy"},
    {"id": "total_60min", "name": "Time Warrior", "description": "Workout for 60+ total minutes", "target": 60, "type": "total_minutes", "xp": 400, "icon": "time"},
]

@api_router.get("/challenges/weekly")
async def get_weekly_challenges(user: dict = Depends(get_current_user)):
    """Get current weekly challenges with progress"""
    user_id = str(user["_id"])
    
    # Get week's start (Monday)
    today = datetime.utcnow()
    week_start = today - timedelta(days=today.weekday())
    week_start = week_start.replace(hour=0, minute=0, second=0, microsecond=0)
    
    # Count workouts this week
    week_workouts = await db.workouts.count_documents({
        "user_id": user_id,
        "completed": True,
        "completed_at": {"$gte": week_start}
    })
    
    # Count progress logs this week
    week_logs = await db.progress_entries.count_documents({
        "user_id": user_id,
        "date": {"$gte": week_start.isoformat()[:10]}
    })
    
    # Get streak
    streak = user.get("streak", 0)
    
    # Total minutes this week
    week_workout_docs = await db.workouts.find({
        "user_id": user_id,
        "completed": True,
        "completed_at": {"$gte": week_start}
    }).to_list(length=100)
    total_minutes = sum(w.get("total_duration", 0) for w in week_workout_docs)
    
    # Build challenge progress
    challenges = []
    for ch in WEEKLY_CHALLENGES:
        if ch["type"] == "workouts":
            current = week_workouts
        elif ch["type"] == "cardio_workouts":
            current = min(week_workouts, ch["target"])  # Simplified
        elif ch["type"] == "progress_logs":
            current = week_logs
        elif ch["type"] == "streak":
            current = streak
        elif ch["type"] == "total_minutes":
            current = total_minutes
        else:
            current = 0
        
        completed = current >= ch["target"]
        challenges.append({
            **ch,
            "current": min(current, ch["target"]),
            "completed": completed,
            "progress_percent": min(100, int((current / ch["target"]) * 100)),
        })
    
    return challenges

@api_router.get("/engagement/stats")
async def get_engagement_stats(user: dict = Depends(get_current_user)):
    """Get user engagement stats: XP, level, streaks"""
    user_id = str(user["_id"])
    
    # Calculate total XP from workouts
    total_workouts = await db.workouts.count_documents({
        "user_id": user_id, "completed": True
    })
    
    # XP system: 100 per workout + achievements + challenges
    base_xp = total_workouts * 100
    streak_bonus = user.get("streak", 0) * 10
    
    # Achievement XP
    achievements = await db.achievements.find({
        "user_id": user_id, "unlocked": True
    }).to_list(length=100)
    achievement_xp = len(achievements) * 200
    
    total_xp = base_xp + streak_bonus + achievement_xp
    
    # Level calculation (100 XP per level, exponential)
    level = 1
    xp_for_next = 200
    remaining_xp = total_xp
    while remaining_xp >= xp_for_next:
        remaining_xp -= xp_for_next
        level += 1
        xp_for_next = int(xp_for_next * 1.2)
    
    return {
        "total_xp": total_xp,
        "level": level,
        "xp_current_level": remaining_xp,
        "xp_for_next_level": xp_for_next,
        "streak": user.get("streak", 0),
        "best_streak": user.get("best_streak", 0),
        "total_workouts": total_workouts,
        "achievements_unlocked": len(achievements),
    }

# ============== PUSH NOTIFICATION ROUTES ==============

class PushTokenRequest(BaseModel):
    push_token: str

class NotificationPreferences(BaseModel):
    workout_reminders: bool = True
    achievement_alerts: bool = True
    weekly_summary: bool = True
    motivation_quotes: bool = True
    reminder_time: str = "08:00"  # HH:MM format

@api_router.post("/notifications/register-token")
async def register_push_token(
    request: PushTokenRequest,
    user: dict = Depends(get_current_user)
):
    """Register Expo push notification token"""
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"push_token": request.push_token}}
    )
    return {"success": True, "message": "Push token registered"}

@api_router.put("/notifications/preferences")
async def update_notification_preferences(
    prefs: NotificationPreferences,
    user: dict = Depends(get_current_user)
):
    """Update notification preferences"""
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"notification_preferences": prefs.dict()}}
    )
    return {"success": True, "preferences": prefs.dict()}

@api_router.get("/notifications/preferences")
async def get_notification_preferences(user: dict = Depends(get_current_user)):
    """Get notification preferences"""
    defaults = NotificationPreferences()
    prefs = user.get("notification_preferences", defaults.dict())
    return prefs

# ============== SMART SCALE ROUTES ==============

class ScaleReading(BaseModel):
    weight: float
    body_fat: Optional[float] = None
    muscle_mass: Optional[float] = None
    bone_mass: Optional[float] = None
    water_percentage: Optional[float] = None
    bmi: Optional[float] = None
    device_name: Optional[str] = None

@api_router.post("/scale/reading")
async def save_scale_reading(
    reading: ScaleReading,
    user: dict = Depends(get_current_user)
):
    """Save reading from smart scale"""
    user_id = str(user["_id"])
    
    # Save as progress entry
    entry = {
        "user_id": user_id,
        "date": datetime.utcnow().strftime("%Y-%m-%d"),
        "weight": reading.weight,
        "body_fat_percentage": reading.body_fat,
        "muscle_mass": reading.muscle_mass,
        "bone_mass": reading.bone_mass,
        "water_percentage": reading.water_percentage,
        "bmi": reading.bmi,
        "source": "smart_scale",
        "device_name": reading.device_name,
        "created_at": datetime.utcnow(),
    }
    
    result = await db.progress_entries.insert_one(entry)
    
    return {
        "success": True,
        "entry_id": str(result.inserted_id),
        "message": "Scale reading saved to progress"
    }

@api_router.get("/scale/history")
async def get_scale_history(user: dict = Depends(get_current_user)):
    """Get smart scale reading history"""
    user_id = str(user["_id"])
    entries = await db.progress_entries.find({
        "user_id": user_id,
        "source": "smart_scale"
    }).sort("date", -1).to_list(length=30)
    
    for entry in entries:
        entry["_id"] = str(entry["_id"])
    
    return entries

# ============== STATS ROUTES ==============

@api_router.get("/stats/dashboard")
async def get_dashboard_stats(user: dict = Depends(get_current_user)):
    """Get dashboard statistics"""
    user_id = str(user["_id"])
    
    # Get workout stats
    total_workouts = await db.workouts.count_documents({"user_id": user_id, "completed": True})
    
    # This week's workouts
    week_start = datetime.utcnow() - timedelta(days=datetime.utcnow().weekday())
    week_start = week_start.replace(hour=0, minute=0, second=0, microsecond=0)
    week_workouts = await db.workouts.count_documents({
        "user_id": user_id,
        "completed": True,
        "completed_at": {"$gte": week_start}
    })
    
    # Get latest progress
    latest_progress = await db.progress.find_one(
        {"user_id": user_id},
        sort=[("date", -1)]
    )
    
    # Get unlocked achievements count
    unlocked_achievements = await db.achievements.count_documents({
        "user_id": user_id,
        "unlocked": True
    })
    
    return {
        "streak": user.get("streak", 0),
        "total_workouts": total_workouts,
        "week_workouts": week_workouts,
        "current_weight": latest_progress.get("weight") if latest_progress else None,
        "unlocked_achievements": unlocked_achievements,
        "is_premium": user.get("is_premium", False)
    }

# ============== ROUTINE SYSTEM ROUTES ==============

from routine_generator import (
    generate_routine, 
    generate_full_program, 
    get_current_routine_cycle,
    SAMPLE_ROUTINES
)
from exercise_database import EXERCISE_DATABASE, GOAL_TEMPLATES

class RoutineRequest(BaseModel):
    goal: str = "hypertrophy"  # hypertrophy, weight_loss, mobility
    difficulty: Optional[str] = None  # Use user's profile if not specified
    routine_number: int = 1
    week_number: int = 1

class ProgramRequest(BaseModel):
    goal: str = "hypertrophy"
    difficulty: Optional[str] = None
    routines_per_week: int = 3

@api_router.get("/routines/current")
async def get_current_routine(
    goal: str = "hypertrophy",
    user: dict = Depends(get_current_user)
):
    """Get the current 15-day routine for the user"""
    user_id = str(user["_id"])
    difficulty = user.get("profile", {}).get("fitness_level", "intermediate")
    
    routine = generate_routine(
        user_id=user_id,
        goal=goal,
        difficulty=difficulty,
        routine_number=1,
        week_number=1
    )
    
    return routine

@api_router.post("/routines/generate")
async def generate_custom_routine(
    request: RoutineRequest,
    user: dict = Depends(get_current_user)
):
    """Generate a custom routine based on parameters"""
    user_id = str(user["_id"])
    difficulty = request.difficulty or user.get("profile", {}).get("fitness_level", "intermediate")
    
    routine = generate_routine(
        user_id=user_id,
        goal=request.goal,
        difficulty=difficulty,
        routine_number=request.routine_number,
        week_number=request.week_number
    )
    
    # Save routine to database
    routine_doc = {
        **routine,
        "user_id": user_id,
        "created_at": datetime.utcnow()
    }
    await db.saved_routines.insert_one(routine_doc)
    
    return routine

@api_router.get("/routines/program")
async def get_full_program(
    goal: str = "hypertrophy",
    routines_per_week: int = 3,
    user: dict = Depends(get_current_user)
):
    """Get a complete 15-day program with multiple routines"""
    user_id = str(user["_id"])
    difficulty = user.get("profile", {}).get("fitness_level", "intermediate")
    
    program = generate_full_program(
        user_id=user_id,
        goal=goal,
        difficulty=difficulty,
        routines_per_week=routines_per_week
    )
    
    return program

@api_router.get("/routines/samples")
async def get_sample_routines():
    """Get sample routines for different goals and levels (no auth required)"""
    return {
        "samples": SAMPLE_ROUTINES,
        "available_goals": list(GOAL_TEMPLATES.keys()),
        "goal_descriptions": {
            key: val["description"] for key, val in GOAL_TEMPLATES.items()
        }
    }

@api_router.get("/routines/cycle-info")
async def get_routine_cycle_info():
    """Get information about the current routine cycle"""
    cycle = get_current_routine_cycle()
    base_date = datetime(2025, 1, 1)
    cycle_start = base_date + timedelta(days=cycle * 15)
    cycle_end = cycle_start + timedelta(days=14)
    days_remaining = (cycle_end - datetime.utcnow()).days + 1
    
    return {
        "current_cycle": cycle + 1,
        "cycle_start": cycle_start.strftime("%Y-%m-%d"),
        "cycle_end": cycle_end.strftime("%Y-%m-%d"),
        "days_remaining": max(0, days_remaining),
        "next_cycle_start": (cycle_end + timedelta(days=1)).strftime("%Y-%m-%d")
    }

@api_router.get("/routines/saved")
async def get_saved_routines(
    user: dict = Depends(get_current_user),
    limit: int = 10
):
    """Get user's saved routines"""
    user_id = str(user["_id"])
    
    routines = await db.saved_routines.find(
        {"user_id": user_id}
    ).sort("created_at", -1).limit(limit).to_list(limit)
    
    # Remove MongoDB _id from response
    for routine in routines:
        routine.pop("_id", None)
    
    return routines

# ============== EXERCISE DATABASE ROUTES ==============

@api_router.get("/exercises")
async def get_all_exercises():
    """Get all exercises from the database"""
    exercises = []
    for ex_id, exercise in EXERCISE_DATABASE.items():
        exercises.append({
            "id": ex_id,
            "name": exercise["name"],
            "name_en": exercise["name_en"],
            "muscle_group": exercise["muscle_group"],
            "equipment": exercise["equipment"],
            "difficulty": exercise["difficulty"],
            "video_url": exercise["video_url"],
            "video_thumbnail": exercise["video_thumbnail"]
        })
    return exercises

@api_router.get("/exercises/{exercise_id}")
async def get_exercise_detail(exercise_id: str):
    """Get detailed information about a specific exercise"""
    if exercise_id not in EXERCISE_DATABASE:
        raise HTTPException(status_code=404, detail="Exercise not found")
    
    return EXERCISE_DATABASE[exercise_id]

@api_router.get("/exercises/muscle-group/{muscle_group}")
async def get_exercises_by_muscle_group(muscle_group: str):
    """Get exercises filtered by muscle group"""
    exercises = []
    for ex_id, exercise in EXERCISE_DATABASE.items():
        if exercise["muscle_group"] == muscle_group:
            exercises.append({
                "id": ex_id,
                "name": exercise["name"],
                "name_en": exercise["name_en"],
                "equipment": exercise["equipment"],
                "difficulty": exercise["difficulty"],
                "video_url": exercise["video_url"]
            })
    return exercises

@api_router.get("/exercises/equipment/{equipment}")
async def get_exercises_by_equipment(equipment: str):
    """Get exercises filtered by equipment"""
    exercises = []
    for ex_id, exercise in EXERCISE_DATABASE.items():
        if exercise["equipment"] == equipment or equipment == "all":
            exercises.append({
                "id": ex_id,
                "name": exercise["name"],
                "name_en": exercise["name_en"],
                "muscle_group": exercise["muscle_group"],
                "difficulty": exercise["difficulty"],
                "video_url": exercise["video_url"]
            })
    return exercises

# ============== ROOT ROUTES ==============

@api_router.get("/")
async def root():
    return {"message": "AlphaFit Pro API v1.0", "status": "healthy"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

# Include router
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
