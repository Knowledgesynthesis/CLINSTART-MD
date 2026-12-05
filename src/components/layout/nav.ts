import {
  BookOpen,
  Calculator,
  HeartPulse,
  Layers,
  ListChecks,
  Stethoscope,
  Trophy,
  Workflow,
  BookText,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  desc: string;
}

export const navItems: NavItem[] = [
  { to: '/learn', label: 'Learn', icon: BookOpen, desc: '48 conditions, first test to disposition' },
  { to: '/complaints', label: 'Complaints', icon: Stethoscope, desc: 'Start from what the patient brings' },
  { to: '/cases', label: 'Cases', icon: HeartPulse, desc: 'Branching simulations with live vitals' },
  { to: '/quiz', label: 'Quiz', icon: ListChecks, desc: 'Board-style questions with explanations' },
  { to: '/flashcards', label: 'Flashcards', icon: Layers, desc: 'Spaced repetition of the essentials' },
  { to: '/algorithms', label: 'Algorithms', icon: Workflow, desc: 'Step-through decision pathways' },
  { to: '/calculators', label: 'Calculators', icon: Calculator, desc: 'Validated scores with interpretation' },
  { to: '/glossary', label: 'Glossary', icon: BookText, desc: 'Terms, signs and scores' },
  { to: '/progress', label: 'Progress', icon: Trophy, desc: 'Mastery, streak and weak spots' },
];
