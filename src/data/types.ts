export type TraitKey =
  | "visual"
  | "analytical"
  | "memorization"
  | "logical"
  | "practical"
  | "fastLearner"
  | "deepThinker";

export type Trait = { key: TraitKey; label: string; value: number };

export type ChapterStatus = "mastered" | "completed" | "learning" | "weak";

export type Chapter = {
  id: string;
  name: string;
  status: ChapterStatus;
  accuracy: number;
  studyMinutes: number;
  mistakes: number;
  review: string;
};

export type Subject = {
  id: string;
  name: string;
  short: string;
  mastery: number;
  trend: number;
  chapters: Chapter[];
};

export type DayLog = {
  date: string;
  minutes: number;
  questions: number;
  aiChats: number;
  weakReviewed: number;
};

export type TimelinePoint = {
  date: string;
  label: string;
  minutes: number;
  score: number;
  consistency: number;
  milestone?: string;
  exam?: string;
};

export type EvolutionMetric = {
  key: string;
  label: string;
  before: number;
  now: number;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  icon: string;
};

export type MistakeGroup = {
  concept: string;
  subject: string;
  severity: number;
  items: { question: string; chose: string; correct: string; when: string }[];
  suggestion: string;
};

export type CareerPath = {
  id: string;
  name: string;
  match: number;
  description: string;
  skills: string[];
  schools: { name: string; program: string; score: number; match: number }[];
};

export type Learner = {
  name: string;
  level: number;
  xp: number;
  xpToNext: number;
  streak: number;
  examName: string;
  examDaysLeft: number;
  traits: Trait[];
  subjects: Subject[];
  days: DayLog[];
  timeline: TimelinePoint[];
  evolution: EvolutionMetric[];
  badges: Badge[];
  mistakes: MistakeGroup[];
  careers: CareerPath[];
  schedule: { time: string; title: string; subject: string; done: boolean }[];
};
