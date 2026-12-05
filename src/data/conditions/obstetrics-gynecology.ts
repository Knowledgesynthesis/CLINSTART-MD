import type { Condition } from '@/types';

export const obstetricsGynecology: Condition[] = [
  {
    id: 'ectopic-pregnancy',
    name: 'Ectopic Pregnancy',
    specialty: 'obstetrics-gynecology',
    complaints: ['abdominal-pain', 'bleeding', 'syncope', 'hypotension'],
    acuity: 'critical',
    bottomLine:
      'Any person of reproductive age with abdominal pain, bleeding or syncope gets a pregnancy test. Positive hCG + no intrauterine pregnancy on ultrasound = ectopic until proven otherwise. Unstable with free fluid → OR.',
    recognize: [
      'Classic triad (amenorrhea, pain, bleeding) is present in a minority',
      'Shoulder-tip pain, syncope or shock suggest rupture',
      'Risks: prior ectopic, tubal surgery, PID, IVF, IUD in place, smoking',
      'Heterotopic pregnancy is more likely after IVF',
    ],
    stabilize: [
      { action: 'Two large-bore IVs; type and crossmatch' },
      { action: 'Unstable + free fluid on FAST → emergency gynecology/OR', detail: 'Do not wait for hCG quantitation or formal ultrasound' },
      { action: 'Transfuse; activate massive transfusion if needed' },
      { action: 'Rh(D)-negative → anti-D immune globulin per protocol' },
      { action: 'Stable → methotrexate or surgery by criteria' },
    ],
    firstTest: {
      name: 'Urine or serum β-hCG',
      why: 'A negative highly sensitive test essentially excludes ectopic pregnancy; positive → ultrasound.',
    },
    alsoOrder: ['Transvaginal ultrasound', 'Quantitative serum β-hCG', 'CBC, type and screen, creatinine/LFTs (methotrexate eligibility)', 'Bedside FAST (Morison pouch)'],
    mostAccurate: {
      name: 'Transvaginal ultrasound',
      why: 'An adnexal mass with yolk sac/embryo confirms; an intrauterine pregnancy makes ectopic unlikely (except after IVF).',
    },
    traps: [
      { name: 'Relying on a single hCG value or the discriminatory zone', why: 'Ectopics occur at any hCG level — ultrasound regardless of hCG.' },
      { name: 'CT abdomen/pelvis first', why: 'Delays diagnosis and irradiates a possible pregnancy; ultrasound first.' },
    ],
    numbers: [
      { label: 'hCG discriminatory zone', value: '~3,500 mIU/mL (TVUS, conservative)' },
      { label: 'Normal hCG rise', value: '≥35–50% in 48 h (early pregnancy)' },
      { label: 'Methotrexate best if', value: 'hCG <5,000, no cardiac activity' },
      { label: 'Methotrexate dose', value: '50 mg/m² IM' },
    ],
    redFlags: ['Hypotension or syncope', 'Free fluid in Morison pouch', 'Peritonism', 'hCG plateau or slow rise', 'Pain after IVF'],
    pitfalls: [
      { dont: 'Skip a pregnancy test because "she is not sexually active"', do: 'Test every person of reproductive age with pain or bleeding.' },
      { dont: 'Discharge a pregnancy of unknown location without follow-up', do: 'Repeat hCG in 48 h with strict return precautions.' },
      { dont: 'Give methotrexate to an unstable or nonadherent patient', do: 'Surgery.' },
    ],
    pearls: [
      'ACOG 2018: methotrexate eligibility — hemodynamically stable, unruptured, reliable follow-up, no contraindications (breastfeeding, liver/renal disease, immunodeficiency).',
      'Bedside ultrasound showing free fluid in Morison pouch predicts the need for operative intervention.',
    ],
    disposition: 'Unstable → OR. Stable ectopic → gynecology for methotrexate or laparoscopy. Pregnancy of unknown location → 48-h hCG.',
    sources: ['ACOG Practice Bulletin 193 (2018) Tubal Ectopic Pregnancy', 'NICE NG126 (2023 update) Ectopic Pregnancy and Miscarriage'],
    keywords: ['ectopic', 'tubal pregnancy', 'hCG', 'ruptured ectopic', 'methotrexate', 'pelvic pain'],
  },
  {
    id: 'preeclampsia',
    name: 'Preeclampsia with Severe Features / Eclampsia',
    specialty: 'obstetrics-gynecology',
    complaints: ['headache', 'seizure', 'altered-mental-status'],
    acuity: 'critical',
    bottomLine:
      'BP ≥160/110 in pregnancy or up to 6 weeks postpartum → treat within 30–60 minutes (IV labetalol, IV hydralazine or oral immediate-release nifedipine). Magnesium sulfate for severe features or seizure. Delivery is definitive.',
    recognize: [
      'BP ≥140/90 after 20 weeks + proteinuria or end-organ dysfunction',
      'Severe features: BP ≥160/110, platelets <100k, AST/ALT ≥2× ULN, creatinine >1.1, pulmonary edema, headache, visual symptoms, RUQ pain',
      'HELLP: hemolysis, elevated liver enzymes, low platelets',
      'Eclampsia: new seizure; can occur without hypertension and up to 6 weeks postpartum',
    ],
    stabilize: [
      { action: 'Severe-range BP → antihypertensive within 30–60 min', detail: 'Labetalol 20 mg IV → 40 → 80 q10 min; hydralazine 5–10 mg IV q20 min; or nifedipine IR 10–20 mg PO' },
      { action: 'Magnesium sulfate 4–6 g IV over 15–20 min, then 1–2 g/h', detail: 'Seizure prophylaxis and treatment of eclampsia' },
      { action: 'Monitor reflexes, RR, urine output', detail: 'Toxicity → stop infusion, calcium gluconate 1 g IV' },
      { action: 'Eclamptic seizure: left lateral position, airway, magnesium', detail: 'Benzodiazepines only if magnesium unavailable or seizure refractory' },
      { action: 'Obstetric team: delivery planning', detail: '≥34 weeks with severe features → deliver after stabilization' },
    ],
    firstTest: {
      name: 'Repeat BP + CBC, creatinine, LFTs, urine protein-to-creatinine ratio',
      why: 'Confirms severe-range hypertension and screens for HELLP and organ dysfunction.',
    },
    alsoOrder: ['LDH, peripheral smear (hemolysis)', 'Fetal monitoring', 'Magnesium levels if renal impairment', 'Neuroimaging if focal deficits or atypical seizure', 'sFlt-1/PlGF ratio where available'],
    mostAccurate: {
      name: 'ACOG diagnostic criteria (BP + proteinuria or severe features)',
      why: 'Preeclampsia is a clinical-laboratory diagnosis; no single confirmatory test.',
    },
    traps: [
      { name: 'Waiting for proteinuria to diagnose preeclampsia', why: 'Severe features alone are sufficient.' },
      { name: 'Phenytoin or levetiracetam for eclamptic seizures', why: 'Magnesium is superior (Collaborative Eclampsia Trial).' },
    ],
    numbers: [
      { label: 'Severe range', value: '≥160 systolic or ≥110 diastolic' },
      { label: 'Treat within', value: '30–60 min' },
      { label: 'Mg²⁺ load', value: '4–6 g IV, then 1–2 g/h' },
      { label: 'Mg²⁺ therapeutic', value: '4.8–8.4 mg/dL' },
      { label: 'Platelets (HELLP)', value: '<100,000' },
    ],
    redFlags: ['Seizure', 'Headache or visual change', 'Pulmonary edema', 'Platelets <100k', 'Placental abruption', 'Postpartum presentation (up to 6 weeks)'],
    pitfalls: [
      { dont: 'Dismiss postpartum headache with high BP', do: 'Postpartum preeclampsia/eclampsia → treat as severe.' },
      { dont: 'Aim for normal BP', do: 'Target ~140–150/90–100 to preserve placental perfusion.' },
      { dont: 'Overlook magnesium toxicity', do: 'Loss of patellar reflex precedes respiratory depression.' },
    ],
    pearls: [
      'Magpie trial: magnesium halved the risk of eclampsia.',
      'CHAP trial (2022): treating mild chronic hypertension in pregnancy (<140/90 target) reduced adverse outcomes.',
      'Low-dose aspirin (81 mg from 12–28 weeks) is recommended for high-risk women (USPSTF 2021).',
    ],
    disposition: 'Labor and delivery or obstetric ICU.',
    sources: ['ACOG Practice Bulletin 222 (2020) Gestational Hypertension and Preeclampsia', 'ACOG Committee Opinion 767 (Acute-Onset Severe Hypertension)', 'Magpie Trial (Lancet 2002)'],
    keywords: ['preeclampsia', 'eclampsia', 'HELLP', 'magnesium', 'pregnancy hypertension', 'labetalol'],
  },
  {
    id: 'postpartum-hemorrhage',
    name: 'Postpartum Hemorrhage',
    specialty: 'obstetrics-gynecology',
    complaints: ['bleeding', 'hypotension'],
    acuity: 'critical',
    bottomLine:
      'Measure blood loss objectively. WHO 2025: PPH = ≥300 mL with abnormal vital signs, or ≥500 mL. Act immediately with the E-MOTIVE bundle: uterine massage, oxytocin, tranexamic acid 1 g IV, IV fluids, examination and escalation.',
    recognize: [
      'The 4 Ts: Tone (~70%, atony), Trauma (lacerations, rupture, inversion), Tissue (retained placenta), Thrombin (coagulopathy)',
      'Young healthy patients compensate — hypotension is a late sign',
      'Shock index (HR/SBP) ≥0.9–1.0 signals significant loss',
    ],
    stabilize: [
      { action: 'Call for help; two large-bore IVs; crossmatch; activate massive transfusion if needed' },
      { action: 'Uterine massage + empty the bladder' },
      { action: 'Oxytocin 10 IU IM/IV (or infusion)' },
      { action: 'Tranexamic acid 1 g IV over 10 min within 3 h of birth', detail: 'Repeat 1 g if bleeding continues after 30 min or restarts within 24 h' },
      { action: 'Second-line uterotonics', detail: 'Carboprost 250 µg IM (avoid in asthma), methylergonovine 0.2 mg IM (avoid in hypertension), misoprostol 800 µg SL' },
      { action: 'Examine for trauma/retained tissue; balloon tamponade; escalate to surgery/IR' },
      { action: 'Keep fibrinogen >200 mg/dL', detail: 'Cryoprecipitate/fibrinogen concentrate' },
    ],
    firstTest: {
      name: 'Quantitative blood loss (calibrated drape/weighing) + vital signs',
      why: 'Visual estimation underestimates loss; WHO 2025 recommends calibrated drapes for early detection.',
    },
    alsoOrder: ['CBC, fibrinogen, PT/aPTT, type and crossmatch', 'Viscoelastic testing (ROTEM/TEG) where available', 'Bedside ultrasound for retained products'],
    mostAccurate: {
      name: 'Systematic examination (uterus, genital tract, placenta)',
      why: 'Identifies the T responsible; directs specific treatment.',
    },
    traps: [
      { name: 'Waiting for hemoglobin to fall', why: 'Hb lags in acute bleeding — use measured loss and vital signs.' },
      { name: 'Methylergonovine in preeclampsia', why: 'Causes severe hypertension — contraindicated.' },
    ],
    numbers: [
      { label: 'PPH (WHO 2025)', value: '≥300 mL + abnormal vitals, or ≥500 mL' },
      { label: 'TXA', value: '1 g IV within 3 h' },
      { label: 'Oxytocin', value: '10 IU IM/IV' },
      { label: 'Fibrinogen', value: 'Keep >200 mg/dL' },
      { label: 'Shock index', value: '≥0.9–1.0 concerning' },
    ],
    redFlags: ['Shock index ≥1', 'Fibrinogen <200', 'Ongoing bleeding despite uterotonics', 'Placenta accreta spectrum', 'Uterine inversion'],
    pitfalls: [
      { dont: 'Give TXA after 3 hours', do: 'Benefit is time-dependent; give early (WOMAN trial).' },
      { dont: 'Rely on visual estimation', do: 'Weigh or use calibrated drapes.' },
      { dont: 'Give carboprost to a patient with asthma', do: 'Use misoprostol or methylergonovine (if normotensive).' },
    ],
    pearls: [
      'E-MOTIVE (NEJM 2023): early detection with a calibrated drape + bundled first-response treatment reduced severe bleeding, laparotomy or death by ~60%.',
      'WOMAN trial: TXA within 3 h reduced death from bleeding by ~30%.',
      'WHO/FIGO/ICM 2025 consolidated PPH guideline lowers the diagnostic threshold to ≥300 mL with abnormal vital signs.',
    ],
    disposition: 'Labor and delivery/OR; ICU if massive transfusion.',
    sources: ['WHO 2025 Consolidated Guidelines on PPH', 'E-MOTIVE Trial (NEJM 2023)', 'WOMAN Trial (Lancet 2017)', 'ACOG Practice Bulletin 183'],
    calculators: ['shock-index'],
    keywords: ['PPH', 'postpartum bleeding', 'uterine atony', 'oxytocin', 'tranexamic acid', 'E-MOTIVE'],
  },
];
