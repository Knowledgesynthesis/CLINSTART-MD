import type { Condition } from '@/types';

export const hematologyOncology: Condition[] = [
  {
    id: 'dvt',
    name: 'Deep Vein Thrombosis',
    specialty: 'hematology-oncology',
    complaints: ['limb-pain-swelling'],
    acuity: 'urgent',
    bottomLine:
      'Wells score first. "DVT unlikely" → D-dimer (negative rules out); "likely" → compression ultrasound. Treat proximal DVT with a DOAC for at least 3 months; look for PE symptoms and phlegmasia.',
    recognize: [
      'Unilateral leg swelling, pain, warmth; calf ≥3 cm larger than the other side',
      'Risks: recent surgery/immobility, cancer, prior VTE, pregnancy/postpartum, estrogen, thrombophilia',
      'Phlegmasia cerulea dolens: massive swelling, cyanosis, pain → limb ischemia',
      'Upper-extremity DVT: central lines, thoracic outlet',
    ],
    stabilize: [
      { action: 'Anticoagulate', detail: 'Apixaban 10 mg BID ×7 d → 5 mg BID, or rivaroxaban 15 mg BID ×21 d → 20 mg daily' },
      { action: 'Start anticoagulation while waiting for imaging if suspicion is high and bleeding risk is low' },
      { action: 'LMWH if pregnancy, severe renal failure or GI absorption issues', detail: 'DOAC or LMWH for cancer-associated VTE' },
      { action: 'Phlegmasia → vascular surgery/IR (catheter-directed therapy)' },
      { action: 'Duration: 3 months if provoked by a transient factor; consider indefinite if unprovoked' },
    ],
    firstTest: {
      name: 'Wells DVT score → D-dimer (unlikely) or compression ultrasound (likely)',
      why: 'Pretest probability decides the test: a negative D-dimer excludes DVT only when probability is low.',
    },
    alsoOrder: ['CBC, creatinine, PT/aPTT, LFTs before anticoagulation', 'β-hCG in women of childbearing age', 'Age-appropriate cancer screening if unprovoked (extensive occult-cancer screening not recommended)'],
    mostAccurate: {
      name: 'Compression duplex ultrasound',
      why: 'Non-compressible vein is ~95% sensitive and specific for proximal DVT; venography is the historical reference standard, now rarely needed.',
    },
    traps: [
      { name: 'D-dimer when DVT is likely', why: 'A negative result does not exclude DVT at high pretest probability — go straight to ultrasound.' },
      { name: 'Thrombophilia testing in the ED', why: 'Does not change acute management and is distorted by acute clot and anticoagulants.' },
    ],
    numbers: [
      { label: 'Wells DVT', value: '≥2 = likely' },
      { label: 'Apixaban', value: '10 mg BID ×7 d → 5 mg BID' },
      { label: 'Rivaroxaban', value: '15 mg BID ×21 d → 20 mg daily' },
      { label: 'Duration (provoked)', value: '3 months' },
      { label: 'Age-adjusted D-dimer', value: 'Age × 10 µg/L (>50 y)' },
    ],
    redFlags: ['Dyspnea, chest pain or syncope (PE)', 'Phlegmasia', 'Active bleeding or recent major bleeding', 'Pregnancy', 'Thrombocytopenia (HIT if on heparin)'],
    pitfalls: [
      { dont: 'Use warfarin first-line when a DOAC fits', do: 'DOACs are equally effective with less bleeding (ASH 2020).' },
      { dont: 'Forget DOAC exceptions', do: 'Antiphospholipid syndrome (triple-positive), pregnancy, mechanical valves → warfarin or LMWH.' },
      { dont: 'Ignore isolated distal (calf) DVT', do: 'Repeat ultrasound in 1–2 weeks or anticoagulate if symptomatic or high risk.' },
    ],
    pearls: [
      'ASH 2020: home treatment over hospital for uncomplicated DVT; DOAC over VKA.',
      'Age-adjusted D-dimer (age × 10 µg/L over 50) is validated for PE (ADJUST-PE) and supported for DVT by cohort data — it rules out more older patients safely.',
      'Thrombolysis/catheter therapy is reserved for phlegmasia — routine use did not prevent post-thrombotic syndrome (ATTRACT).',
    ],
    disposition: 'Most → home with DOAC. Admit if phlegmasia, PE with instability, high bleeding risk or no follow-up.',
    sources: ['ASH 2020 VTE Treatment Guidelines', 'CHEST 2021 Antithrombotic Therapy for VTE', 'ATTRACT Trial (NEJM 2017)'],
    calculators: ['wells-dvt', 'ddimer-age'],
    keywords: ['DVT', 'blood clot', 'leg swelling', 'thrombosis', 'anticoagulation', 'apixaban', 'D-dimer'],
  },
  {
    id: 'tumor-lysis',
    name: 'Tumor Lysis Syndrome',
    specialty: 'hematology-oncology',
    complaints: ['weakness', 'seizure', 'palpitations'],
    acuity: 'critical',
    bottomLine:
      'High K⁺, phosphate and uric acid with low calcium after cancer therapy (or spontaneously in bulky, fast tumors). Aggressive IV fluids, rasburicase for high uric acid (check G6PD), treat hyperkalemia, early nephrology.',
    recognize: [
      'High risk: Burkitt lymphoma, ALL/AML with high WBC, bulky disease, high LDH, CKD',
      'Typically 12–72 h after chemotherapy; can occur before treatment',
      'Arrhythmia, seizures, tetany, oliguria',
      'Cairo–Bishop lab TLS: ≥2 of uric acid ≥8, K⁺ ≥6, phosphate ≥4.5 mg/dL, Ca²⁺ ≤7 (within 3 days before to 7 days after therapy)',
    ],
    stabilize: [
      { action: 'Cardiac monitoring; treat hyperkalemia', detail: 'Calcium, insulin/glucose, albuterol, binders' },
      { action: 'IV fluids 2–3 L/m²/day', detail: 'Target urine output ≥80–100 mL/m²/h unless overloaded' },
      { action: 'Rasburicase 0.2 mg/kg IV for uric acid >8 or high-risk', detail: 'Contraindicated in G6PD deficiency (hemolysis, methemoglobinemia)' },
      { action: 'Do not treat asymptomatic hypocalcemia', detail: 'Calcium-phosphate precipitates; give calcium only for symptoms/arrhythmia' },
      { action: 'Early dialysis for refractory K⁺, phosphate, overload or oliguria' },
    ],
    firstTest: {
      name: 'BMP + phosphate, calcium, uric acid, LDH',
      why: 'Defines laboratory TLS (Cairo–Bishop) and the urgent K⁺.',
    },
    alsoOrder: ['ECG', 'CBC', 'G6PD status before rasburicase', 'Strict input/output; repeat labs every 4–6 h'],
    mostAccurate: {
      name: 'Cairo–Bishop criteria (lab + clinical)',
      why: 'Clinical TLS = laboratory TLS plus AKI (creatinine ≥1.5× ULN), arrhythmia, seizure or death.',
    },
    traps: [
      { name: 'Urinary alkalinization with bicarbonate', why: 'No benefit with rasburicase and promotes calcium-phosphate precipitation.' },
      { name: 'Allopurinol to treat established hyperuricemia', why: 'Prevents new uric acid but does not lower existing levels — rasburicase does.' },
    ],
    numbers: [
      { label: 'Uric acid', value: '≥8 mg/dL' },
      { label: 'K⁺', value: '≥6 mEq/L' },
      { label: 'Phosphate', value: '≥4.5 mg/dL' },
      { label: 'Ca²⁺', value: '≤7 mg/dL' },
      { label: 'Rasburicase', value: '0.2 mg/kg (single fixed dose often enough)' },
    ],
    redFlags: ['K⁺ ≥6 with ECG changes', 'Oliguria/AKI', 'Seizure or tetany', 'Rising creatinine despite fluids'],
    pitfalls: [
      { dont: 'Give rasburicase without G6PD status in at-risk patients', do: 'Check G6PD; use allopurinol plus dialysis if deficient.' },
      { dont: 'Replace calcium for a lab value', do: 'Treat only symptomatic hypocalcemia.' },
      { dont: 'Draw uric acid after rasburicase at room temperature', do: 'Send on ice — the enzyme keeps working in the tube.' },
    ],
    pearls: [
      'Prevention by risk: low → hydration ± allopurinol; intermediate → allopurinol; high → rasburicase.',
      'A single 3–6 mg fixed rasburicase dose is usually effective for adults.',
    ],
    disposition: 'ICU or oncology unit with telemetry and dialysis access.',
    sources: ['Cairo–Bishop Criteria (Br J Haematol 2004)', 'Howard et al., NEJM 2011', 'ASCO/BSH TLS Guidance'],
    keywords: ['TLS', 'tumor lysis', 'rasburicase', 'uric acid', 'hyperphosphatemia', 'oncologic emergency'],
  },
];
