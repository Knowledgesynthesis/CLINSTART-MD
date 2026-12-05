import type { Condition } from '@/types';

export const emergencyMedicine: Condition[] = [
  {
    id: 'anaphylaxis',
    name: 'Anaphylaxis',
    specialty: 'emergency-medicine',
    complaints: ['dyspnea', 'hypotension', 'syncope'],
    acuity: 'critical',
    bottomLine:
      'IM epinephrine into the anterolateral thigh immediately — 0.01 mg/kg of 1 mg/mL (max 0.5 mg adult, 0.3 mg child). Repeat every 5–15 min. Antihistamines and steroids are adjuncts, never substitutes.',
    recognize: [
      'Rapid onset after exposure: skin/mucosal signs + respiratory compromise, hypotension or GI symptoms',
      'Or hypotension/bronchospasm/laryngeal involvement alone after a known allergen (WAO 2020)',
      'Skin signs are absent in ~10–20%',
      'Triggers: food, drugs (β-lactams, NSAIDs, contrast), insect stings, latex',
    ],
    stabilize: [
      { action: 'Epinephrine 0.01 mg/kg IM (1 mg/mL), max 0.5 mg', detail: 'Repeat q5–15 min; auto-injector 0.3 mg ≥25–30 kg, 0.15 mg 15–25 kg' },
      { action: 'Supine with legs raised (sitting if dyspneic); never stand up suddenly' },
      { action: 'High-flow O₂; 1–2 L crystalloid bolus for hypotension' },
      { action: 'Refractory after 2 IM doses → epinephrine infusion', detail: 'Start 0.05–0.1 µg/kg/min and titrate' },
      { action: 'On β-blockers and refractory → glucagon 1–5 mg IV' },
      { action: 'Adjuncts after epinephrine', detail: 'H1 antihistamine for itch; albuterol for wheeze' },
    ],
    firstTest: {
      name: 'Clinical diagnosis — treat immediately',
      why: 'No test should delay epinephrine.',
    },
    alsoOrder: ['Serum tryptase 1–2 h after onset (and baseline >24 h later)', 'Continuous monitoring'],
    mostAccurate: {
      name: 'Acute serum tryptase compared with baseline',
      why: 'A rise of ≥(20% of baseline + 2 ng/mL) supports mast-cell activation; a normal level does not exclude food anaphylaxis.',
    },
    traps: [
      { name: 'Antihistamines or steroids instead of epinephrine', why: 'Do not treat airway obstruction or shock; steroids do not prevent biphasic reactions.' },
      { name: 'IV push epinephrine 1 mg (1 mg/mL) in a patient with a pulse', why: 'Causes arrhythmias and stroke — that dose and concentration is for cardiac arrest.' },
    ],
    numbers: [
      { label: 'Epinephrine IM', value: '0.01 mg/kg, max 0.5 mg' },
      { label: 'Repeat', value: 'q5–15 min' },
      { label: 'Biphasic reactions', value: '~5%, most within 12 h' },
      { label: 'Observation', value: '≥4–6 h (longer if severe)' },
    ],
    redFlags: ['Stridor, hoarseness, drooling', 'Hypotension', 'Needed ≥2 epinephrine doses', 'β-blocker use', 'Asthma history'],
    pitfalls: [
      { dont: 'Delay epinephrine for "mild" reactions', do: 'If criteria are met, give it — there is no absolute contraindication.' },
      { dont: 'Inject into the deltoid or subcutaneously', do: 'Anterolateral thigh IM gives faster, higher levels.' },
      { dont: 'Discharge without an auto-injector', do: 'Prescribe two devices, teach use and refer to allergy.' },
    ],
    pearls: [
      'AAAAI/ACAAI 2023 practice parameter: glucocorticoids and antihistamines do not prevent biphasic anaphylaxis; extended observation for severe reactions or ≥2 epinephrine doses.',
      'Intranasal epinephrine spray (2 mg; 1 mg for 15–30 kg) is FDA-approved for out-of-hospital use.',
    ],
    disposition: 'Prompt response to one dose → observe and discharge with 2 auto-injectors. Severe/refractory → admit.',
    sources: ['WAO Anaphylaxis Guidance 2020', 'AAAAI/ACAAI Anaphylaxis Practice Parameter 2023', 'Resuscitation Council UK 2021'],
    keywords: ['anaphylaxis', 'allergic reaction', 'epinephrine', 'EpiPen', 'angioedema', 'tryptase'],
  },
  {
    id: 'major-trauma',
    name: 'Major Trauma and Hemorrhagic Shock',
    specialty: 'emergency-medicine',
    complaints: ['trauma', 'hypotension', 'bleeding'],
    acuity: 'critical',
    bottomLine:
      'ATLS 11 xABCDE: stop exsanguinating hemorrhage first (pressure, tourniquet, pelvic binder), then airway and breathing. Balanced blood products or whole blood instead of crystalloid, TXA within 3 h, permissive hypotension (not in TBI), unstable + positive FAST → OR.',
    recognize: [
      'Shock signs: tachycardia, narrow pulse pressure, cool skin, ↓ mental status; hypotension is late',
      'Shock index (HR/SBP) >1 predicts massive transfusion',
      'Five places to bleed: chest, abdomen, pelvis/retroperitoneum, long bones, floor (external)',
      'Non-hemorrhagic shock: tension pneumothorax, tamponade, spinal cord injury',
    ],
    stabilize: [
      { action: 'x: control external hemorrhage', detail: 'Direct pressure, tourniquet, hemostatic packing, pelvic binder' },
      { action: 'A/B: airway with C-spine protection; decompress tension pneumothorax' },
      { action: 'C: two large-bore IVs or IO; activate massive transfusion', detail: '1:1:1 plasma:platelets:RBCs or low-titer O whole blood; minimize crystalloid' },
      { action: 'TXA 1 g IV over 10 min within 3 h, then 1 g over 8 h' },
      { action: 'Permissive hypotension SBP ~80–90 until hemorrhage control', detail: 'Not in TBI: SBP ≥100–110, avoid hypoxia' },
      { action: 'Give calcium during transfusion; prevent hypothermia; correct acidosis' },
      { action: 'eFAST → unstable + positive → OR; stable → CT' },
    ],
    firstTest: {
      name: 'eFAST',
      why: 'Bedside in minutes: detects hemoperitoneum, hemothorax, pneumothorax and tamponade — directs the unstable patient.',
    },
    alsoOrder: ['Type and crossmatch, CBC, coagulation, fibrinogen, lactate/base deficit, VBG', 'Ionized calcium', 'Viscoelastic testing (TEG/ROTEM)', 'β-hCG', 'Chest and pelvis X-ray in resuscitation bay'],
    mostAccurate: {
      name: 'CT (pan-scan) with IV contrast — stable patients only',
      why: 'Defines solid-organ, vascular and skeletal injuries; unstable patients go to the OR/IR instead.',
    },
    traps: [
      { name: 'CT in a hemodynamically unstable patient', why: '"Death begins in the scanner" — OR or angioembolization instead.' },
      { name: 'Large-volume crystalloid', why: 'Dilutional coagulopathy, acidosis and hypothermia (lethal triad).' },
    ],
    numbers: [
      { label: 'TXA', value: '1 g within 3 h, then 1 g/8 h' },
      { label: 'Ratio', value: '1:1:1 (or whole blood)' },
      { label: 'Permissive SBP', value: '80–90 (TBI ≥100–110)' },
      { label: 'Shock index', value: '>1 → massive transfusion likely' },
      { label: 'Ionized Ca²⁺', value: 'Keep >1.1 mmol/L' },
    ],
    redFlags: ['Shock index >1', 'Positive FAST with hypotension', 'Unstable pelvic fracture', 'GCS ≤8', 'Penetrating torso injury', 'Anticoagulant use'],
    pitfalls: [
      { dont: 'Start with airway while the patient exsanguinates', do: 'Control catastrophic hemorrhage first (xABCDE).' },
      { dont: 'Give TXA after 3 hours', do: 'TXA after 3 h increased death from bleeding (CRASH-2).' },
      { dont: 'Forget anticoagulant reversal in TBI', do: 'PCC/idarucizumab; andexanet is no longer marketed in the US.' },
    ],
    pearls: [
      'CRASH-2: TXA within 3 h reduced death from bleeding; benefit falls with every 15-min delay.',
      'PROPPR: 1:1:1 achieved more hemostasis and fewer exsanguination deaths in 24 h than 1:1:2.',
      'Prehospital plasma (PAMPer) and whole blood improve survival in some systems.',
      'ATLS 11th edition (2025) adopts xABCDE with hemorrhage control first.',
    ],
    disposition: 'Trauma center; OR/IR/ICU based on injuries.',
    sources: ['ATLS 11th Edition (ACS 2025)', 'CRASH-2 (Lancet 2010)', 'PROPPR (JAMA 2015)', 'European Trauma Guideline (Crit Care 2023)'],
    calculators: ['shock-index', 'gcs'],
    keywords: ['trauma', 'hemorrhage', 'massive transfusion', 'FAST', 'ATLS', 'TXA', 'shock'],
  },
  {
    id: 'syncope',
    name: 'Syncope',
    specialty: 'emergency-medicine',
    complaints: ['syncope', 'palpitations'],
    acuity: 'urgent',
    bottomLine:
      'History, exam, orthostatic vitals and a 12-lead ECG answer most cases. Danger signs: exertional or supine syncope, no prodrome, palpitations, structural heart disease, abnormal ECG, family history of sudden death. Use the Canadian Syncope Risk Score.',
    recognize: [
      'Transient loss of consciousness with rapid, complete, spontaneous recovery',
      'Reflex (vasovagal, situational): prodrome, trigger, standing',
      'Orthostatic: on standing, volume loss, drugs, autonomic failure',
      'Cardiac: exertion, supine, sudden, palpitations, known heart disease',
      'Rule out mimics: seizure, hypoglycemia, intoxication — and hidden dangers (PE, dissection, GI bleed, ectopic)',
    ],
    stabilize: [
      { action: 'Monitor rhythm; IV access if any high-risk feature' },
      { action: 'Treat the cause (arrhythmia, bleeding, PE)' },
      { action: 'Hold offending drugs (antihypertensives, QT-prolonging agents)' },
    ],
    firstTest: {
      name: '12-lead ECG',
      why: 'Detects arrhythmia, conduction disease, ischemia, pre-excitation, long/short QT, Brugada, HCM and ARVC patterns.',
    },
    alsoOrder: ['Orthostatic vital signs', 'Hemoglobin, glucose; β-hCG', 'Troponin and BNP if cardiac cause suspected', 'Echo if murmur, heart disease or abnormal ECG'],
    mostAccurate: {
      name: 'Symptom–rhythm correlation (ambulatory monitoring, implantable loop recorder)',
      why: 'Capturing the rhythm during an event confirms or excludes arrhythmic syncope.',
    },
    traps: [
      { name: 'CT head, carotid ultrasound or EEG routinely', why: 'Very low yield without neurologic signs or head trauma.' },
      { name: 'Admitting every syncope patient', why: 'Low-risk reflex syncope can go home; admission does not improve outcomes.' },
    ],
    numbers: [
      { label: 'Orthostatic drop', value: 'SBP ≥20 or DBP ≥10 within 3 min' },
      { label: 'CSRS', value: '≤0 low · 1–3 medium · ≥4 high' },
      { label: 'Serious outcome at 30 d', value: '~3–5% overall' },
    ],
    redFlags: ['Exertional or supine syncope', 'No prodrome', 'Preceding palpitations or chest pain', 'Structural heart disease/HF', 'Abnormal ECG', 'Family history of sudden death <40 y'],
    pitfalls: [
      { dont: 'Label it a "seizure" because of brief jerks', do: 'Brief myoclonus is common in syncope; long postictal confusion suggests seizure.' },
      { dont: 'Forget bleeding and pregnancy', do: 'Rectal exam/Hb for GI bleed, β-hCG for ectopic.' },
      { dont: 'Rely on the San Francisco Syncope Rule', do: 'CSRS has better validation in the ED.' },
    ],
    pearls: [
      'CSRS (Thiruganasambandamoorthy 2016, validated 2020) stratifies 30-day serious outcomes.',
      '2017 ACC/AHA/HRS and 2018 ESC guidelines: outpatient evaluation for low-risk patients.',
      'PESIT found PE in some admitted syncope patients, but later cohorts showed low prevalence — test for PE when clinically suggested.',
    ],
    disposition: 'Low risk → home. Medium → observation/monitoring. High risk or cardiac cause → admit with telemetry.',
    sources: ['2017 ACC/AHA/HRS Syncope Guideline', '2018 ESC Syncope Guidelines', 'Canadian Syncope Risk Score (CMAJ 2016)'],
    calculators: ['csrs'],
    algorithm: 'syncope',
    keywords: ['syncope', 'fainting', 'passed out', 'vasovagal', 'orthostatic', 'arrhythmia'],
  },
];

