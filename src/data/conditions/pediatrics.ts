import type { Condition } from '@/types';

export const pediatrics: Condition[] = [
  {
    id: 'bronchiolitis',
    name: 'Bronchiolitis',
    specialty: 'pediatrics',
    complaints: ['dyspnea', 'fever'],
    acuity: 'urgent',
    bottomLine:
      'A clinical diagnosis in children <2 years. Care is supportive: suction, hydration, oxygen if SpO₂ <90%, high-flow for escalating work of breathing. No routine albuterol, epinephrine, steroids, antibiotics, chest X-ray or viral testing.',
    recognize: [
      'Rhinorrhea and cough → tachypnea, retractions, crackles/wheeze (days 3–5 peak)',
      'Usually RSV; peaks in winter',
      'High risk: <12 weeks, prematurity, congenital heart disease, chronic lung disease, immunodeficiency',
      'Apnea can be the first sign in young infants',
    ],
    stabilize: [
      { action: 'Nasal suction (before feeds and assessment)' },
      { action: 'Oxygen if SpO₂ persistently <90%' },
      { action: 'Hydration: NG or IV isotonic fluids if unable to feed' },
      { action: 'High-flow nasal cannula for hypoxemia/work of breathing not responding to standard O₂' },
      { action: 'CPAP or intubation for apnea or respiratory failure' },
    ],
    firstTest: {
      name: 'Clinical assessment (no routine testing)',
      why: 'AAP: history and exam make the diagnosis; tests add cost and lead to unnecessary antibiotics.',
    },
    alsoOrder: ['Pulse oximetry (intermittent, not continuous, in stable patients)', 'Blood gas if severe distress', 'Urine testing in febrile infants <60 days per febrile-infant pathway'],
    mostAccurate: {
      name: 'Viral PCR (when it changes management)',
      why: 'Confirms the pathogen for cohorting; does not change treatment.',
    },
    traps: [
      { name: 'Chest X-ray', why: 'Atelectasis is common and leads to unnecessary antibiotics.' },
      { name: 'Albuterol or corticosteroids', why: 'No benefit on admission rates or length of stay.' },
    ],
    numbers: [
      { label: 'Age', value: '<2 years' },
      { label: 'O₂ threshold', value: 'SpO₂ <90%' },
      { label: 'Peak illness', value: 'Days 3–5' },
      { label: 'Nirsevimab', value: '1 dose before/during first RSV season' },
    ],
    redFlags: ['Apnea', 'Age <12 weeks or prematurity', 'Severe retractions, grunting', 'Poor feeding/dehydration', 'Lethargy', 'SpO₂ <90% despite O₂'],
    pitfalls: [
      { dont: 'Treat a pulse-ox number in a comfortable child', do: 'Accept SpO₂ ≥90%; avoid continuous oximetry in stable infants.' },
      { dont: 'Give antibiotics for fever', do: 'Bacterial co-infection is rare except for UTI in young febrile infants.' },
    ],
    pearls: [
      'Nirsevimab (MELODY, HARMONIE) reduced RSV hospitalization by ~80%; maternal RSV vaccine at 32–36 weeks is an alternative. Clesrovimab was FDA-approved in 2025.',
      'PARIS (NEJM 2018): early high-flow reduced escalation of care, but ICU admission was similar to standard O₂ with high-flow as rescue.',
      'Hypertonic saline has inconsistent benefit — not routine in the ED.',
    ],
    disposition: 'Admit if hypoxemic, poor feeding, apnea, or high-risk; otherwise home with return precautions.',
    sources: ['AAP 2014 Bronchiolitis Guideline (reaffirmed)', 'CDC/ACIP 2024–2025 RSV Immunization', 'NICE NG9 (2021 update)'],
    keywords: ['bronchiolitis', 'RSV', 'wheezing infant', 'high flow', 'nirsevimab'],
  },
  {
    id: 'croup',
    name: 'Croup',
    specialty: 'pediatrics',
    complaints: ['dyspnea', 'fever'],
    acuity: 'urgent',
    bottomLine:
      'Barking cough and inspiratory stridor in a child 6 months–3 years. Single-dose oral dexamethasone for everyone; nebulized epinephrine for stridor at rest; observe 2–4 hours after epinephrine.',
    recognize: [
      'Barky cough, hoarseness, inspiratory stridor, worse at night',
      'Viral prodrome (parainfluenza)',
      'Severity by Westley score: stridor at rest, retractions, agitation, cyanosis',
      'Drooling, toxic appearance or no cough → think epiglottitis, bacterial tracheitis, foreign body',
    ],
    stabilize: [
      { action: 'Keep the child calm on the caregiver’s lap' },
      { action: 'Dexamethasone 0.15–0.6 mg/kg PO once (max 16 mg)', detail: 'Oral = IM; nebulized budesonide if vomiting' },
      { action: 'Stridor at rest → nebulized epinephrine', detail: 'Racemic 2.25% 0.5 mL or L-epinephrine 1:1,000 0.5 mL/kg (max 5 mL)' },
      { action: 'Observe 2–4 h after epinephrine', detail: 'Effect wears off in ~2 h' },
      { action: 'Oxygen if hypoxic; heliox for severe' },
    ],
    firstTest: { name: 'Clinical diagnosis', why: 'Typical history and exam suffice; imaging is unnecessary in typical croup.' },
    alsoOrder: ['Neck X-ray only if atypical (steeple sign; excludes foreign body/retropharyngeal abscess)', 'Pulse oximetry'],
    mostAccurate: {
      name: 'Clinical assessment (Westley score)',
      why: 'Grades severity and guides treatment; laryngoscopy only for atypical or recurrent croup.',
    },
    traps: [
      { name: 'Neck X-ray for typical croup', why: 'Adds radiation without changing treatment.' },
      { name: 'Mist or humidified air', why: 'No benefit in trials.' },
    ],
    numbers: [
      { label: 'Age', value: '6 months–3 years' },
      { label: 'Dexamethasone', value: '0.15–0.6 mg/kg PO once' },
      { label: 'Racemic epinephrine', value: '0.5 mL of 2.25%' },
      { label: 'Observation', value: '2–4 h after epinephrine' },
    ],
    redFlags: ['Stridor at rest after treatment', 'Hypoxia, cyanosis', 'Lethargy/agitation', 'Drooling or tripod position', 'Repeated epinephrine needed'],
    pitfalls: [
      { dont: 'Examine the throat aggressively in a drooling child', do: 'Keep calm and get airway experts if epiglottitis is possible.' },
      { dont: 'Discharge right after epinephrine', do: 'Observe 2–4 h for rebound.' },
      { dont: 'Withhold steroids in mild croup', do: 'Even mild croup benefits (fewer return visits).' },
    ],
    pearls: [
      'Dexamethasone 0.15 mg/kg and prednisolone 1 mg/kg performed similarly to dexamethasone 0.6 mg/kg (Parker & Cooper, Pediatrics 2019).',
      'Steroids reduce return visits and admissions even in mild croup (Bjornson, NEJM 2004).',
    ],
    disposition: 'Home if no stridor at rest after observation. Admit if repeat epinephrine needed, hypoxia or poor intake.',
    sources: ['Cochrane Review: Glucocorticoids for Croup (2023)', 'Canadian Paediatric Society Croup Statement', 'Parker & Cooper, Pediatrics 2019'],
    keywords: ['croup', 'barking cough', 'stridor', 'laryngotracheobronchitis', 'dexamethasone', 'racemic epinephrine'],
  },
  {
    id: 'febrile-infant',
    name: 'Febrile Infant (8–60 days)',
    specialty: 'pediatrics',
    complaints: ['fever'],
    acuity: 'emergent',
    bottomLine:
      'Temperature ≥38.0 °C in a well-appearing infant 8–60 days: urinalysis + blood culture + inflammatory markers (procalcitonin, ANC, CRP). Age 8–21 days → full workup with LP, antibiotics and admission. Ill-appearing → full sepsis workup at any age.',
    recognize: [
      'Fever may be the only sign of bacteremia, meningitis or UTI (UTI is most common)',
      'Ill appearance: lethargy, poor perfusion, respiratory distress → sepsis workup regardless of age',
      'HSV risk: maternal lesions, vesicles, seizures, hypothermia, high ALT, CSF pleocytosis',
    ],
    stabilize: [
      { action: 'Ill-appearing → blood, urine, CSF cultures and antibiotics without delay', detail: 'Ampicillin + ceftazidime/cefepime (<28 d) or ceftriaxone (≥28 d); add acyclovir for HSV risk' },
      { action: '8–21 days: UA, blood culture, LP, empirical antibiotics, admit' },
      { action: '22–28 days: LP if any inflammatory marker is abnormal; admit if abnormal' },
      { action: '29–60 days: LP not required if markers are normal; UTI → oral antibiotics possible' },
    ],
    firstTest: {
      name: 'Urinalysis (catheter) + blood culture + procalcitonin/ANC/CRP',
      why: 'Normal inflammatory markers identify infants at very low risk of invasive bacterial infection (AAP 2021).',
    },
    alsoOrder: ['Urine culture (catheter or suprapubic)', 'CSF studies when indicated by age/markers', 'Respiratory viral testing (does not exclude UTI)', 'HSV PCR (blood, CSF, surface swabs) if risk factors'],
    mostAccurate: {
      name: 'Cultures (blood, urine, CSF)',
      why: 'Confirm bacteremia, UTI and meningitis; markers only stratify risk.',
    },
    traps: [
      { name: 'Bag urine specimen for culture', why: 'High contamination rate — use catheterization.' },
      { name: 'Positive viral test = no bacterial workup', why: 'UTI still occurs in RSV-positive febrile infants.' },
    ],
    numbers: [
      { label: 'Fever', value: '≥38.0 °C (rectal)' },
      { label: 'Procalcitonin', value: '>0.5 ng/mL abnormal' },
      { label: 'ANC', value: '>4,000/µL abnormal' },
      { label: 'CRP', value: '>2.0 mg/dL abnormal' },
      { label: 'Temperature', value: '>38.5 °C raises risk' },
    ],
    redFlags: ['Ill appearance', 'Age ≤21 days', 'Hypothermia', 'Seizure or vesicles (HSV)', 'Abnormal inflammatory markers'],
    pitfalls: [
      { dont: 'Rely on appearance alone in young infants', do: 'Well-appearing infants can still have bacteremia or meningitis.' },
      { dont: 'Give antibiotics before an indicated LP in a stable infant', do: 'Obtain CSF first when feasible.' },
      { dont: 'Forget HSV', do: 'Acyclovir when risk factors are present.' },
    ],
    pearls: [
      'AAP 2021 clinical practice guideline covers well-appearing term infants 8–60 days.',
      'PECARN rule (2019): negative UA, ANC ≤4,090 and procalcitonin ≤1.71 ng/mL identified very-low-risk infants ≤60 days.',
    ],
    disposition: '8–21 days → admit. 22–60 days with normal markers and reliable follow-up → may observe at home with recheck in 24 h.',
    sources: ['AAP 2021 Clinical Practice Guideline: Well-Appearing Febrile Infants 8–60 Days', 'PECARN Febrile Infant Rule (JAMA Pediatr 2019)'],
    algorithm: 'febrile-infant',
    keywords: ['febrile infant', 'neonatal fever', 'serious bacterial infection', 'procalcitonin', 'lumbar puncture', 'PECARN'],
  },
];
