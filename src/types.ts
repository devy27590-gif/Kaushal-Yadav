export type View = 'dashboard' | 'notes' | 'calendar' | 'challenge' | 'settings' | 'podcast';

export type RPGRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export interface RPGStats {
  level: number;
  xp: number;
  maxXp: number;
  hp: number;
  maxHp: number;
  rank: RPGRank;
  playerName: string;
  dailyQuests: DailyQuest[];
}

export interface DailyQuest {
  id: string;
  title: string;
  completed: boolean;
  xpReward: number;
  hpReward: number;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  createdAt: number;
  dueDate?: number;
  skippedAt?: number;
}

export interface EmergencyState {
  isActive: boolean;
  timeLeft: number; // seconds
}

export interface RealityMirror {
  id: string;
  weekEnding: number;
  wastedHours: number;
  completedGoals: number;
  excusesCount: number;
  distractionSources: string[];
  brutalVerdict: string;
}

export interface LieDetectorReport {
  id: string;
  timestamp: number;
  statement: string;
  stressLevel: number; // 0-100
  probabilityOfDeception: number; // 0-100
  detectedAnomalies: string[];
  coachVerdict: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  updatedAt: number;
  type?: 'note' | 'journal';
  mood?: 'excellent' | 'good' | 'neutral' | 'low' | 'bad';
}

export interface FocusSession {
  id: string;
  duration: number;
  startTime: number;
  wasSuccessful: boolean;
  category: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  duration: string;
  category: string;
  color: string;
}

export interface AppUsage {
  name: string;
  time: string;
  color: string;
  percentage: number;
  isLocked?: boolean;
}

export interface ScreenTimeData {
  totalTime: string;
  averageAllowed: string;
  apps: AppUsage[];
}
