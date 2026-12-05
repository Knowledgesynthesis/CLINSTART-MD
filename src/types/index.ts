export type Specialty =
  | 'cardiology'
  | 'pulmonology'
  | 'neurology'
  | 'gastroenterology'
  | 'surgery'
  | 'endocrinology'
  | 'infectious-disease'
  | 'nephrology'
  | 'hematology-oncology'
  | 'obstetrics-gynecology'
  | 'pediatrics'
  | 'emergency-medicine'
  | 'toxicology';

export type ComplaintId =
  | 'chest-pain'
  | 'dyspnea'
  | 'abdominal-pain'
  | 'syncope'
  | 'altered-mental-status'
  | 'seizure'
  | 'fever'
  | 'hypotension'
  | 'trauma'
  | 'palpitations'
  | 'weakness'
  | 'headache'
  | 'bleeding'
  | 'limb-pain-swelling'
  | 'poisoning';

/** How fast the condition kills if missed. Drives ordering and badges. */
export type Acuity = 'critical' | 'emergent' | 'urgent';

export interface TestItem {
  name: string;
  /** Why this test, in one line. For traps: why it is wrong or premature here. */
  why: string;
}

export interface StabilizeStep {
  action: string;
  /** Dose, target or rationale. */
  detail?: string;
}

export interface Pitfall {
  dont: string;
  do: string;
}

export interface KeyNumber {
  label: string;
  value: string;
}

export interface Condition {
  id: string;
  name: string;
  specialty: Specialty;
  complaints: ComplaintId[];
  acuity: Acuity;
  /** The one sentence to remember. */
  bottomLine: string;
  /** Clinical clues and diagnostic criteria. */
  recognize: string[];
  /** Ordered stabilization: first item is the first priority. */
  stabilize: StabilizeStep[];
  /** THE initial test — fast, available, changes management now. */
  firstTest: TestItem;
  /** Other tests ordered alongside the first test. */
  alsoOrder: string[];
  /** Gold standard / confirmatory test, and the question it answers. */
  mostAccurate: TestItem;
  /** Tempting tests that are wrong, premature or low-value here. Used by drills. */
  traps: TestItem[];
  numbers: KeyNumber[];
  redFlags: string[];
  pitfalls: Pitfall[];
  /** Evidence-anchored pearls (trial or guideline named). */
  pearls: string[];
  disposition: string;
  sources: string[];
  calculators?: string[];
  algorithm?: string;
  keywords: string[];
}

export interface Vitals {
  hr: number;
  sbp: number;
  dbp: number;
  rr: number;
  spo2: number;
  temp: number;
}

export type Verdict = 'best' | 'good' | 'neutral' | 'harmful';

export interface CaseOption {
  id: string;
  text: string;
  verdict: Verdict;
  why: string;
  /** For harmful choices: what happens to the patient. */
  harm?: { vitals?: Partial<Vitals>; message: string };
}

export type StageKind = 'stabilize' | 'first-test' | 'interpret' | 'most-accurate' | 'next-step';

export interface CaseStage {
  id: string;
  kind: StageKind;
  prompt: string;
  /** Select-all-that-apply (true) vs single best answer (false). */
  multi: boolean;
  options: CaseOption[];
  /** Result revealed after the stage is submitted. */
  reveal?: string;
  /** Vitals after correct management of this stage. */
  vitalsAfter?: Partial<Vitals>;
}

export interface CaseScenario {
  id: string;
  conditionId: string;
  title: string;
  setting: string;
  difficulty: 1 | 2 | 3;
  presentation: string;
  vitals: Vitals;
  extras?: KeyNumber[];
  stages: CaseStage[];
  debrief: string[];
}

export type Skill = 'stabilize' | 'first-test' | 'most-accurate' | 'pitfall' | 'interpret';

interface QuestionBase {
  id: string;
  conditionId: string;
  skill: Skill;
  difficulty: 1 | 2 | 3;
  stem: string;
  explanation: string;
}

export interface McqQuestion extends QuestionBase {
  type: 'mcq';
  options: string[];
  /** Index into options. */
  answer: number;
}

export interface SequenceQuestion extends QuestionBase {
  type: 'sequence';
  /** Items in the CORRECT order. Shuffled for display. */
  items: string[];
}

export type Question = McqQuestion | SequenceQuestion;

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  related?: string[];
}

export type AlgoTone = 'danger' | 'info' | 'success' | 'warning';

export interface AlgoNode {
  id: string;
  title: string;
  body?: string;
  tone?: AlgoTone;
  /** Branching choices. A node without options is a terminal recommendation. */
  options?: { label: string; next: string }[];
  /** Links to conditions/tools shown on terminal nodes. */
  links?: { label: string; to: string }[];
}

export interface Algorithm {
  id: string;
  title: string;
  summary: string;
  complaint?: ComplaintId;
  start: string;
  nodes: Record<string, AlgoNode>;
  sources: string[];
}

export type CalcField =
  | { id: string; type: 'check'; label: string; points: number; hint?: string }
  | {
      id: string;
      type: 'select';
      label: string;
      options: { label: string; points: number }[];
      hint?: string;
    }
  | {
      id: string;
      type: 'number';
      label: string;
      unit?: string;
      min?: number;
      max?: number;
      step?: number;
      placeholder?: string;
    };

export type CalcValues = Record<string, number | boolean | undefined>;

export interface CalcResult {
  value: string;
  band: string;
  tone: 'success' | 'warning' | 'danger' | 'info';
  detail?: string;
}

export interface Calculator {
  id: string;
  name: string;
  short: string;
  purpose: string;
  fields: CalcField[];
  /** Returns null while required inputs are missing. */
  compute: (v: CalcValues) => CalcResult | null;
  source: string;
  caveat?: string;
  conditions: string[];
}
