import type { CalcField, CalcResult, CalcValues, Calculator } from '@/types';

/** Sum points of check and select fields. `complete` is false while any select is unanswered. */
export function sumPoints(fields: CalcField[], v: CalcValues): { total: number; complete: boolean } {
  let total = 0;
  let complete = true;
  for (const f of fields) {
    if (f.type === 'check') {
      if (v[f.id] === true) total += f.points;
    } else if (f.type === 'select') {
      const idx = v[f.id];
      if (typeof idx !== 'number' || !f.options[idx]) complete = false;
      else total += f.options[idx].points;
    }
  }
  return { total, complete };
}

function num(v: CalcValues, id: string): number | null {
  const x = v[id];
  return typeof x === 'number' && Number.isFinite(x) ? x : null;
}

function pointsCalc(
  fields: CalcField[],
  band: (score: number) => Omit<CalcResult, 'value'>,
): (v: CalcValues) => CalcResult | null {
  return (v) => {
    const { total, complete } = sumPoints(fields, v);
    if (!complete) return null;
    return { value: String(total), ...band(total) };
  };
}

const heartFields: CalcField[] = [
  {
    id: 'history',
    type: 'select',
    label: 'History',
    options: [
      { label: 'Slightly suspicious', points: 0 },
      { label: 'Moderately suspicious', points: 1 },
      { label: 'Highly suspicious', points: 2 },
    ],
  },
  {
    id: 'ecg',
    type: 'select',
    label: 'ECG',
    options: [
      { label: 'Normal', points: 0 },
      { label: 'Nonspecific repolarization (LBBB, LVH, paced, digoxin)', points: 1 },
      { label: 'Significant ST deviation', points: 2 },
    ],
  },
  {
    id: 'age',
    type: 'select',
    label: 'Age',
    options: [
      { label: '<45', points: 0 },
      { label: '45–64', points: 1 },
      { label: '≥65', points: 2 },
    ],
  },
  {
    id: 'risk',
    type: 'select',
    label: 'Risk factors',
    hint: 'HTN, hypercholesterolemia, DM, obesity (BMI >30), smoking, family history',
    options: [
      { label: 'None', points: 0 },
      { label: '1–2 risk factors', points: 1 },
      { label: '≥3, or known atherosclerotic disease', points: 2 },
    ],
  },
  {
    id: 'trop',
    type: 'select',
    label: 'Initial troponin',
    options: [
      { label: '≤ upper reference limit', points: 0 },
      { label: '1–3× upper limit', points: 1 },
      { label: '>3× upper limit', points: 2 },
    ],
  },
];

const chaFields: CalcField[] = [
  { id: 'chf', type: 'check', label: 'Heart failure or LV dysfunction', points: 1 },
  { id: 'htn', type: 'check', label: 'Hypertension', points: 1 },
  {
    id: 'age',
    type: 'select',
    label: 'Age',
    options: [
      { label: '<65', points: 0 },
      { label: '65–74', points: 1 },
      { label: '≥75', points: 2 },
    ],
  },
  { id: 'dm', type: 'check', label: 'Diabetes', points: 1 },
  { id: 'stroke', type: 'check', label: 'Prior stroke, TIA or thromboembolism', points: 2 },
  { id: 'vasc', type: 'check', label: 'Vascular disease (MI, PAD, aortic plaque)', points: 1 },
  { id: 'female', type: 'check', label: 'Female sex (VASc only)', points: 1 },
];

const addrsFields: CalcField[] = [
  {
    id: 'cond',
    type: 'check',
    label: 'High-risk condition',
    points: 1,
    hint: 'Marfan/connective tissue disease, family history, known aortic valve disease or thoracic aneurysm, recent aortic manipulation',
  },
  { id: 'pain', type: 'check', label: 'High-risk pain', points: 1, hint: 'Abrupt onset, severe, ripping or tearing' },
  {
    id: 'exam',
    type: 'check',
    label: 'High-risk exam',
    points: 1,
    hint: 'Pulse deficit, SBP difference, focal neuro deficit, new AR murmur, hypotension/shock',
  },
];

