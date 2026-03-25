export interface User {
  id: string;
  email: string;
  name: string;
  profile?: UserProfile;
  is_premium: boolean;
  streak: number;
  created_at: string;
}

export interface UserProfile {
  fitness_level?: string;
  goals?: string[];
  available_time?: number;
  equipment?: string[];
  weight?: number;
  height?: number;
  age?: number;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscle_group: string;
  equipment: string;
  duration_seconds: number;
  reps?: number;
  sets?: number;
  rest_seconds: number;
  video_placeholder: string;
  video_url?: string;
  video_id?: string;
  video_thumbnail?: string;
  instructions: string[];
}

export interface Workout {
  id: string;
  user_id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  total_duration: number;
  difficulty: string;
  generated_at: string;
  completed: boolean;
  completed_at?: string;
}

export interface ProgressEntry {
  id: string;
  user_id: string;
  date: string;
  weight?: number;
  bmi?: number;
  body_fat?: number;
  notes?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlocked_at?: string;
}

export interface DashboardStats {
  streak: number;
  total_workouts: number;
  week_workouts: number;
  current_weight?: number;
  unlocked_achievements: number;
  is_premium: boolean;
}
