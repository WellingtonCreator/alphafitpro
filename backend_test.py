#!/usr/bin/env python3
"""
AlphaFit Pro Backend API Testing
Tests all NEW endpoints added for Stripe, Engagement, Notifications, and Smart Scale features
"""

import requests
import json
import time
from datetime import datetime

# Backend URL from frontend .env
BASE_URL = "https://fitness-stage.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.token = None
        self.user_id = None
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        })
    
    def log(self, message, status="INFO"):
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {status}: {message}")
    
    def test_auth_setup(self):
        """Test user registration and login to get auth token"""
        self.log("=== Testing Auth Setup ===")
        
        # Test Registration
        register_data = {
            "email": "stripetest@test.com",
            "password": "test123",
            "name": "Stripe User"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/auth/register", json=register_data)
            if response.status_code == 200:
                data = response.json()
                self.token = data.get("access_token")
                self.user_id = data.get("user", {}).get("id")
                self.session.headers.update({"Authorization": f"Bearer {self.token}"})
                self.log("✅ Registration successful - got auth token")
                return True
            elif response.status_code == 400 and "already registered" in response.text:
                self.log("User already exists, trying login...")
                return self.test_login()
            else:
                self.log(f"❌ Registration failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Registration error: {e}", "ERROR")
            return False
    
    def test_login(self):
        """Test user login"""
        login_data = {
            "email": "stripetest@test.com",
            "password": "test123"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/auth/login", json=login_data)
            if response.status_code == 200:
                data = response.json()
                self.token = data.get("access_token")
                self.user_id = data.get("user", {}).get("id")
                self.session.headers.update({"Authorization": f"Bearer {self.token}"})
                self.log("✅ Login successful - got auth token")
                return True
            else:
                self.log(f"❌ Login failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Login error: {e}", "ERROR")
            return False
    
    def test_stripe_checkout(self):
        """Test Stripe checkout session creation"""
        self.log("=== Testing Stripe Checkout ===")
        
        checkout_data = {
            "plan": "monthly",
            "origin_url": "http://localhost:3000"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/checkout/create", json=checkout_data)
            if response.status_code == 200:
                data = response.json()
                url = data.get("url")
                session_id = data.get("session_id")
                
                if url and session_id and "stripe.com" in url:
                    self.log("✅ Stripe checkout session created successfully")
                    self.log(f"   Session ID: {session_id}")
                    self.log(f"   Checkout URL: {url[:50]}...")
                    return session_id
                else:
                    self.log(f"❌ Invalid checkout response: {data}", "ERROR")
                    return None
            else:
                self.log(f"❌ Checkout creation failed: {response.status_code} - {response.text}", "ERROR")
                return None
        except Exception as e:
            self.log(f"❌ Checkout creation error: {e}", "ERROR")
            return None
    
    def test_checkout_status(self, session_id):
        """Test checkout status checking"""
        if not session_id:
            self.log("❌ No session ID to test checkout status", "ERROR")
            return False
        
        try:
            response = self.session.get(f"{BASE_URL}/checkout/status/{session_id}")
            if response.status_code == 200:
                data = response.json()
                status = data.get("status")
                payment_status = data.get("payment_status")
                self.log(f"✅ Checkout status retrieved: {status}, payment: {payment_status}")
                return True
            else:
                self.log(f"❌ Checkout status failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Checkout status error: {e}", "ERROR")
            return False
    
    def test_weekly_challenges(self):
        """Test weekly challenges endpoint"""
        self.log("=== Testing Weekly Challenges ===")
        
        try:
            response = self.session.get(f"{BASE_URL}/challenges/weekly")
            if response.status_code == 200:
                challenges = response.json()
                if isinstance(challenges, list) and len(challenges) > 0:
                    self.log(f"✅ Weekly challenges retrieved: {len(challenges)} challenges")
                    
                    # Verify challenge structure
                    first_challenge = challenges[0]
                    required_fields = ["id", "name", "description", "target", "current", "completed", "progress_percent", "xp"]
                    missing_fields = [field for field in required_fields if field not in first_challenge]
                    
                    if not missing_fields:
                        self.log("✅ Challenge structure is correct")
                        for challenge in challenges[:2]:  # Show first 2 challenges
                            self.log(f"   {challenge['name']}: {challenge['current']}/{challenge['target']} ({challenge['progress_percent']}%)")
                        return True
                    else:
                        self.log(f"❌ Missing fields in challenge: {missing_fields}", "ERROR")
                        return False
                else:
                    self.log("❌ No challenges returned or invalid format", "ERROR")
                    return False
            else:
                self.log(f"❌ Weekly challenges failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Weekly challenges error: {e}", "ERROR")
            return False
    
    def test_engagement_stats(self):
        """Test engagement stats endpoint"""
        self.log("=== Testing Engagement Stats ===")
        
        try:
            response = self.session.get(f"{BASE_URL}/engagement/stats")
            if response.status_code == 200:
                stats = response.json()
                required_fields = ["total_xp", "level", "streak"]
                missing_fields = [field for field in required_fields if field not in stats]
                
                if not missing_fields:
                    self.log("✅ Engagement stats retrieved successfully")
                    self.log(f"   Level: {stats.get('level')}, XP: {stats.get('total_xp')}, Streak: {stats.get('streak')}")
                    return True
                else:
                    self.log(f"❌ Missing fields in stats: {missing_fields}", "ERROR")
                    return False
            else:
                self.log(f"❌ Engagement stats failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Engagement stats error: {e}", "ERROR")
            return False
    
    def test_notification_preferences(self):
        """Test notification preferences endpoints"""
        self.log("=== Testing Notification Preferences ===")
        
        # Test GET preferences
        try:
            response = self.session.get(f"{BASE_URL}/notifications/preferences")
            if response.status_code == 200:
                prefs = response.json()
                self.log("✅ Notification preferences retrieved")
                self.log(f"   Default prefs: {json.dumps(prefs, indent=2)}")
            else:
                self.log(f"❌ Get preferences failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Get preferences error: {e}", "ERROR")
            return False
        
        # Test PUT preferences
        new_prefs = {
            "workout_reminders": False,
            "achievement_alerts": True,
            "weekly_summary": True,
            "motivation_quotes": False,
            "reminder_time": "20:00"
        }
        
        try:
            response = self.session.put(f"{BASE_URL}/notifications/preferences", json=new_prefs)
            if response.status_code == 200:
                data = response.json()
                if data.get("success"):
                    self.log("✅ Notification preferences updated successfully")
                    return True
                else:
                    self.log(f"❌ Preferences update failed: {data}", "ERROR")
                    return False
            else:
                self.log(f"❌ Update preferences failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Update preferences error: {e}", "ERROR")
            return False
    
    def test_push_token_registration(self):
        """Test push token registration"""
        self.log("=== Testing Push Token Registration ===")
        
        token_data = {
            "push_token": "ExponentPushToken[test123]"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/notifications/register-token", json=token_data)
            if response.status_code == 200:
                data = response.json()
                if data.get("success"):
                    self.log("✅ Push token registered successfully")
                    return True
                else:
                    self.log(f"❌ Push token registration failed: {data}", "ERROR")
                    return False
            else:
                self.log(f"❌ Push token registration failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Push token registration error: {e}", "ERROR")
            return False
    
    def test_smart_scale(self):
        """Test smart scale endpoints"""
        self.log("=== Testing Smart Scale ===")
        
        # Test POST scale reading
        scale_data = {
            "weight": 75.5,
            "body_fat": 18.0,
            "muscle_mass": 35.0,
            "water_percentage": 55.0
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/scale/reading", json=scale_data)
            if response.status_code == 200:
                data = response.json()
                if data.get("success"):
                    self.log("✅ Scale reading saved successfully")
                    self.log(f"   Entry ID: {data.get('entry_id')}")
                else:
                    self.log(f"❌ Scale reading save failed: {data}", "ERROR")
                    return False
            else:
                self.log(f"❌ Scale reading save failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Scale reading save error: {e}", "ERROR")
            return False
        
        # Test GET scale history
        try:
            response = self.session.get(f"{BASE_URL}/scale/history")
            if response.status_code == 200:
                history = response.json()
                if isinstance(history, list):
                    self.log(f"✅ Scale history retrieved: {len(history)} entries")
                    if len(history) > 0:
                        latest = history[0]
                        self.log(f"   Latest: {latest.get('weight')}kg, {latest.get('body_fat_percentage')}% BF")
                    return True
                else:
                    self.log(f"❌ Invalid scale history format: {history}", "ERROR")
                    return False
            else:
                self.log(f"❌ Scale history failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Scale history error: {e}", "ERROR")
            return False
    
    def test_subscription_status(self):
        """Test subscription status endpoint"""
        self.log("=== Testing Subscription Status ===")
        
        try:
            response = self.session.get(f"{BASE_URL}/subscription/status")
            if response.status_code == 200:
                status = response.json()
                self.log("✅ Subscription status retrieved")
                self.log(f"   Premium: {status.get('is_premium')}, Plan: {status.get('plan')}")
                return True
            else:
                self.log(f"❌ Subscription status failed: {response.status_code} - {response.text}", "ERROR")
                return False
        except Exception as e:
            self.log(f"❌ Subscription status error: {e}", "ERROR")
            return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        self.log("🚀 Starting AlphaFit Pro Backend API Tests")
        self.log(f"Testing against: {BASE_URL}")
        
        results = {}
        
        # Auth setup is required for all other tests
        if not self.test_auth_setup():
            self.log("❌ Auth setup failed - cannot continue with other tests", "ERROR")
            return results
        
        # Test all new endpoints
        session_id = self.test_stripe_checkout()
        results["stripe_checkout"] = session_id is not None
        results["checkout_status"] = self.test_checkout_status(session_id)
        results["weekly_challenges"] = self.test_weekly_challenges()
        results["engagement_stats"] = self.test_engagement_stats()
        results["notification_preferences"] = self.test_notification_preferences()
        results["push_token"] = self.test_push_token_registration()
        results["smart_scale"] = self.test_smart_scale()
        results["subscription_status"] = self.test_subscription_status()
        
        # Summary
        self.log("\n=== TEST SUMMARY ===")
        passed = sum(1 for result in results.values() if result is True)
        total = len(results)
        
        for test_name, result in results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            self.log(f"{test_name}: {status}")
        
        self.log(f"\nOverall: {passed}/{total} tests passed")
        
        return results

if __name__ == "__main__":
    tester = BackendTester()
    results = tester.run_all_tests()