export interface CyberTypeCard {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  tag: string;
  example: string;
  counterAction: string;
}

export interface ImpactCategory {
  id: 'emotional' | 'social' | 'academic' | 'digital';
  title: string;
  subtitle: string;
  points: string[];
  quote: string;
}

export interface ImpactScenario {
  id: string;
  title: string;
  triggerMessage: string;
  context: string;
  impacts: {
    immediate: string;
    oneWeek: string;
    oneMonth: string;
  };
  interventionOutcome: string;
}

export interface WarningSignItem {
  id: string;
  sign: string;
  detail: string;
  context: string;
}

export interface ActionStep {
  stepNumber: string;
  title: string;
  tagline: string;
  description: string;
  practicalTips: string[];
  exampleAction: string;
}

export interface SimulatorOption {
  id: string;
  text: string;
  isOptimal: boolean;
  score: number;
  explanation: string;
  learningTakeaway: string;
}

export interface SimulatorScenario {
  id: number;
  title: string;
  category: string;
  context: string;
  situation: string;
  options: SimulatorOption[];
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  category: string;
}

export interface CitizenPrinciple {
  id: number;
  title: string;
  summary: string;
  actionableCommitment: string;
  realWorldScenario: string;
  iconName: string;
}

export interface SafetyToolkitItem {
  id: string;
  title: string;
  category: 'privacy' | 'security' | 'behavior';
  shortDesc: string;
  actionSteps: string[];
  platformTip: string;
}

export interface MythFactItem {
  id: string;
  myth: string;
  fact: string;
  detail: string;
  source: string;
}

export interface VerifiedStat {
  id: string;
  metric: string;
  label: string;
  description: string;
  sourceName: string;
  sourceYear: string;
  url: string;
  population: string;
}

export interface HelplineResource {
  region: string;
  service: string;
  contact: string;
  available: string;
  description: string;
  website: string;
}

export type CyberRegionId = 'uae' | 'india' | 'usa' | 'europe';

export type CyberHelpCategory = 'emergency' | 'cyber-cell' | 'child-safety' | 'crisis-support';

export interface CyberHelpEntry {
  id: string;
  region: CyberRegionId;
  jurisdiction: string;
  authority: string;
  serviceName: string;
  category: CyberHelpCategory;
  phone?: string;
  phoneNote?: string;
  secondaryChannel?: string;
  email?: string;
  portalLabel?: string;
  portalUrl?: string;
  availability: string;
  whenToUse: string;
}

export interface CyberRegionTabMeta {
  id: CyberRegionId;
  label: string;
  shortLabel: string;
  badge: string;
  headline: string;
  summary: string;
  emergencyCode: string;
  emergencyNote: string;
}