export const toxicology: Condition[] = [
  {
    id: 'opioid-overdose',
    name: 'Opioid Overdose',
    specialty: 'toxicology',
    complaints: ['altered-mental-status', 'poisoning', 'dyspnea'],
    acuity: 'critical',
    bottomLine:
      'Ventilate first (bag-mask), then naloxone titrated to breathing, not consciousness: 0.04–0.4 mg IV, repeat/escalate; 4 mg intranasal if no IV. Observe — long-acting opioids outlast naloxone (30–90 min). Start buprenorphine and hand out naloxone at discharge.',
    recognize: [
      'Respiratory rate <12, miosis, decreased consciousness',
      'Fentanyl analogs, nitazenes may need repeat or larger doses',
      'Xylazine/medetomidine adulterants: sedation and bradycardia that do not reverse with naloxone',
      'Look for hypoxic injury, aspiration, compartment syndrome, rhabdomyolysis',
    ],
    stabilize: [
      { action: 'Open airway and bag-mask ventilate with O₂' },
      { action: 'Naloxone 0.04–0.4 mg IV, titrate every 2–3 min', detail: 'Target RR ≥10–12 and adequate SpO₂; 4 mg IN or 0.4 mg IM if no access' },
      { action: 'Cardiac arrest → standard CPR/ACLS', detail: 'Naloxone is reasonable but must not delay CPR' },
      { action: 'Repeat doses or infusion', detail: 'Infusion ≈ ⅔ of the reversing dose per hour' },
      { action: 'Offer buprenorphine before discharge (ED-initiated)' },
    ],
    firstTest: {
      name: 'Point-of-care glucose + pulse oximetry/capnography',
      why: 'Excludes hypoglycemia; SpO₂ and ETCO₂ quantify hypoventilation and guide naloxone.',
    },
    alsoOrder: ['ECG (methadone → QT; loperamide → QRS/QT)', 'Acetaminophen and salicylate levels if intentional', 'CK, BMP if prolonged down-time', 'Chest X-ray if hypoxic (aspiration, non-cardiogenic pulmonary edema)'],
    mostAccurate: {
      name: 'Clinical response to naloxone',
      why: 'Urine drug screens miss fentanyl (on some panels), methadone and synthetic opioids — response to naloxone confirms.',
    },
    traps: [
      { name: 'Urine drug screen to guide treatment', why: 'Standard immunoassays miss fentanyl and nitazenes; treat clinically.' },
      { name: '2 mg IV naloxone push in an opioid-dependent patient who is breathing', why: 'Precipitated withdrawal, vomiting, aspiration, agitation.' },
    ],
    numbers: [
      { label: 'IV naloxone', value: '0.04–0.4 mg, titrate' },
      { label: 'Intranasal', value: '4 mg (8 mg products exist)' },
      { label: 'Naloxone duration', value: '30–90 min' },
      { label: 'Observation', value: '≥1 h after last dose (longer for long-acting)' },
    ],
    redFlags: ['Methadone or extended-release opioids', 'Repeated doses needed', 'Hypoxia after reversal', 'Co-ingestions (benzodiazepines, xylazine)', 'Intentional overdose'],
    pitfalls: [
      { dont: 'Aim for full wakefulness', do: 'Aim for adequate breathing — avoid withdrawal.' },
      { dont: 'Discharge without naloxone and treatment', do: 'Leave-behind naloxone + ED buprenorphine (doubles treatment engagement).' },
      { dont: 'Keep giving naloxone to a xylazine-sedated but breathing patient', do: 'Support ventilation; naloxone does not reverse α2 agonists.' },
    ],
    pearls: [
      'AHA 2025 CPR guidelines: for opioid-associated emergencies, rescuers should give naloxone and start CPR without delay if no pulse.',
      'D’Onofrio 2015 (JAMA): ED-initiated buprenorphine increased engagement in treatment at 30 days.',
      'St. Paul’s Early Discharge Rule: may discharge 1 h after naloxone if mobile, SpO₂ >92%, RR 10–20, HR 50–100, temp normal, GCS 15.',
    ],
    disposition: 'Discharge after observation if stable; admit for long-acting opioids, repeat doses, infusion or complications.',
    sources: ['AHA 2025 CPR and ECC Guidelines', 'ACMT/AACT Position Statements on Naloxone', 'D’Onofrio et al., JAMA 2015'],
    keywords: ['opioid', 'overdose', 'naloxone', 'Narcan', 'fentanyl', 'heroin', 'buprenorphine', 'xylazine'],
  },
  {
    id: 'acetaminophen-overdose',
    name: 'Acetaminophen Overdose',
    specialty: 'toxicology',
    complaints: ['poisoning', 'abdominal-pain'],
    acuity: 'emergent',
    bottomLine:
      'Often asymptomatic early. Check a 4-hour (or later) level and plot it on the Rumack–Matthew nomogram; start N-acetylcysteine if above the treatment line (150 µg/mL at 4 h), if time is unknown with any detectable level or high ALT. NAC within 8 h is nearly fully protective.',
    recognize: [
      'Stage 1 (0–24 h): nausea or none · Stage 2 (24–72 h): RUQ pain, rising ALT · Stage 3 (72–96 h): liver failure · Stage 4: recovery',
      'Toxic dose ≥150 mg/kg or ≥7.5–10 g acute',
      'Always screen intentional overdoses — common co-ingestant',
      'Repeated supratherapeutic ingestion: nomogram not valid',
    ],
    stabilize: [
      { action: 'Activated charcoal 1 g/kg within 1–2 h (up to 4 h for large ingestions) if airway protected' },
      { action: 'N-acetylcysteine IV', detail: 'Two-bag: 200 mg/kg over 4 h, then 100 mg/kg over 16 h (or classic 3-bag 150/50/100 mg/kg)' },
      { action: 'Massive ingestion (4-h level ≥300 µg/mL)', detail: 'Higher NAC dose (third bag doubled), consider fomepizole, early hemodialysis if >900 with acidosis/AMS' },
      { action: 'Continue NAC until APAP undetectable and ALT improving/INR <2' },
      { action: 'Psychiatric assessment once medically clear' },
    ],
    firstTest: {
      name: 'Serum acetaminophen level at ≥4 h after ingestion',
      why: 'Earlier levels are uninterpretable; the 4-h level on the nomogram decides NAC.',
    },
    alsoOrder: ['AST/ALT, INR, creatinine, glucose, VBG, lactate, phosphate', 'Salicylate level, ethanol, ECG', 'β-hCG'],
    mostAccurate: {
      name: 'Rumack–Matthew nomogram (single acute ingestion, known time)',
      why: 'Predicts hepatotoxicity risk from 4–24 h; not valid for staggered, unknown-time or extended-release ingestions without repeat levels.',
    },
    traps: [
      { name: 'Level drawn before 4 h', why: 'Absorption is incomplete — repeat at 4 h (start NAC if the 4-h result will be delayed beyond 8 h).' },
      { name: 'Waiting for the level when presenting >8 h after ingestion', why: 'Start NAC immediately; delay increases hepatotoxicity.' },
    ],
    numbers: [
      { label: 'Treatment line', value: '150 µg/mL at 4 h' },
      { label: 'Toxic dose', value: '≥150 mg/kg (≥7.5–10 g)' },
      { label: 'NAC protection', value: 'Near-complete if <8 h' },
      { label: 'Massive', value: '4-h level ≥300 µg/mL' },
      { label: 'King’s College', value: 'pH <7.30 or INR >6.5 + Cr >3.4 + grade III/IV HE' },
    ],
    redFlags: ['Presentation >8 h after ingestion', 'Rising ALT/INR', 'Acidosis or encephalopathy', 'Massive ingestion', 'Co-ingestions'],
    pitfalls: [
      { dont: 'Use the nomogram for repeated supratherapeutic ingestion', do: 'Treat if APAP >20 µg/mL or ALT elevated.' },
      { dont: 'Stop NAC on a timetable alone', do: 'Stop when APAP undetectable and liver tests improving.' },
      { dont: 'Panic about NAC anaphylactoid reactions', do: 'Pause, give antihistamine, restart at a slower rate (less common with two-bag).' },
    ],
    pearls: [
      'US/Canadian expert consensus (JAMA Netw Open 2023) standardized NAC dosing, two-bag regimens and massive-ingestion management.',
      'SNAP trial: the 12-h modified NAC regimen reduced adverse reactions vs. standard 21-h.',
      'Refer early to a liver transplant center if King’s College criteria are approaching.',
    ],
    disposition: 'Admit for NAC; ICU/transplant center for hepatic failure. Medically clear → psychiatric assessment.',
    sources: ['Dart et al., Management of Acetaminophen Poisoning in the US and Canada (JAMA Netw Open 2023)', 'Rumack–Matthew Nomogram', 'SNAP Trial (Lancet 2014)'],
    keywords: ['acetaminophen', 'paracetamol', 'Tylenol', 'overdose', 'NAC', 'N-acetylcysteine', 'nomogram'],
  },
];