const wellsPeFields: CalcField[] = [
  { id: 'dvt', type: 'check', label: 'Clinical signs of DVT', points: 3 },
  { id: 'likely', type: 'check', label: 'PE is the most likely diagnosis', points: 3 },
  { id: 'hr', type: 'check', label: 'Heart rate >100', points: 1.5 },
  { id: 'immob', type: 'check', label: 'Immobilization ≥3 days or surgery in past 4 weeks', points: 1.5 },
  { id: 'prior', type: 'check', label: 'Previous DVT/PE', points: 1.5 },
  { id: 'hemo', type: 'check', label: 'Hemoptysis', points: 1 },
  { id: 'cancer', type: 'check', label: 'Cancer (treated within 6 months or palliative)', points: 1 },
];

const percFields: CalcField[] = [
  { id: 'age', type: 'check', label: 'Age ≥50', points: 1 },
  { id: 'hr', type: 'check', label: 'Heart rate ≥100', points: 1 },
  { id: 'sat', type: 'check', label: 'SpO₂ <95% on room air', points: 1 },
  { id: 'leg', type: 'check', label: 'Unilateral leg swelling', points: 1 },
  { id: 'hemo', type: 'check', label: 'Hemoptysis', points: 1 },
  { id: 'surg', type: 'check', label: 'Surgery or trauma requiring anesthesia within 4 weeks', points: 1 },
  { id: 'prior', type: 'check', label: 'Prior DVT/PE', points: 1 },
  { id: 'hormone', type: 'check', label: 'Estrogen use', points: 1 },
];

const curbFields: CalcField[] = [
  { id: 'c', type: 'check', label: 'Confusion (new)', points: 1 },
  { id: 'u', type: 'check', label: 'BUN >19 mg/dL (urea >7 mmol/L)', points: 1 },
  { id: 'r', type: 'check', label: 'Respiratory rate ≥30', points: 1 },
  { id: 'b', type: 'check', label: 'SBP <90 or DBP ≤60', points: 1 },
  { id: 'a', type: 'check', label: 'Age ≥65', points: 1 },
];

const wellsDvtFields: CalcField[] = [
  { id: 'cancer', type: 'check', label: 'Active cancer', points: 1 },
  { id: 'paralysis', type: 'check', label: 'Paralysis, paresis or recent leg cast', points: 1 },
  { id: 'bed', type: 'check', label: 'Bedridden ≥3 days or major surgery within 12 weeks', points: 1 },
  { id: 'tender', type: 'check', label: 'Tenderness along deep veins', points: 1 },
  { id: 'leg', type: 'check', label: 'Entire leg swollen', points: 1 },
  { id: 'calf', type: 'check', label: 'Calf swelling ≥3 cm vs. other side', points: 1 },
  { id: 'pitting', type: 'check', label: 'Pitting edema (symptomatic leg only)', points: 1 },
  { id: 'collat', type: 'check', label: 'Collateral superficial veins (non-varicose)', points: 1 },
  { id: 'prior', type: 'check', label: 'Previously documented DVT', points: 1 },
  { id: 'alt', type: 'check', label: 'Alternative diagnosis at least as likely', points: -2 },
];

const masccFields: CalcField[] = [
  {
    id: 'burden',
    type: 'select',
    label: 'Burden of illness',
    options: [
      { label: 'No or mild symptoms', points: 5 },
      { label: 'Moderate symptoms', points: 3 },
      { label: 'Severe symptoms or moribund', points: 0 },
    ],
  },
  { id: 'bp', type: 'check', label: 'No hypotension (SBP >90)', points: 5 },
  { id: 'copd', type: 'check', label: 'No COPD', points: 4 },
  { id: 'tumor', type: 'check', label: 'Solid tumor, or hematologic cancer without prior fungal infection', points: 4 },
  { id: 'dehyd', type: 'check', label: 'No dehydration needing IV fluids', points: 3 },
  { id: 'outpt', type: 'check', label: 'Outpatient at fever onset', points: 3 },
  { id: 'age', type: 'check', label: 'Age <60', points: 2 },
];

