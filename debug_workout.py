#!/usr/bin/env python3
"""
Debug script to test workout generation and video matching
"""

import requests
import json

# Backend URL
BACKEND_URL = "https://fitness-stage.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

def test_workout_generation_debug():
    """Test workout generation and examine the response"""
    
    # First login to get token
    login_url = f"{API_BASE}/auth/login"
    login_payload = {
        "email": "alphafit.test@example.com",
        "password": "AlphaFit2025!"
    }
    
    session = requests.Session()
    login_response = session.post(login_url, json=login_payload)
    
    if login_response.status_code != 200:
        print(f"Login failed: {login_response.status_code}")
        return
    
    token_data = login_response.json()
    auth_token = token_data["access_token"]
    session.headers.update({"Authorization": f"Bearer {auth_token}"})
    
    # Generate workout
    workout_url = f"{API_BASE}/workouts/generate"
    workout_payload = {"focus_area": "full_body"}
    
    workout_response = session.post(workout_url, json=workout_payload)
    
    if workout_response.status_code == 200:
        workout_data = workout_response.json()
        print("=== WORKOUT GENERATION DEBUG ===")
        print(f"Workout Name: {workout_data.get('name')}")
        print(f"Total Exercises: {len(workout_data.get('exercises', []))}")
        print()
        
        for i, exercise in enumerate(workout_data.get('exercises', []), 1):
            print(f"Exercise {i}: {exercise.get('name')}")
            print(f"  Description: {exercise.get('description', 'N/A')}")
            print(f"  Muscle Group: {exercise.get('muscle_group', 'N/A')}")
            print(f"  Equipment: {exercise.get('equipment', 'N/A')}")
            print(f"  Video URL: {exercise.get('video_url', 'MISSING')}")
            print(f"  Video ID: {exercise.get('video_id', 'MISSING')}")
            print(f"  Video Thumbnail: {exercise.get('video_thumbnail', 'MISSING')}")
            print()
    else:
        print(f"Workout generation failed: {workout_response.status_code}")
        print(workout_response.text)

if __name__ == "__main__":
    test_workout_generation_debug()