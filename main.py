import json
import sys
import subprocess
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load curriculum (Initial load, will be augmented dynamically)
try:
    with open("curriculum.json", "r") as f:
        CURRICULUM = json.load(f)
except FileNotFoundError:
    CURRICULUM = {"levels": []}

# --- Dynamic Curriculum Generator ---
def generate_lesson(level_id, lesson_id):
    """Generates a lesson procedurally if it doesn't exist."""
    
    # Game Development Curriculum (Level 50+)
    if level_id >= 50:
        game_topics = [
            "Text Adventure Basics", "Guess the Number Logic", "Tic Tac Toe Logic", 
            "Game Loops", "Player Classes", "Inventory Systems", 
            "NPC Interaction", "Simple Pathfinding", "Turn-Based Combat", "Save/Load Systems"
        ]
        topic = game_topics[(level_id - 50) % len(game_topics)]
        
        lesson = {
            "id": lesson_id,
            "title": f"Game Dev {level_id}: {topic} - Part {lesson_id}",
            "tasks": []
        }

        # 1. Theory Task
        lesson["tasks"].append({
            "id": 1,
            "type": "theory",
            "content": f"Welcome to Game Development! In this lesson, we explore {topic}. Games require logic, state management, and creativity.",
            "example": f"# Game Dev Concept: {topic}\nclass Game:\n    def start(self):\n        print('Starting {topic} game...')"
        })

        # 2. Generate Coding Tasks (Game Logic)
        for i in range(2, 11):
            # Procedural generation for game logic tasks
            # We'll simulate simple logic checks
            val = (i * level_id) % 100
            
            task = {
                "id": i,
                "type": "code",
                "instruction": f"Create a function that returns {val} to simulate a game score.",
                "initialCode": f"def get_score():\n    # Return {val}\n    pass\n\nprint(get_score())",
                "expectedOutput": f"{val}\n",
                "hint": f"return {val}"
            }
            lesson["tasks"].append(task)
            
        return lesson

    # Standard Curriculum (Levels 1-49)
    topics = ["Variables", "Loops", "Functions", "Lists", "Dictionaries", "Classes", "Modules", "File I/O", "Exceptions", "Decorators"]
    topic = topics[(level_id - 1) % len(topics)]
    
    lesson = {
        "id": lesson_id,
        "title": f"Lesson {lesson_id}: {topic} Practice {lesson_id}",
        "tasks": []
    }

    # 1. Theory Task (Always first)
    lesson["tasks"].append({
        "id": 1,
        "type": "theory",
        "content": f"In this lesson, we will practice {topic}. Remember, practice makes perfect!",
        "example": f"# Example of {topic}\nprint('Practicing {topic}')"
    })

    # 2. Generate 9 Coding Tasks (Total 10 tasks)
    for i in range(2, 11):
        a = i * level_id
        b = i + lesson_id
        expected = a + b
        
        task = {
            "id": i,
            "type": "code",
            "instruction": f"Calculate the sum of {a} and {b} and print it.",
            "initialCode": f"# Calculate {a} + {b}\n",
            "expectedOutput": f"{expected}\n",
            "hint": f"print({a} + {b})"
        }
        lesson["tasks"].append(task)
        
    return lesson

def ensure_curriculum_structure():
    """Ensures the curriculum has 5000 levels and 100 lessons per level."""
    
    # Ensure 5000 Levels (Massive Scale)
    current_levels = len(CURRICULUM["levels"])
    for i in range(current_levels + 1, 5001):
        title = f"Level {i}: Advanced Python {i}"
        desc = f"Mastering Python concepts - Stage {i}"
        
        if i >= 50:
            title = f"Level {i}: Game Development {i}"
            desc = f"Building Games & Logic - Stage {i}"

        CURRICULUM["levels"].append({
            "id": i,
            "title": title,
            "description": desc,
            "lessons": [] # We will load lessons lazily or just placeholders
        })

    # For the sake of the API response size, we won't pre-generate 1,000,000 lessons in memory.
    # We will generate them on demand or return a simplified structure for the map.
    # For the map view, we just need to know they exist.
    
    for level in CURRICULUM["levels"]:
        # Ensure 100 lessons exist in the structure (lightweight)
        current_lesson_count = len(level["lessons"])
        if current_lesson_count < 100:
            # We add lightweight placeholders. The full content will be fetched/generated when starting the lesson.
            # User asked for 100 lessons per level.
            for j in range(current_lesson_count + 1, 101): 
                 level["lessons"].append({
                    "id": j,
                    "title": f"Lesson {j}",
                    "tasks": [] # Empty tasks, will be filled on start
                })

ensure_curriculum_structure()

class CodeRequest(BaseModel):
    code: str

class SubmitRequest(BaseModel):
    code: str
    taskId: int
    lessonId: int
    levelId: int

@app.get("/api/curriculum")
async def get_curriculum():
    return CURRICULUM

@app.post("/api/run")
async def run_code(request: CodeRequest):
    try:
        # Run code in a separate process to avoid crashing the server
        # and to capture stdout/stderr
        process = subprocess.run(
            [sys.executable, "-c", request.code],
            capture_output=True,
            text=True,
            timeout=5 # 5 second timeout
        )
        return {
            "output": process.stdout,
            "error": process.stderr,
            "exit_code": process.returncode
        }
    except subprocess.TimeoutExpired:
        return {"output": "", "error": "Execution timed out.", "exit_code": -1}
    except Exception as e:
        return {"output": "", "error": str(e), "exit_code": -1}

@app.post("/api/submit")
async def submit_task(request: SubmitRequest):
    # Find the task
    task = None
    level = next((l for l in CURRICULUM["levels"] if l["id"] == request.levelId), None)
    if level:
        lesson = next((l for l in level["lessons"] if l["id"] == request.lessonId), None)
        if lesson:
            # Check if lesson needs generation (if tasks are empty)
            if not lesson["tasks"]:
                generated_lesson = generate_lesson(request.levelId, request.lessonId)
                lesson["tasks"] = generated_lesson["tasks"]
                lesson["title"] = generated_lesson["title"] # Update title too
            
            task = next((t for t in lesson["tasks"] if t["id"] == request.taskId), None)
    
    if not task:
        # Fallback: Generate it on the fly if not found (safety net)
        generated_lesson = generate_lesson(request.levelId, request.lessonId)
        task = next((t for t in generated_lesson["tasks"] if t["id"] == request.taskId), None)
        if not task:
             raise HTTPException(status_code=404, detail="Task not found")

    # Run the code
    run_result = await run_code(CodeRequest(code=request.code))
    
    user_output = run_result["output"]
    # Normalize newlines
    user_output = user_output.replace("\r\n", "\n")
    expected_output = task.get("expectedOutput", "").replace("\r\n", "\n")

    # Robust comparison: Strip all whitespace from both ends
    is_correct = user_output.strip() == expected_output.strip()
    
    return {
        "correct": is_correct,
        "userOutput": user_output,
        "expectedOutput": expected_output,
        "error": run_result["error"]
    }

# Mount static files
app.mount("/", StaticFiles(directory="static", html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