const gcsFields: CalcField[] = [
  {
    id: 'eye',
    type: 'select',
    label: 'Eye opening',
    options: [
      { label: 'Spontaneous (4)', points: 4 },
      { label: 'To voice (3)', points: 3 },
      { label: 'To pressure (2)', points: 2 },
      { label: 'None (1)', points: 1 },
    ],
  },
  {
    id: 'verbal',
    type: 'select',
    label: 'Verbal',
    options: [
      { label: 'Oriented (5)', points: 5 },
      { label: 'Confused (4)', points: 4 },
      { label: 'Words (3)', points: 3 },
      { label: 'Sounds (2)', points: 2 },
      { label: 'None (1)', points: 1 },
    ],
  },
  {
    id: 'motor',
    type: 'select',
    label: 'Motor',
    options: [
      { label: 'Obeys commands (6)', points: 6 },
      { label: 'Localizes (5)', points: 5 },
      { label: 'Normal flexion/withdraws (4)', points: 4 },
      { label: 'Abnormal flexion (3)', points: 3 },
      { label: 'Extension (2)', points: 2 },
      { label: 'None (1)', points: 1 },
    ],
  },
];

const csrsFields: CalcField[] = [
  { id: 'vv', type: 'check', label: 'Predisposition to vasovagal symptoms (warm crowded place, prolonged standing, fear/pain)', points: -1 },
  { id: 'heart', type: 'check', label: 'History of heart disease', points: 1 },
  { id: 'sbp', type: 'check', label: 'Any ED SBP <90 or >180', points: 2 },
  { id: 'trop', type: 'check', label: 'Troponin >99th percentile', points: 2 },
  { id: 'axis', type: 'check', label: 'Abnormal QRS axis (<−30° or >100°)', points: 1 },
  { id: 'qrs', type: 'check', label: 'QRS >130 ms', points: 1 },
  { id: 'qtc', type: 'check', label: 'QTc >480 ms', points: 2 },
  {
    id: 'dx',
    type: 'select',
    label: 'ED diagnosis',
    options: [
      { label: 'Neither vasovagal nor cardiac', points: 0 },
      { label: 'Vasovagal syncope', points: -2 },
      { label: 'Cardiac syncope', points: 2 },
    ],
  },
];

