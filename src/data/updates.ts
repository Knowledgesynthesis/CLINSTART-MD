/** Practice-changing guideline updates reflected in the content (newest first). */
export interface EvidenceUpdate {
  date: string;
  source: string;
  change: string;
  conditionId: string;
}

export const updates: EvidenceUpdate[] = [
  { date: '2026-03', source: 'Surviving Sepsis Campaign 2026', change: 'Screen with NEWS2/MEWS/SIRS, not qSOFA; no routine empirical antifungals.', conditionId: 'sepsis' },
  { date: '2026-02', source: 'AHA/ACC Acute PE 2026', change: '"Massive/submassive" replaced by categories A–E; LMWH preferred over UFH; no systemic lytics in A–C.', conditionId: 'pulmonary-embolism' },
  { date: '2026', source: 'AHA/ASA Acute Ischemic Stroke 2026', change: 'Tenecteplase 0.25 mg/kg first-line alongside alteplase; thrombectomy for large-core infarcts.', conditionId: 'stroke-ischemic' },
  { date: '2026', source: 'ESC Heart Failure 2026', change: '"Acute" heart failure renamed "decompensated"; phenotypes simplified by LVEF.', conditionId: 'adhf' },
  { date: '2026', source: 'GOLD 2026', change: 'One moderate exacerbation now places a patient in group E and should prompt treatment escalation.', conditionId: 'copd-exacerbation' },
  { date: '2025-12', source: 'FDA / AstraZeneca', change: 'Andexanet withdrawn from the US market — reverse factor Xa inhibitors with 4F-PCC.', conditionId: 'ich' },
  { date: '2025-10', source: 'WHO/FIGO/ICM PPH 2025', change: 'PPH diagnosed at ≥300 mL with abnormal vital signs; calibrated drapes + E-MOTIVE bundle.', conditionId: 'postpartum-hemorrhage' },
  { date: '2025-10', source: 'AHA CPR & ECC 2025', change: 'Opioid emergencies: naloxone plus immediate CPR if pulseless; revised chain of survival.', conditionId: 'opioid-overdose' },
  { date: '2025', source: 'ATLS 11th edition', change: 'xABCDE — control exsanguinating hemorrhage before airway.', conditionId: 'major-trauma' },
  { date: '2025', source: 'ACC/AHA ACS 2025', change: 'Single ACS guideline: ticagrelor or prasugrel over clopidogrel for PCI; complete revascularization is Class 1.', conditionId: 'acs' },
  { date: '2025', source: 'AHA/ACC High Blood Pressure 2025', change: '"Hypertensive urgency" is now "severe hypertension" — oral therapy and follow-up, not IV drugs.', conditionId: 'hypertensive-emergency' },
  { date: '2025-04', source: 'WHO Meningitis 2025', change: 'First global meningitis guideline: ceftriaxone empirically, dexamethasone with the first dose.', conditionId: 'meningitis' },
  { date: '2024', source: 'ADA/EASD/JBDS/AACE/DTS 2024', change: 'DKA redefined by β-OHB ≥3.0 mmol/L; resolution β-OHB <0.6 and pH ≥7.3.', conditionId: 'dka' },
];
