export type UserState = "new" | "incomplete" | "emerging" | "job-ready";
export type ExperienceLevel = "entry" | "junior" | "mid" | "senior";
export type WorkPreference = "remote" | "onsite" | "hybrid";
export type StageStatus = "locked" | "active" | "in-progress" | "complete";
export type OfferStatus = "pending" | "accepted" | "declined";
export type Availability = "open" | "not-available";

export interface SkillScore {
  name: string;
  score: number;
}

export interface MinorAssessment {
  id: string;
  title: string;
  type: "language" | "specialization" | "soft-skill";
  estimatedTime: string;
  description: string;
  passed?: boolean;
  lastAttemptDate?: string;
}

export interface Offer {
  id: string;
  title: string;
  company: string;
  role: string;
  dateReceived: string;
  salary: string;
  description: string;
  fullDescription: string;
  status: OfferStatus;
}

export interface AIReportSection {
  title: string;
  content: string;
}

export interface AIReport {
  summary: string;
  sections: AIReportSection[];
  resources: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  link: string;
  category: string;
}

export interface StageQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  photo: string;
  region: string;
  educationLevel: string;
  linkedIn?: string;
  onboardingComplete: boolean;
  state: UserState;

  // Stage 1
  track?: string;
  specialization?: string;
  tools?: string[];
  claimedLevel?: ExperienceLevel;
  workPreference?: WorkPreference;
  stage1Complete: boolean;
  stage1Progress: number;

  // Stage 2
  validatedLevel?: ExperienceLevel;
  stage2Complete: boolean;
  stage2Retakes: number;
  levelMatchesClaim?: boolean;

  // Stage 3
  mainAssessmentScore?: number;
  stage3Complete: boolean;
  violations: number;
  retakeCount: number;
  lastAttemptDate?: string;
  nextRetakeDate?: string;
  isVoided: boolean;

  // Minor assessments
  minorAssessments: MinorAssessment[];
  verifiedBadges: string[];

  // AI Report
  aiReport?: AIReport;
  aiSummary?: string;
  strengths: SkillScore[];
  professionalSkills: SkillScore[];
  softSkills: SkillScore[];

  // Offers
  offers: Offer[];

  // Employer activity
  employerContacts: number;
  recommendationsThisWeek: number;
  profileViewsThisWeek: number;
  searchAppearancesThisWeek: number;

  availability: Availability;
}