export const calculators: Calculator[] = [
  {
    id: 'heart',
    name: 'HEART Score',
    short: 'HEART',
    purpose: 'Risk of 6-week major adverse cardiac events in undifferentiated chest pain.',
    fields: heartFields,
    compute: pointsCalc(heartFields, (s) =>
      s <= 3
        ? { band: 'Low risk', tone: 'success', detail: 'MACE ~1–2%. With negative serial hs-troponin → discharge with follow-up.' }
        : s <= 6
          ? { band: 'Moderate risk', tone: 'warning', detail: 'MACE ~12–17%. Observe, serial troponin, further testing.' }
          : { band: 'High risk', tone: 'danger', detail: 'MACE ~50–65%. Early invasive strategy.' },
    ),
    source: 'Six et al., Neth Heart J 2008; Backus et al., Int J Cardiol 2013',
    caveat: 'Not for STEMI or obvious alternative diagnosis. Pair with an hs-troponin pathway.',
    conditions: ['acs'],
  },
  {
    id: 'cha2ds2',
    name: 'CHA₂DS₂-VASc / CHA₂DS₂-VA',
    short: 'CHA₂DS₂',
    purpose: 'Annual stroke risk in atrial fibrillation — decides anticoagulation.',
    fields: chaFields,
    compute: (v) => {
      const { total, complete } = sumPoints(chaFields, v);
      if (!complete) return null;
      const female = v.female === true;
      const va = total - (female ? 1 : 0);
      const tone: CalcResult['tone'] = va >= 2 ? 'danger' : va === 1 ? 'warning' : 'success';
      const band = va >= 2 ? 'Anticoagulate (DOAC)' : va === 1 ? 'Consider anticoagulation' : 'No anticoagulation for stroke prevention';
      return {
        value: `VASc ${total} · VA ${va}`,
        band,
        tone,
        detail:
          'ESC 2024 (CHA₂DS₂-VA): ≥2 recommended, 1 should be considered. ACC/AHA 2023 (VASc): ≥2 men/≥3 women recommended. Assess bleeding risk factors but do not withhold anticoagulation on a bleeding score alone.',
      };
    },
    source: 'Lip et al., Chest 2010; 2023 ACC/AHA/ACCP/HRS AF Guideline; 2024 ESC AF Guidelines',
    conditions: ['af-rvr'],
  },
  {
    id: 'addrs',
    name: 'Aortic Dissection Detection Risk Score',
    short: 'ADD-RS',
    purpose: 'Pretest probability of acute aortic syndrome; with D-dimer, rules out dissection.',
    fields: addrsFields,
    compute: pointsCalc(addrsFields, (s) =>
      s === 0
        ? { band: 'Low', tone: 'success', detail: 'D-dimer <500 ng/mL rules out (ADvISED). Positive → CTA.' }
        : s === 1
          ? { band: 'Intermediate', tone: 'warning', detail: 'D-dimer <500 ng/mL rules out (ADvISED, failure 0.3%). Positive → CTA.' }
          : { band: 'High', tone: 'danger', detail: 'Go straight to CTA (or TEE if unstable). Do not use D-dimer to rule out.' },
    ),
    source: 'Rogers et al., Circulation 2011; ADvISED, Circulation 2018',
    conditions: ['aortic-dissection'],
  },
  {
    id: 'wells-pe',
    name: 'Wells Score for PE',
    short: 'Wells PE',
    purpose: 'Pretest probability of pulmonary embolism.',
    fields: wellsPeFields,
    compute: pointsCalc(wellsPeFields, (s) =>
      s > 4
        ? { band: 'PE likely', tone: 'danger', detail: 'CT pulmonary angiography (V/Q if CTPA contraindicated).' }
        : { band: 'PE unlikely', tone: 'success', detail: 'Age-adjusted D-dimer; negative excludes PE. If gestalt <15%, apply PERC first.' },
    ),
    source: 'Wells et al., Thromb Haemost 2000; 2026 AHA/ACC PE Guideline',
    caveat: 'Three-tier version: <2 low, 2–6 moderate, >6 high.',
    conditions: ['pulmonary-embolism'],
  },
  {
    id: 'perc',
    name: 'PERC Rule',
    short: 'PERC',
    purpose: 'Rules out PE without testing when clinical gestalt is already low (<15%).',
    fields: percFields,
    compute: (v) => {
      const { total } = sumPoints(percFields, v);
      return total === 0
        ? { value: 'PERC negative', band: 'No further testing', tone: 'success', detail: 'Only valid if pretest probability is low (<15%). Missed PE risk <2%.' }
        : { value: `${total} criteri${total === 1 ? 'on' : 'a'} positive`, band: 'Cannot rule out', tone: 'warning', detail: 'Proceed to D-dimer (age-adjusted).' };
    },
    source: 'Kline et al., J Thromb Haemost 2004; PROPER trial, JAMA 2018',
    caveat: 'Do not apply in moderate/high pretest probability.',
    conditions: ['pulmonary-embolism'],
  },
  {
    id: 'ddimer-age',
    name: 'Age-Adjusted D-dimer',
    short: 'D-dimer',
    purpose: 'Raises the D-dimer cutoff after age 50 (age × 10 µg/L FEU) to rule out VTE in more older patients.',
    fields: [
      { id: 'age', type: 'number', label: 'Age', unit: 'years', min: 18, max: 120, placeholder: '67' },
      { id: 'dd', type: 'number', label: 'D-dimer', unit: 'ng/mL FEU (= µg/L)', min: 0, max: 100000, placeholder: '590' },
    ],
    compute: (v) => {
      const age = num(v, 'age');
      const dd = num(v, 'dd');
      if (age === null || dd === null) return null;
      const cutoff = age > 50 ? age * 10 : 500;
      const negative = dd < cutoff;
      return {
        value: `Cutoff ${cutoff} ng/mL`,
        band: negative ? 'Below cutoff — VTE excluded if probability not high' : 'Above cutoff — image',
        tone: negative ? 'success' : 'warning',
        detail: 'Only for non-high pretest probability. Check whether your lab reports FEU or DDU (DDU cutoff ≈ half).',
      };
    },
    source: 'ADJUST-PE, JAMA 2014',
    conditions: ['pulmonary-embolism', 'dvt'],
  },
  {
    id: 'curb65',
    name: 'CURB-65',
    short: 'CURB-65',
    purpose: '30-day mortality in community-acquired pneumonia.',
    fields: curbFields,
    compute: pointsCalc(curbFields, (s) =>
      s <= 1
        ? { band: 'Low (mortality <3%)', tone: 'success', detail: 'Outpatient if SpO₂ >92% and able to take oral therapy.' }
        : s === 2
          ? { band: 'Moderate (~9%)', tone: 'warning', detail: 'Admit or short observation.' }
          : { band: 'High (15–40%)', tone: 'danger', detail: 'Admit; assess severe-CAP criteria for ICU.' },
    ),
    source: 'Lim et al., Thorax 2003; ATS/IDSA 2019 CAP Guideline',
    caveat: 'ATS/IDSA prefer PSI plus clinical judgment for site-of-care decisions.',
    conditions: ['pneumonia'],
  },
  {
    id: 'gbs',
    name: 'Glasgow-Blatchford Score',
    short: 'GBS',
    purpose: 'Need for intervention in upper GI bleeding; 0–1 identifies outpatients.',
    fields: [
      { id: 'bun', type: 'number', label: 'BUN', unit: 'mg/dL', min: 0, max: 300, placeholder: '25' },
      { id: 'hb', type: 'number', label: 'Hemoglobin', unit: 'g/dL', min: 2, max: 25, step: 0.1, placeholder: '11.5' },
      {
        id: 'sex',
        type: 'select',
        label: 'Sex',
        options: [
          { label: 'Male', points: 0 },
          { label: 'Female', points: 0 },
        ],
      },
      { id: 'sbp', type: 'number', label: 'Systolic BP', unit: 'mmHg', min: 30, max: 260, placeholder: '118' },
      { id: 'hr', type: 'check', label: 'Pulse ≥100', points: 1 },
      { id: 'melena', type: 'check', label: 'Melena', points: 1 },
      { id: 'syncope', type: 'check', label: 'Syncope', points: 2 },
      { id: 'liver', type: 'check', label: 'Hepatic disease', points: 2 },
      { id: 'hf', type: 'check', label: 'Cardiac failure', points: 2 },
    ],
    compute: (v) => {
      const bun = num(v, 'bun');
      const hb = num(v, 'hb');
      const sbp = num(v, 'sbp');
      const sex = v.sex;
      if (bun === null || hb === null || sbp === null || typeof sex !== 'number') return null;
      let s = 0;
      s += bun < 18.2 ? 0 : bun < 22.4 ? 2 : bun < 28 ? 3 : bun <= 70 ? 4 : 6;
      if (sex === 0) s += hb >= 13 ? 0 : hb >= 12 ? 1 : hb >= 10 ? 3 : 6;
      else s += hb >= 12 ? 0 : hb >= 10 ? 1 : 6;
      s += sbp >= 110 ? 0 : sbp >= 100 ? 1 : sbp >= 90 ? 2 : 3;
      for (const k of ['hr', 'melena']) if (v[k] === true) s += 1;
      for (const k of ['syncope', 'liver', 'hf']) if (v[k] === true) s += 2;
      return s <= 1
        ? { value: String(s), band: 'Very low risk', tone: 'success', detail: 'Outpatient management with early endoscopy (ACG 2021, ESGE 2021).' }
        : s <= 6
          ? { value: String(s), band: 'Needs admission', tone: 'warning', detail: 'Endoscopy within 24 h after resuscitation.' }
          : { value: String(s), band: 'High risk', tone: 'danger', detail: 'Likely to need transfusion or intervention. Resuscitate; endoscopy within 24 h.' };
    },
    source: 'Blatchford et al., Lancet 2000; Stanley et al., BMJ 2017',
    conditions: ['upper-gi-bleed'],
  },
  {
    id: 'shock-index',
    name: 'Shock Index',
    short: 'SI',
    purpose: 'Heart rate ÷ systolic BP — detects occult shock before hypotension.',
    fields: [
      { id: 'hr', type: 'number', label: 'Heart rate', unit: '/min', min: 20, max: 250, placeholder: '118' },
      { id: 'sbp', type: 'number', label: 'Systolic BP', unit: 'mmHg', min: 30, max: 260, placeholder: '104' },
    ],
    compute: (v) => {
      const hr = num(v, 'hr');
      const sbp = num(v, 'sbp');
      if (hr === null || sbp === null || sbp <= 0) return null;
      const si = hr / sbp;
      const value = si.toFixed(2);
      if (si >= 1) return { value, band: 'Shock likely', tone: 'danger', detail: 'Predicts massive transfusion and mortality in trauma, GI bleeding and PPH.' };
      if (si >= 0.9) return { value, band: 'Concerning', tone: 'warning', detail: 'Obstetric threshold for escalation; occult hypoperfusion possible.' };
      return { value, band: 'Normal range (0.5–0.8)', tone: 'success', detail: 'Does not exclude shock in β-blocked or elderly patients.' };
    },
    source: 'Allgöwer & Burri 1967; Mutschler et al., Crit Care 2013',
    conditions: ['major-trauma', 'upper-gi-bleed', 'lower-gi-bleed', 'postpartum-hemorrhage'],
  },
  {
    id: 'anion-gap',
    name: 'Anion Gap + Delta Ratio',
    short: 'Anion gap',
    purpose: 'Classifies metabolic acidosis and finds a hidden second disorder.',
    fields: [
      { id: 'na', type: 'number', label: 'Na⁺', unit: 'mEq/L', min: 90, max: 200, placeholder: '134' },
      { id: 'cl', type: 'number', label: 'Cl⁻', unit: 'mEq/L', min: 50, max: 150, placeholder: '98' },
      { id: 'hco3', type: 'number', label: 'HCO₃⁻', unit: 'mEq/L', min: 1, max: 60, placeholder: '10' },
      { id: 'alb', type: 'number', label: 'Albumin (optional)', unit: 'g/dL', min: 0.5, max: 6, step: 0.1, placeholder: '4.0' },
    ],
    compute: (v) => {
      const na = num(v, 'na');
      const cl = num(v, 'cl');
      const hco3 = num(v, 'hco3');
      if (na === null || cl === null || hco3 === null) return null;
      const alb = num(v, 'alb');
      const ag = na - (cl + hco3);
      const corr = alb === null ? ag : ag + 2.5 * (4 - alb);
      const high = corr > 12;
      let detail = alb === null ? 'Add albumin to correct (each 1 g/dL drop hides ~2.5 mEq/L).' : `Albumin-corrected gap ${corr.toFixed(1)}.`;
      if (high && hco3 < 24) {
        const ratio = (corr - 12) / (24 - hco3);
        detail += ` Delta ratio ${ratio.toFixed(2)}: ${
          ratio < 1 ? 'concurrent non-gap acidosis' : ratio <= 2 ? 'pure anion-gap acidosis' : 'concurrent metabolic alkalosis'
        }.`;
      }
      return {
        value: `${ag.toFixed(0)}${alb === null ? '' : ` (corr ${corr.toFixed(0)})`}`,
        band: high ? 'High anion gap' : 'Normal anion gap (~4–12)',
        tone: high ? 'danger' : 'success',
        detail: `${detail} ${high ? 'Think: ketoacidosis, lactate, renal failure, toxic alcohols, salicylates.' : 'If acidotic: GI bicarbonate loss, renal tubular acidosis, saline.'}`,
      };
    },
    source: 'Kraut & Madias, NEJM 2014 (lab-specific normal range)',
    conditions: ['dka'],
  },
  {
    id: 'corrected-na',
    name: 'Corrected Sodium + Effective Osmolality',
    short: 'Corrected Na⁺',
    purpose: 'Unmasks true sodium in hyperglycemia and quantifies hyperosmolality.',
    fields: [
      { id: 'na', type: 'number', label: 'Measured Na⁺', unit: 'mEq/L', min: 90, max: 200, placeholder: '131' },
      { id: 'glu', type: 'number', label: 'Glucose', unit: 'mg/dL', min: 10, max: 3000, placeholder: '900' },
    ],
    compute: (v) => {
      const na = num(v, 'na');
      const glu = num(v, 'glu');
      if (na === null || glu === null) return null;
      const excess = Math.max(0, glu - 100) / 100;
      const katz = na + 1.6 * excess;
      const hillier = na + 2.4 * excess;
      const eosm = 2 * na + glu / 18;
      const hyperosm = eosm > 300;
      return {
        value: `${katz.toFixed(0)}–${hillier.toFixed(0)} mEq/L`,
        band: `Effective osmolality ${eosm.toFixed(0)} mOsm/kg`,
        tone: hyperosm ? 'danger' : 'info',
        detail: `Katz (1.6) ${katz.toFixed(1)}, Hillier (2.4) ${hillier.toFixed(1)}. ${
          hyperosm ? 'Effective osmolality >300 meets the HHS threshold (with glucose ≥600).' : 'Not hyperosmolar.'
        } A rising corrected Na⁺ during treatment signals free-water deficit.`,
      };
    },
    source: 'Katz, NEJM 1973; Hillier et al., Am J Med 1999; ADA 2024 Hyperglycemic Crises Consensus',
    conditions: ['dka', 'hhs', 'hyponatremia'],
  },
  {
    id: 'csrs',
    name: 'Canadian Syncope Risk Score',
    short: 'CSRS',
    purpose: '30-day serious outcomes after ED syncope.',
    fields: csrsFields,
    compute: pointsCalc(csrsFields, (s) =>
      s <= -2
        ? { band: 'Very low risk (<1%)', tone: 'success', detail: 'Discharge.' }
        : s <= 0
          ? { band: 'Low risk (~1–2%)', tone: 'success', detail: 'Discharge with follow-up.' }
          : s <= 3
            ? { band: 'Medium risk (~3–8%)', tone: 'warning', detail: 'Consider short monitoring; arrhythmia risk is mostly in the first 2–6 h.' }
            : s <= 5
              ? { band: 'High risk (~13–20%)', tone: 'danger', detail: 'Admit with telemetry.' }
              : { band: 'Very high risk (>28%)', tone: 'danger', detail: 'Admit with telemetry.' },
    ),
    source: 'Thiruganasambandamoorthy et al., CMAJ 2016; validation JAMA Intern Med 2020',
    conditions: ['syncope'],
  },
  {
    id: 'wells-dvt',
    name: 'Wells Score for DVT',
    short: 'Wells DVT',
    purpose: 'Pretest probability of deep vein thrombosis.',
    fields: wellsDvtFields,
    compute: pointsCalc(wellsDvtFields, (s) =>
      s >= 2
        ? { band: 'DVT likely', tone: 'danger', detail: 'Compression ultrasound (± D-dimer if negative ultrasound).' }
        : { band: 'DVT unlikely', tone: 'success', detail: 'D-dimer (age-adjusted); negative excludes DVT.' },
    ),
    source: 'Wells et al., NEJM 2003',
    conditions: ['dvt'],
  },
  {
    id: 'mascc',
    name: 'MASCC Risk Index',
    short: 'MASCC',
    purpose: 'Identifies low-risk febrile neutropenia suitable for outpatient care.',
    fields: masccFields,
    compute: pointsCalc(masccFields, (s) =>
      s >= 21
        ? { band: 'Low risk', tone: 'success', detail: 'Consider oral outpatient therapy if reliable follow-up (serious complications ~5%).' }
        : { band: 'High risk', tone: 'danger', detail: 'Admit for IV antipseudomonal β-lactam.' },
    ),
    source: 'Klastersky et al., J Clin Oncol 2000; ASCO/IDSA 2018',
    caveat: 'Burden of illness is a clinical judgment; max score 26.',
    conditions: ['febrile-neutropenia'],
  },
  {
    id: 'gcs',
    name: 'Glasgow Coma Scale',
    short: 'GCS',
    purpose: 'Level of consciousness after injury or illness.',
    fields: gcsFields,
    compute: pointsCalc(gcsFields, (s) =>
      s <= 8
        ? { band: 'Severe (≤8)', tone: 'danger', detail: 'Airway protection likely needed; neurosurgical evaluation in TBI.' }
        : s <= 12
          ? { band: 'Moderate (9–12)', tone: 'warning', detail: 'CT head; close neuro checks.' }
          : { band: 'Mild (13–15)', tone: 'success', detail: 'Apply a CT decision rule (Canadian CT Head) in head injury.' },
    ),
    source: 'Teasdale & Jennett, Lancet 1974; Teasdale et al., Lancet Neurol 2014',
    caveat: 'Report components (e.g., E3V4M6) — the motor score carries most prognostic weight.',
    conditions: ['major-trauma'],
  },
];

export const calculatorById: Record<string, Calculator> = Object.fromEntries(calculators.map((c) => [c.id, c]));
