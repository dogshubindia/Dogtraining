export type BookView =
  | 'cover'
  | 'front-matter'
  | 'toc'
  | 'chapter'
  | 'breeds'
  | 'resources'
  | 'references'
  | 'glossary'
  | 'index'
  | 'author'
  | 'tools';

export type VisualDiagramId =
  | 'canine-anatomy'
  | 'body-language'
  | 'puppy-timeline'
  | 'training-ladder'
  | 'vaccination-schedule'
  | 'bcs-nutrition-chart'
  | 'coat-grooming-matrix'
  | 'breed-comparison-chart'
  | 'emergency-triage'
  | 'business-unit-economics';

export interface BookImageAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  figureNumber: string;
  credit: string;
  aspectRatio: '1:1' | '3:4' | '4:3' | '16:9';
}

export interface ChapterSection {
  heading: string;
  paragraphs: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface ChapterContent {
  id: string;
  partId: number;
  chapterNumber: string; // e.g., "1.1", "2.4"
  globalIndex: number; // 1-based chapter sequence
  title: string;
  subtitle: string;
  pageCount: number; // Deterministic A4 page span (2–3 pages)
  imageId?: string;
  diagramId?: VisualDiagramId;
  learningObjectives: string[];
  sections: ChapterSection[];
  stepsTitle?: string;
  steps: string[];
  example: {
    label: string;
    isHypothetical: boolean;
    title: string;
    narrative: string;
    outcome: string;
  };
  expertTips: string[];
  commonMistakes: string[];
  safetyPrecautions: string[];
  quickSummary: string;
  exercise: {
    title: string;
    prompt: string;
    checkpoints: string[];
  };
  referenceIds: string[];
  indexTerms: string[];
}

export interface BookPart {
  id: number;
  numeral: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  epigraph: string;
  epigraphSource: string;
  overview: string;
  coverImageId?: string;
  diagramId?: VisualDiagramId;
  chapters: ChapterContent[];
}

export interface BreedProfile {
  id: string;
  name: string;
  group: 'Small' | 'Medium' | 'Large & Giant' | 'Working & Guarding' | 'Family-Friendly' | 'Indian Native';
  origin: string;
  sizeCategory: 'Toy/Small' | 'Medium' | 'Large' | 'Giant';
  weightRangeKg: string;
  avgWeightKg: number;
  lifespanYears: string;
  avgLifespan: number;
  temperament: string[];
  exerciseRequirement: string;
  exerciseMinutesPerDay: number;
  groomingNeeds: 'Low' | 'Moderate' | 'High';
  groomingDetails: string;
  commonHealthRisks: string[];
  trainingDifficulty: 'Beginner-Friendly' | 'Moderate' | 'Experienced Handler';
  trainingScore: number; // 1 (easiest) to 5 (most challenging)
  idealEnvironment: string;
  familySuitability: 'Excellent' | 'Good with Older Kids' | 'Supervised Only';
  summary: string;
  indiaNotes: string;
}

export interface ReferenceItem {
  id: string;
  organization: string;
  title: string;
  year: string;
  category: 'Veterinary' | 'Behavior & Training' | 'Nutrition' | 'Animal Welfare' | 'Breeds' | 'India & Policy';
  url: string;
  note: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  partRef: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail?: string;
}

export interface ResourceTemplate {
  id: string;
  title: string;
  category: 'Daily Care' | 'Health Records' | 'Training & Behavior' | 'Adoption & Setup' | 'Business';
  description: string;
  type: 'checklist' | 'table';
  items?: ChecklistItem[];
  columns?: string[];
  sampleRows?: string[][];
}

export interface AuthorProfile {
  name: string;
  credentials: string;
  bio: string;
  dedication: string;
  publisherName: string;
  website: string;
  email: string;
  editionLabel: string;
  copyrightYear: string;
  city: string;
}

export interface PageEntry {
  kind: 'front' | 'part-opener' | 'chapter' | 'breed-catalog' | 'resource' | 'back';
  id: string;
  title: string;
  subtitle?: string;
  partId?: number;
  startPage: number;
  endPage: number;
}
