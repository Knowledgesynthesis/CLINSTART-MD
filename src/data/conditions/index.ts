import type { Acuity, ComplaintId, Condition, Specialty } from '@/types';
import { cardiology } from './cardiology';
import { pulmonology } from './pulmonology';
import { neurology } from './neurology';
import { giSurgery } from './gi-surgery';
import { endocrinology } from './endocrinology';
import { infectiousDisease } from './infectious-disease';
import { nephrology } from './nephrology';
import { hematologyOncology } from './hematology-oncology';
import { obstetricsGynecology } from './obstetrics-gynecology';
import { pediatrics } from './pediatrics';
import { emergencyMedicine, toxicology } from './emergency-toxicology';

export const conditions: Condition[] = [
  ...cardiology,
  ...pulmonology,
  ...neurology,
  ...giSurgery,
  ...endocrinology,
  ...infectiousDisease,
  ...nephrology,
  ...hematologyOncology,
  ...obstetricsGynecology,
  ...pediatrics,
  ...emergencyMedicine,
  ...toxicology,
];

export const conditionById: Record<string, Condition> = Object.fromEntries(conditions.map((c) => [c.id, c]));

export const specialties: { id: Specialty; label: string; blurb: string }[] = [
  { id: 'cardiology', label: 'Cardiology', blurb: 'ACS, heart failure, arrhythmia, aorta, tamponade' },
  { id: 'pulmonology', label: 'Pulmonology', blurb: 'PE, pneumothorax, pneumonia, COPD, asthma' },
  { id: 'neurology', label: 'Neurology', blurb: 'Stroke, TIA, hemorrhage, seizures, meningitis' },
  { id: 'gastroenterology', label: 'Gastroenterology', blurb: 'GI bleeding, cholangitis, pancreatitis' },
  { id: 'surgery', label: 'Surgery', blurb: 'Appendicitis, mesenteric ischemia, torsion' },
  { id: 'endocrinology', label: 'Endocrinology', blurb: 'DKA, HHS, hypoglycemia, adrenal, thyroid' },
  { id: 'infectious-disease', label: 'Infectious Disease', blurb: 'Sepsis, febrile neutropenia, necrotizing infection' },
  { id: 'nephrology', label: 'Nephrology', blurb: 'Potassium, sodium, acute kidney injury' },
  { id: 'hematology-oncology', label: 'Hematology/Oncology', blurb: 'DVT, tumor lysis' },
  { id: 'obstetrics-gynecology', label: 'Obstetrics/Gynecology', blurb: 'Ectopic, preeclampsia, postpartum hemorrhage' },
  { id: 'pediatrics', label: 'Pediatrics', blurb: 'Bronchiolitis, croup, febrile infant' },
  { id: 'emergency-medicine', label: 'Emergency Medicine', blurb: 'Anaphylaxis, trauma, syncope' },
  { id: 'toxicology', label: 'Toxicology', blurb: 'Opioids, acetaminophen' },
];

export const specialtyLabel = Object.fromEntries(specialties.map((s) => [s.id, s.label])) as Record<Specialty, string>;

export const complaints: { id: ComplaintId; label: string; ask: string }[] = [
  { id: 'chest-pain', label: 'Chest pain', ask: 'ECG within 10 minutes. Then: is it ACS, dissection, PE, pneumothorax or tamponade?' },
  { id: 'dyspnea', label: 'Shortness of breath', ask: 'SpO₂, work of breathing, lung ultrasound — airway, lungs, heart or blood?' },
  { id: 'abdominal-pain', label: 'Abdominal pain', ask: 'Pregnancy test, peritonism, shock — and pain out of proportion to the exam.' },
  { id: 'syncope', label: 'Syncope', ask: 'ECG, orthostatics, and the hidden bleeders: GI bleed, ectopic, dissection.' },
  { id: 'altered-mental-status', label: 'Altered mental status', ask: 'Glucose first. Then oxygen, perfusion, temperature, toxins, focal signs.' },
  { id: 'seizure', label: 'Seizure', ask: 'Benzodiazepine at 5 minutes; glucose, sodium, pregnancy, toxins.' },
  { id: 'fever', label: 'Fever', ask: 'Sepsis screen, source, and who is immunocompromised or very young.' },
  { id: 'hypotension', label: 'Hypotension/shock', ask: 'Which pump, pipe or tank failed? POCUS (RUSH) answers fast.' },
  { id: 'trauma', label: 'Trauma', ask: 'Stop the bleeding first (xABCDE), then airway and breathing.' },
  { id: 'palpitations', label: 'Palpitations', ask: 'Stable or unstable? Narrow or wide? Regular or irregular?' },
  { id: 'weakness', label: 'Weakness', ask: 'Focal (stroke) or generalized (K⁺, Na⁺, glucose, cortisol, sepsis)?' },
  { id: 'headache', label: 'Headache', ask: 'Thunderclap, fever + stiff neck, pregnancy, anticoagulation, focal signs.' },
  { id: 'bleeding', label: 'Bleeding', ask: 'Shock index, anticoagulant reversal, source control.' },
  { id: 'limb-pain-swelling', label: 'Limb pain/swelling', ask: 'DVT, necrotizing infection, compartment syndrome, ischemia.' },
  { id: 'poisoning', label: 'Poisoning', ask: 'ABCs, glucose, ECG, acetaminophen and salicylate levels in every intentional overdose.' },
];

export const complaintLabel = Object.fromEntries(complaints.map((c) => [c.id, c.label])) as Record<ComplaintId, string>;

export const acuityMeta: Record<Acuity, { label: string; rank: number }> = {
  critical: { label: 'Critical', rank: 0 },
  emergent: { label: 'Emergent', rank: 1 },
  urgent: { label: 'Urgent', rank: 2 },
};

export function conditionsForComplaint(id: ComplaintId): Condition[] {
  return conditions
    .filter((c) => c.complaints.includes(id))
    .sort((a, b) => acuityMeta[a.acuity].rank - acuityMeta[b.acuity].rank || a.name.localeCompare(b.name));
}

export function conditionsForSpecialty(id: Specialty): Condition[] {
  return conditions.filter((c) => c.specialty === id);
}
