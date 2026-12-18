/* Mnemonic database. Source fields (entry, heading, expansion, category, sourcePage, auditStatus) keep the
   source wording. `card` says how the flashcard and quiz show it: mode "recall" = front is the topic, recall the
   mnemonic; mode "expand" = front is the mnemonic, recall what it stands for. `skip` keeps an entry out of decks. */
window.MNEMONIC_SOURCES = {
 "1": {
  "label": "Page 1",
  "title": "Psychopharmacology",
  "short": "Psychopharm"
 },
 "2": {
  "label": "Page 2",
  "title": "Mood Stabilizers & Other Psychopharm",
  "short": "Mood stabilizers"
 },
 "3": {
  "label": "Page 3",
  "title": "Toxic States & Substance Use",
  "short": "Toxic states"
 },
 "4": {
  "label": "Page 4",
  "title": "Psychiatric Assessment & Major Disorders",
  "short": "Assessment"
 },
 "5": {
  "label": "Page 5",
  "title": "Anxiety, OCD, Personality & More",
  "short": "Anxiety & more"
 },
 "6": {
  "label": "PD set",
  "title": "Personality Disorders (Baskaran, 2017)",
  "short": "Personality disorders",
  "cite": "Baskaran M. Mnemonics for personality disorders. TNNMC Journal of Mental Health Nursing. 2017;5(1):43–44."
 }
};
window.MNEMONICS = [
 {
  "id": 1,
  "sourcePage": 1,
  "category": "Neurotransmitters",
  "entry": "Serotonin",
  "heading": "SPAROW-tonin",
  "expansion": "S — Sleep and energy; P — Platelet dysfunction; A — Abdominal upset; R — Reproductive effects; O — Overdose (serotonin syndrome); W — Weight gain",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "serotonin",
  "card": {
   "mode": "recall",
   "front": "Serotonin",
   "clue": "Neurotransmitters",
   "back": "SPAROW-tonin",
   "points": [
    "S — Sleep and energy",
    "P — Platelet dysfunction",
    "A — Abdominal upset",
    "R — Reproductive effects",
    "O — Overdose (serotonin syndrome)",
    "W — Weight gain"
   ],
   "note": ""
  }
 },
 {
  "id": 2,
  "sourcePage": 1,
  "category": "Neurotransmitters",
  "entry": "Raphe nuclei",
  "heading": "Ray-phe nuclei bringing rays of light",
  "expansion": "Wordplay printed under serotonin",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "raphenuclei",
  "card": {
   "mode": "recall",
   "front": "Raphe nuclei",
   "clue": "Serotonin",
   "back": "Ray-phe nuclei bringing rays of light",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 3,
  "sourcePage": 1,
  "category": "Neurotransmitters",
  "entry": "Dopamine",
  "heading": "DOPAMINE",
  "expansion": "Drug addiction; Outcomes; Psychosis; Attention; Movement; Inhibition of prolactin; Nausea; Energy",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "dopamine",
  "card": {
   "mode": "recall",
   "front": "Dopamine",
   "clue": "Neurotransmitters",
   "back": "DOPAMINE",
   "points": [
    "Drug addiction",
    "Outcomes",
    "Psychosis",
    "Attention",
    "Movement",
    "Inhibition of prolactin",
    "Nausea",
    "Energy"
   ],
   "note": ""
  }
 },
 {
  "id": 4,
  "sourcePage": 1,
  "category": "Dopaminergic pathways",
  "entry": "Mesolimbic",
  "heading": "limbs for thumbs-up",
  "expansion": "Mesolimbic",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "mesolimbic",
  "card": {
   "mode": "recall",
   "front": "Mesolimbic",
   "clue": "Dopaminergic pathways",
   "back": "limbs for thumbs-up",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 5,
  "sourcePage": 1,
  "category": "Dopaminergic pathways",
  "entry": "Mesocortical",
  "heading": "-Sx: Mesocortical",
  "expansion": "Mesocortical is printed as “-Sx: Mesocortical”",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "mesocortical",
  "card": {
   "mode": "recall",
   "front": "Mesocortical",
   "clue": "Dopaminergic pathways",
   "back": "-Sx: Mesocortical",
   "points": [],
   "note": "Printed as “-Sx: Mesocortical” in the source"
  }
 },
 {
  "id": 6,
  "sourcePage": 1,
  "category": "Dopaminergic pathways",
  "entry": "Tuberoinfundibular",
  "heading": "This Inhibits Prolactin",
  "expansion": "Tuberoinfundibular pathway",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "tuberoinfundibular",
  "card": {
   "mode": "recall",
   "front": "Tuberoinfundibular",
   "clue": "Dopaminergic pathways",
   "back": "This Inhibits Prolactin",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 7,
  "sourcePage": 1,
  "category": "Dopaminergic pathways",
  "entry": "Ventral Tegmental Area",
  "heading": "Very Tiring Addiction",
  "expansion": "Ventral Tegmental Area",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "ventraltegmentalarea",
  "card": {
   "mode": "recall",
   "front": "Ventral Tegmental Area",
   "clue": "Dopaminergic pathways",
   "back": "Very Tiring Addiction",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 8,
  "sourcePage": 1,
  "category": "Dopaminergic pathways",
  "entry": "Nigrostriatal",
  "heading": "iNvoluntary, Stuttering, Parkinsonism",
  "expansion": "Nigrostriatal pathway",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "nigrostriatal",
  "card": {
   "mode": "recall",
   "front": "Nigrostriatal",
   "clue": "Dopaminergic pathways",
   "back": "iNvoluntary, Stuttering, Parkinsonism",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 9,
  "sourcePage": 1,
  "category": "Norepinephrine",
  "entry": "OH FFFFFF!",
  "heading": "Oh FFFFFF!",
  "expansion": "Fear; Focus; Fired up; Fasting; Feedback pain inhibition; Full body response",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "ohffffff",
  "card": {
   "mode": "expand",
   "front": "OH FFFFFF!",
   "clue": "Norepinephrine",
   "back": "",
   "points": [
    "Fear",
    "Focus",
    "Fired up",
    "Fasting",
    "Feedback pain inhibition",
    "Full body response"
   ],
   "note": ""
  }
 },
 {
  "id": 10,
  "sourcePage": 1,
  "category": "Noradrenergic receptors",
  "entry": "α₁",
  "heading": "α-1 receptors found α-ll over the place",
  "expansion": "α₁ receptor wordplay",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "",
  "card": {
   "mode": "recall",
   "front": "α₁",
   "clue": "Noradrenergic receptors",
   "back": "α-1 receptors found α-ll over the place",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 11,
  "sourcePage": 1,
  "category": "Noradrenergic receptors",
  "entry": "α₂",
  "heading": "α-2 takes SNS from A-Z (ends its effects)",
  "expansion": "α₂ receptor wordplay",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "",
  "card": {
   "mode": "recall",
   "front": "α₂",
   "clue": "Noradrenergic receptors",
   "back": "α-2 takes SNS from A-Z (ends its effects)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 12,
  "sourcePage": 1,
  "category": "Noradrenergic receptors",
  "entry": "β₁",
  "heading": "You beta have 1 heart",
  "expansion": "β₁ receptor wordplay",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "",
  "card": {
   "mode": "recall",
   "front": "β₁",
   "clue": "Noradrenergic receptors",
   "back": "You beta have 1 heart",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 13,
  "sourcePage": 1,
  "category": "Noradrenergic receptors",
  "entry": "β₂",
  "heading": "It's β-2 (better to) relax",
  "expansion": "β₂ wordplay; source line above reads “You beta have 1 heart and 2 lungs”",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "",
  "card": {
   "mode": "recall",
   "front": "β₂",
   "clue": "Noradrenergic receptors",
   "back": "It's β-2 (better to) relax",
   "points": [],
   "note": "Source line above reads “You beta have 1 heart and 2 lungs”"
  }
 },
 {
  "id": 14,
  "sourcePage": 1,
  "category": "Acetylcholine",
  "entry": "SLUDG-E BM",
  "heading": "SLUDG-E BM",
  "expansion": "Salivation; Lacrimation; Urination; Diaphoresis; Gastrointestinal activation; Emesis; Bradycardia; Miosis",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "sludgebm",
  "card": {
   "mode": "expand",
   "front": "SLUDG-E BM",
   "clue": "Acetylcholine",
   "back": "",
   "points": [
    "Salivation",
    "Lacrimation",
    "Urination",
    "Diaphoresis",
    "Gastrointestinal activation",
    "Emesis",
    "Bradycardia",
    "Miosis"
   ],
   "note": ""
  }
 },
 {
  "id": 15,
  "sourcePage": 1,
  "category": "Acetylcholine",
  "entry": "Anticholinergic toxidrome rhyme",
  "heading": "Blind as a bat, dry as a bone; Hot as a hare, stuck on the throne; Red as a beet, heart in the zone; Mad as a hatter when ACh goes",
  "expansion": "Anticholinergic toxidrome rhyme",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "anticholinergictoxidromerhyme",
  "card": {
   "mode": "recall",
   "front": "Anticholinergic toxidrome",
   "clue": "Acetylcholine",
   "back": "",
   "points": [
    "Blind as a bat, dry as a bone",
    "Hot as a hare, stuck on the throne",
    "Red as a beet, heart in the zone",
    "Mad as a hatter when ACh goes"
   ],
   "note": ""
  }
 },
 {
  "id": 16,
  "sourcePage": 1,
  "category": "Acetylcholine",
  "entry": "Nic’s muscle memory",
  "heading": "Nic’s muscle memory",
  "expansion": "Nicotinic",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "nicsmusclememory",
  "card": {
   "mode": "recall",
   "front": "Nicotinic",
   "clue": "Acetylcholine",
   "back": "Nic’s muscle memory",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 17,
  "sourcePage": 1,
  "category": "Histamine",
  "entry": "H₁S+A-mine",
  "heading": "H₁S+A-mine",
  "expansion": "H₁ receptor involved in Sleep + Allergies",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "hsamine",
  "card": {
   "mode": "recall",
   "front": "H₁ receptor",
   "clue": "Histamine",
   "back": "H₁S+A-mine",
   "points": [
    "H₁ receptor involved in Sleep + Allergies"
   ],
   "note": ""
  }
 },
 {
  "id": 18,
  "sourcePage": 1,
  "category": "Opioids",
  "entry": "ARMED Colonialist",
  "heading": "ARMED Colonialist",
  "expansion": "Analgesia; Respiratory depression; Miosis; Euphoria; Drowsiness; Constipation",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "armedcolonialist",
  "card": {
   "mode": "expand",
   "front": "ARMED Colonialist",
   "clue": "Opioids",
   "back": "",
   "points": [
    "Analgesia",
    "Respiratory depression",
    "Miosis",
    "Euphoria",
    "Drowsiness",
    "Constipation"
   ],
   "note": ""
  }
 },
 {
  "id": 19,
  "sourcePage": 1,
  "category": "Opioids",
  "entry": "Mu for morphine!",
  "heading": "Mu for morphine!",
  "expansion": "Mu receptor wordplay",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "muformorphine",
  "card": {
   "mode": "recall",
   "front": "Mu receptor",
   "clue": "Opioids",
   "back": "Mu for morphine!",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 20,
  "sourcePage": 1,
  "category": "GABA",
  "entry": "a gabber puts everyone to sleep",
  "heading": "Inhibitory (a gabber puts everyone to sleep)",
  "expansion": "GABA",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "agabberputseveryonetosleep",
  "card": {
   "mode": "recall",
   "front": "GABA",
   "clue": "",
   "back": "Inhibitory (a gabber puts everyone to sleep)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 21,
  "sourcePage": 1,
  "category": "Glutamate",
  "entry": "glutamate-ing is exciting!",
  "heading": "Excitatory (glutamate-ing is exciting!)",
  "expansion": "Glutamate",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "glutamateingisexciting",
  "card": {
   "mode": "recall",
   "front": "Glutamate",
   "clue": "",
   "back": "Excitatory (glutamate-ing is exciting!)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 22,
  "sourcePage": 1,
  "category": "Oxytocin",
  "entry": "BLOC-ytoxin",
  "heading": "BLOC-ytoxin",
  "expansion": "Birth; Lactation; Orgasm; Connection",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "blocytoxin",
  "card": {
   "mode": "expand",
   "front": "BLOC-ytoxin",
   "clue": "Oxytocin",
   "back": "",
   "points": [
    "Birth",
    "Lactation",
    "Orgasm",
    "Connection"
   ],
   "note": ""
  }
 },
 {
  "id": 23,
  "sourcePage": 1,
  "category": "Orexin",
  "entry": "Go-rex-in",
  "heading": "Go-rex-in",
  "expansion": "on-the-go (awake) and hungry like a T. rex!",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "gorexin",
  "card": {
   "mode": "recall",
   "front": "Orexin",
   "clue": "",
   "back": "Go-rex-in",
   "points": [
    "on-the-go (awake) and hungry like a T. rex!"
   ],
   "note": ""
  }
 },
 {
  "id": 24,
  "sourcePage": 1,
  "category": "Antidepressants",
  "entry": "FINISH",
  "heading": "FINISH",
  "expansion": "Flu-like symptoms; Insomnia; Nausea; Imbalance; Sensory disturbances (“brain zaps”); Hyperarousal",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "finish",
  "card": {
   "mode": "expand",
   "front": "FINISH",
   "clue": "Antidepressants",
   "back": "",
   "points": [
    "Flu-like symptoms",
    "Insomnia",
    "Nausea",
    "Imbalance",
    "Sensory disturbances (“brain zaps”)",
    "Hyperarousal"
   ],
   "note": ""
  }
 },
 {
  "id": 25,
  "sourcePage": 1,
  "category": "SSRIs",
  "entry": "Fluoxetine",
  "heading": "Fluoxetine (lasts 1–2 weeks, like the flu)",
  "expansion": "SSRI wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "fluoxetine",
  "card": {
   "mode": "recall",
   "front": "Fluoxetine",
   "clue": "SSRIs",
   "back": "Fluoxetine (lasts 1–2 weeks, like the flu)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 26,
  "sourcePage": 1,
  "category": "SSRIs",
  "entry": "Paroxetine",
  "heading": "Paroxetine (fast like a pair of oxen)",
  "expansion": "SSRI wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "paroxetine",
  "card": {
   "mode": "recall",
   "front": "Paroxetine",
   "clue": "SSRIs",
   "back": "Paroxetine (fast like a pair of oxen)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 27,
  "sourcePage": 1,
  "category": "SSRIs",
  "entry": "Sertraline",
  "heading": "Squirt-raline",
  "expansion": "diarrhea, breastfeeding",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "sertraline",
  "card": {
   "mode": "recall",
   "front": "Sertraline",
   "clue": "SSRIs",
   "back": "Squirt-raline",
   "points": [
    "diarrhea, breastfeeding"
   ],
   "note": ""
  }
 },
 {
  "id": 28,
  "sourcePage": 1,
  "category": "SSRIs",
  "entry": "Escitalopram",
  "heading": "Seat-alopram",
  "expansion": "car seat = electrocardiogram for QTc prolongation",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "escitalopram",
  "card": {
   "mode": "recall",
   "front": "Escitalopram",
   "clue": "SSRIs",
   "back": "Seat-alopram",
   "points": [
    "car seat = electrocardiogram for QTc prolongation"
   ],
   "note": ""
  }
 },
 {
  "id": 29,
  "sourcePage": 1,
  "category": "SSRIs",
  "entry": "Fluvoxamine",
  "heading": "Fluvoxamine (messy interactions)",
  "expansion": "SSRI wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "fluvoxamine",
  "card": {
   "mode": "recall",
   "front": "Fluvoxamine",
   "clue": "SSRIs",
   "back": "Fluvoxamine (messy interactions)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 30,
  "sourcePage": 1,
  "category": "SNRIs",
  "entry": "Venlafaxine",
  "heading": "Venlafaxine (Norepinephrine, hypertension, fast like a fax but takes a while to go away)",
  "expansion": "SNRI wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "venlafaxine",
  "card": {
   "mode": "recall",
   "front": "Venlafaxine",
   "clue": "SNRIs",
   "back": "Venlafaxine (Norepinephrine, hypertension, fast like a fax but takes a while to go away)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 31,
  "sourcePage": 1,
  "category": "SNRIs",
  "entry": "Duloxetine",
  "heading": "Dual/Dull-oxetine (dual mechanism, ↓ pain)",
  "expansion": "SNRI wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "duloxetine",
  "card": {
   "mode": "recall",
   "front": "Duloxetine",
   "clue": "SNRIs",
   "back": "Dual/Dull-oxetine (dual mechanism, ↓ pain)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 32,
  "sourcePage": 1,
  "category": "SNRIs",
  "entry": "Milnacipran / Levomilnacipran",
  "heading": "Milnacipran/Levomilnacipran (strongest NE)",
  "expansion": "SNRI wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "milnacipranlevomilnacipran",
  "card": {
   "mode": "recall",
   "front": "Milnacipran / Levomilnacipran",
   "clue": "SNRIs",
   "back": "Milnacipran/Levomilnacipran (strongest NE)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 33,
  "sourcePage": 1,
  "category": "Atypical antidepressants",
  "entry": "Bupropion",
  "heading": "Bupropion (bu-DA-NE = ↓ sex sfx, ↓ smoking, cx in bulimia)",
  "expansion": "Atypical antidepressant wordplay/facts",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "bupropion",
  "card": {
   "mode": "recall",
   "front": "Bupropion",
   "clue": "Atypical antidepressants",
   "back": "Bupropion (bu-DA-NE = ↓ sex sfx, ↓ smoking, cx in bulimia)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 34,
  "sourcePage": 1,
  "category": "Atypical antidepressants",
  "entry": "Mirtazapine",
  "heading": "Meal-tazzzapine (↑ appetite, sedating)",
  "expansion": "Atypical antidepressant wordplay/facts",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "mirtazapine",
  "card": {
   "mode": "recall",
   "front": "Mirtazapine",
   "clue": "Atypical antidepressants",
   "back": "Meal-tazzzapine (↑ appetite, sedating)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 35,
  "sourcePage": 1,
  "category": "Atypical antidepressants",
  "entry": "Trazodone",
  "heading": "Trazzzo-bone (sedation, priapism)",
  "expansion": "Atypical antidepressant wordplay/facts",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "trazodone",
  "card": {
   "mode": "recall",
   "front": "Trazodone",
   "clue": "Atypical antidepressants",
   "back": "Trazzzo-bone (sedation, priapism)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 36,
  "sourcePage": 1,
  "category": "Atypical antidepressants",
  "entry": "Nefazodone",
  "heading": "Nefa-zodone (nefa-rious liver toxicity)",
  "expansion": "Atypical antidepressant wordplay/facts",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "nefazodone",
  "card": {
   "mode": "recall",
   "front": "Nefazodone",
   "clue": "Atypical antidepressants",
   "back": "Nefa-zodone (nefa-rious liver toxicity)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 37,
  "sourcePage": 1,
  "category": "Atypical antidepressants",
  "entry": "Vilazodone",
  "heading": "Villain-zodone (partial agonist)",
  "expansion": "Atypical antidepressant wordplay/facts",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "vilazodone",
  "card": {
   "mode": "recall",
   "front": "Vilazodone",
   "clue": "Atypical antidepressants",
   "back": "Villain-zodone (partial agonist)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 38,
  "sourcePage": 1,
  "category": "Atypical antidepressants",
  "entry": "Vortioxetine",
  "heading": "Vortex-etine (“swirl” of different effects)",
  "expansion": "Atypical antidepressant wordplay/facts",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "vortioxetine",
  "card": {
   "mode": "recall",
   "front": "Vortioxetine",
   "clue": "Atypical antidepressants",
   "back": "Vortex-etine (“swirl” of different effects)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 39,
  "sourcePage": 1,
  "category": "TCAs",
  "entry": "Trans, Chans, and Ans",
  "heading": "TCAs (Trans, Chans, and Ans)",
  "expansion": "TCA grouping mnemonic",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "transchansandans",
  "card": {
   "mode": "recall",
   "front": "TCAs",
   "clue": "",
   "back": "Trans, Chans, and Ans",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 40,
  "sourcePage": 1,
  "category": "TCAs",
  "entry": "Imipramine",
  "heading": "I’m-peeing-ramine (bedwetting)",
  "expansion": "TCA wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "imipramine",
  "card": {
   "mode": "recall",
   "front": "Imipramine",
   "clue": "TCAs",
   "back": "I’m-peeing-ramine (bedwetting)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 41,
  "sourcePage": 1,
  "category": "TCAs",
  "entry": "Clomipramine",
  "heading": "Clom-ipramine (best for obsessive-compulsive disorder)",
  "expansion": "TCA wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "clomipramine",
  "card": {
   "mode": "recall",
   "front": "Clomipramine",
   "clue": "TCAs",
   "back": "Clom-ipramine (best for obsessive-compulsive disorder)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 42,
  "sourcePage": 1,
  "category": "TCAs",
  "entry": "Amitriptyline",
  "heading": "Amitriptyline (depression, pain)",
  "expansion": "TCA wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "amitriptyline",
  "card": {
   "mode": "recall",
   "front": "Amitriptyline",
   "clue": "TCAs",
   "back": "Amitriptyline (depression, pain)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 43,
  "sourcePage": 1,
  "category": "TCAs",
  "entry": "Nortriptyline",
  "heading": "No-trip-tyline (↓ sedation, orthostatics)",
  "expansion": "TCA wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "nortriptyline",
  "card": {
   "mode": "recall",
   "front": "Nortriptyline",
   "clue": "TCAs",
   "back": "No-trip-tyline (↓ sedation, orthostatics)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 44,
  "sourcePage": 1,
  "category": "TCAs",
  "entry": "Doxepin",
  "heading": "Doxepin (↑ sedation)",
  "expansion": "TCA wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "doxepin",
  "card": {
   "mode": "recall",
   "front": "Doxepin",
   "clue": "TCAs",
   "back": "Doxepin (↑ sedation)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 45,
  "sourcePage": 1,
  "category": "MAOIs",
  "entry": "MAO-A + MAO-B",
  "heading": "Inhibits MAO-A and B = ↑ SE, NE, DA",
  "expansion": "MAOI association",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "maoamaob",
  "card": {
   "mode": "recall",
   "front": "MAO-A + MAO-B",
   "clue": "MAOIs",
   "back": "Inhibits MAO-A and B = ↑ SE, NE, DA",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 46,
  "sourcePage": 1,
  "category": "MAOIs",
  "entry": "MAO-B only",
  "heading": "Inhibits MAO-B only = ↑ DA only",
  "expansion": "MAOI association",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "maobonly",
  "card": {
   "mode": "recall",
   "front": "MAO-B only",
   "clue": "MAOIs",
   "back": "Inhibits MAO-B only = ↑ DA only",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 47,
  "sourcePage": 1,
  "category": "MAOIs",
  "entry": "Selegiline",
  "heading": "Sele-giline (sele-ctive)",
  "expansion": "MAO-B only",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "selegiline",
  "card": {
   "mode": "recall",
   "front": "Selegiline",
   "clue": "MAOIs",
   "back": "Sele-giline (sele-ctive)",
   "points": [
    "MAO-B only"
   ],
   "note": ""
  }
 },
 {
  "id": 48,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "Haloperidol",
  "heading": "Haloperidol (twisting IV = torsades)",
  "expansion": "First-generation antipsychotic wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "haloperidol",
  "card": {
   "mode": "recall",
   "front": "Haloperidol",
   "clue": "Antipsychotics",
   "back": "Haloperidol (twisting IV = torsades)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 49,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "Chlorpromazine",
  "heading": "Snore-promazine (highly sedating)",
  "expansion": "First-generation antipsychotic wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "chlorpromazine",
  "card": {
   "mode": "recall",
   "front": "Chlorpromazine",
   "clue": "Antipsychotics",
   "back": "Snore-promazine (highly sedating)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 50,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "Fluphenazine",
  "heading": "Flu-phenazine (knocks you out, lasts a few weeks)",
  "expansion": "First-generation antipsychotic wordplay/fact",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "fluphenazine",
  "card": {
   "mode": "recall",
   "front": "Fluphenazine",
   "clue": "Antipsychotics",
   "back": "Flu-phenazine (knocks you out, lasts a few weeks)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 51,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "-Apines",
  "heading": "“Apines” (↑ Sedation, ↑ Wt Gain)",
  "expansion": "Olanzapine (Obesity); Quetiapine (sedating for “quiet time”); Clozapine (watch agranulocytosis cloz-ely); S-N-apine (↑ serotonin + ↑ norepinephrine)",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "apines",
  "card": {
   "mode": "recall",
   "front": "-Apines",
   "clue": "Antipsychotics",
   "back": "“Apines” (↑ Sedation, ↑ Wt Gain)",
   "points": [
    "Olanzapine (Obesity)",
    "Quetiapine (sedating for “quiet time”)",
    "Clozapine (watch agranulocytosis cloz-ely)",
    "S-N-apine (↑ serotonin + ↑ norepinephrine)"
   ],
   "note": ""
  }
 },
 {
  "id": 52,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "-Idones",
  "heading": "“Idones” (↑ EPS, ↓ Wt Gain)",
  "expansion": "Rise-pair-idone (↓ sedation, gynecomastia); Zip-rasidone (zippy car for electro-car-diogram); Low-rasidone (bipolar depression); High-low-peridone (orthostatic hypoTN)",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "idones",
  "card": {
   "mode": "recall",
   "front": "-Idones",
   "clue": "Antipsychotics",
   "back": "“Idones” (↑ EPS, ↓ Wt Gain)",
   "points": [
    "Rise-pair-idone (↓ sedation, gynecomastia)",
    "Zip-rasidone (zippy car for electro-car-diogram)",
    "Low-rasidone (bipolar depression)",
    "High-low-peridone (orthostatic hypoTN)"
   ],
   "note": ""
  }
 },
 {
  "id": 53,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "Aripiprazole",
  "heading": "Light & airy-piprazole (30% blockade, wt neutral, ↓ depression)",
  "expansion": "Partial agonist antipsychotic",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "aripiprazole",
  "card": {
   "mode": "recall",
   "front": "Aripiprazole",
   "clue": "Antipsychotics",
   "back": "Light & airy-piprazole (30% blockade, wt neutral, ↓ depression)",
   "points": [
    "Partial agonist antipsychotic"
   ],
   "note": ""
  }
 },
 {
  "id": 54,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "Brexpiprazole",
  "heading": "Bricks-piprazole (heavier 50% blockade)",
  "expansion": "Partial agonist antipsychotic",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "brexpiprazole",
  "card": {
   "mode": "recall",
   "front": "Brexpiprazole",
   "clue": "Antipsychotics",
   "back": "Bricks-piprazole (heavier 50% blockade)",
   "points": [
    "Partial agonist antipsychotic"
   ],
   "note": ""
  }
 },
 {
  "id": 55,
  "sourcePage": 1,
  "category": "Antipsychotics",
  "entry": "Cariprazine",
  "heading": "Cariprazine (bipolar depression)",
  "expansion": "Partial agonist antipsychotic",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "cariprazine",
  "card": {
   "mode": "recall",
   "front": "Cariprazine",
   "clue": "Antipsychotics",
   "back": "Cariprazine (bipolar depression)",
   "points": [
    "Partial agonist antipsychotic"
   ],
   "note": ""
  }
 },
 {
  "id": 56,
  "sourcePage": 1,
  "category": "Injectable antipsychotics",
  "entry": "CHAOZ",
  "heading": "“Into the CHAOZ flew an IM!”",
  "expansion": "Chlorpromazine; Haloperidol; Aripiprazole; Olanzapine; Ziprasidone; Fluphenazine",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "chaoz",
  "card": {
   "mode": "expand",
   "front": "CHAOZ",
   "clue": "Injectable (IM) antipsychotics",
   "back": "“Into the CHAOZ flew an IM!”",
   "points": [
    "Chlorpromazine",
    "Haloperidol",
    "Aripiprazole",
    "Olanzapine",
    "Ziprasidone",
    "Fluphenazine"
   ],
   "note": ""
  }
 },
 {
  "id": 57,
  "sourcePage": 1,
  "category": "Injectable antipsychotics",
  "entry": "OPRAH",
  "heading": "“OPRAH flew through a long acting career”",
  "expansion": "Olanzapine; Paliperidone; Risperidone; Aripiprazole; Haloperidol; Fluphenazine",
  "auditStatus": "Verified against original PDF page 1 image; source wording preserved",
  "deduplicationKey": "oprah",
  "card": {
   "mode": "expand",
   "front": "OPRAH",
   "clue": "Long-acting injectable antipsychotics",
   "back": "“OPRAH flew through a long acting career”",
   "points": [
    "Olanzapine",
    "Paliperidone",
    "Risperidone",
    "Aripiprazole",
    "Haloperidol",
    "Fluphenazine"
   ],
   "note": ""
  }
 },
 {
  "id": 58,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "LITHIUM SFX",
  "heading": "L — Low therapeutic index; I — Intestinal upset; T — Teratogenicity; H — Hypothyroidism; I — Interactions; U — Urination; M — Muscle weakness; S — Skin; F — Fatigue; X — Xtra pounds (weight gain)",
  "expansion": "Lithium adverse effects; target level ≈ 1",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "lithiumsfx",
  "card": {
   "mode": "expand",
   "front": "LITHIUM SFX",
   "clue": "Lithium adverse effects",
   "back": "",
   "points": [
    "L — Low therapeutic index",
    "I — Intestinal upset",
    "T — Teratogenicity",
    "H — Hypothyroidism",
    "I — Interactions",
    "U — Urination",
    "M — Muscle weakness",
    "S — Skin",
    "F — Fatigue",
    "X — Xtra pounds (weight gain)"
   ],
   "note": "Target level ≈ 1"
  }
 },
 {
  "id": 59,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "VALPROIC SFX",
  "heading": "V — Vomiting; A — Alopecia; L — Liver damage; P — Pancreatitis; R — Rebound seizures; O — Ovarian cysts; I — Interactions; C — CBC abnormalities; S — Spina bifida; F — Fatigue; X — Xtra pounds (weight gain)",
  "expansion": "Valproate adverse effects; target dose note: 20 mg/kg/day (wt in lbs × 10); target level ≈ 100",
  "auditStatus": "Visually verified against PDF page 2; dose note transcribed as printed: 20 mg/kg/day (wt in lbs × 10)",
  "deduplicationKey": "valproicsfx",
  "card": {
   "mode": "expand",
   "front": "VALPROIC SFX",
   "clue": "Valproate adverse effects",
   "back": "",
   "points": [
    "V — Vomiting",
    "A — Alopecia",
    "L — Liver damage",
    "P — Pancreatitis",
    "R — Rebound seizures",
    "O — Ovarian cysts",
    "I — Interactions",
    "C — CBC abnormalities",
    "S — Spina bifida",
    "F — Fatigue",
    "X — Xtra pounds (weight gain)"
   ],
   "note": "Target dose note: 20 mg/kg/day (wt in lbs × 10); target level ≈ 100"
  }
 },
 {
  "id": 60,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "CBZ",
  "heading": "Cranial nerve pain (trigeminal neuralgia); Bipolar disorder; seiZures",
  "expansion": "Carbamazepine indications",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "cbz",
  "card": {
   "mode": "expand",
   "front": "CBZ",
   "clue": "Carbamazepine indications",
   "back": "",
   "points": [
    "Cranial nerve pain (trigeminal neuralgia)",
    "Bipolar disorder",
    "seiZures"
   ],
   "note": ""
  }
 },
 {
  "id": 61,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "CARB SFX",
  "heading": "C — CBC abnormalities; A — Adjustments; R — Rash; B — Baby (neural tube defects); Sodium abnormalities; Fatigue; Xtra pounds (weight gain)",
  "expansion": "Carbamazepine adverse effects; target level ≈ 10",
  "auditStatus": "Visually verified against PDF page 2; acronym expansion is incomplete/irregular in the source, preserve as printed",
  "deduplicationKey": "carbsfx",
  "card": {
   "mode": "expand",
   "front": "CARB SFX",
   "clue": "Carbamazepine adverse effects",
   "back": "",
   "points": [
    "C — CBC abnormalities",
    "A — Adjustments",
    "R — Rash",
    "B — Baby (neural tube defects)",
    "Sodium abnormalities",
    "Fatigue",
    "Xtra pounds (weight gain)"
   ],
   "note": "Target level ≈ 10"
  }
 },
 {
  "id": 62,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "less like a lion and more like a lamb",
  "heading": "less like a lion and more like a lamb",
  "expansion": "Lamotrigine for bipolar depression",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "lesslikealionandmorelikealamb",
  "card": {
   "mode": "recall",
   "front": "Lamotrigine for bipolar depression",
   "clue": "Mood stabilizers",
   "back": "less like a lion and more like a lamb",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 63,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "Lamot-itch-gine",
  "heading": "Lamot-itch-gine",
  "expansion": "itchy rashes (10%), SJS (1%)",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "lamotitchgine",
  "card": {
   "mode": "recall",
   "front": "Lamotrigine: rash",
   "clue": "Mood stabilizers",
   "back": "Lamot-itch-gine",
   "points": [
    "itchy rashes (10%), SJS (1%)"
   ],
   "note": ""
  }
 },
 {
  "id": 64,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "Val-hal-la",
  "heading": "Val-hal-la",
  "expansion": "If using val-proate, half-dose of la-motrigine",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "valhalla",
  "card": {
   "mode": "recall",
   "front": "Valproate + lamotrigine",
   "clue": "Mood stabilizers",
   "back": "Val-hal-la",
   "points": [
    "If using val-proate, half-dose of la-motrigine"
   ],
   "note": ""
  }
 },
 {
  "id": 65,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "Dope-iramate",
  "heading": "Dope-iramate",
  "expansion": "weight loss, cognitive dulling",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "dopeiramate",
  "card": {
   "mode": "recall",
   "front": "Topiramate",
   "clue": "Mood stabilizers",
   "back": "Dope-iramate",
   "points": [
    "weight loss, cognitive dulling"
   ],
   "note": ""
  }
 },
 {
  "id": 66,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "Gaba-PEN-tin",
  "heading": "Gaba-PEN-tin",
  "expansion": "↓ anxiety",
  "auditStatus": "Visually verified against PDF page 2; repeated motif retained with this page reference",
  "deduplicationKey": "gabapentin",
  "card": {
   "mode": "recall",
   "front": "Gabapentin (mood stabilizers)",
   "clue": "Mood stabilizers",
   "back": "Gaba-PEN-tin",
   "points": [
    "↓ anxiety"
   ],
   "note": ""
  }
 },
 {
  "id": 67,
  "sourcePage": 2,
  "category": "Mood stabilizers",
  "entry": "Oxcarbazepine",
  "heading": "maybe mood stabilizer",
  "expansion": "“maybe” mood stabilizer",
  "auditStatus": "Visually verified against PDF page 2; source explicitly says “maybe” mood stabilizer",
  "deduplicationKey": "oxcarbazepine",
  "card": {
   "mode": "recall",
   "front": "Oxcarbazepine",
   "clue": "Mood stabilizers",
   "back": "“maybe” mood stabilizer",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 68,
  "sourcePage": 2,
  "category": "Bipolar disorder",
  "entry": "Antimanic = All of them",
  "heading": "Antimanic = All of them",
  "expansion": "All listed antipsychotics are described as antimanic",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "antimanicallofthem",
  "card": {
   "mode": "recall",
   "front": "Which antipsychotics are antimanic?",
   "clue": "Bipolar disorder",
   "back": "Antimanic = All of them",
   "points": [
    "All listed antipsychotics are described as antimanic"
   ],
   "note": ""
  }
 },
 {
  "id": 69,
  "sourcePage": 2,
  "category": "Bipolar disorder",
  "entry": "Carries quiet, low, and old",
  "heading": "Antidepressivo = Carries quiet, low, and old",
  "expansion": "Cariprazine; Quetiapine; Lurasidone; Olanzapine",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "carriesquietlowandold",
  "card": {
   "mode": "recall",
   "front": "Antipsychotics for bipolar depression",
   "clue": "Bipolar disorder",
   "back": "Carries quiet, low, and old",
   "points": [
    "Cariprazine",
    "Quetiapine",
    "Lurasidone",
    "Olanzapine"
   ],
   "note": "Printed as “Antidepressivo = Carries quiet, low, and old”"
  }
 },
 {
  "id": 70,
  "sourcePage": 2,
  "category": "Benzodiazepines",
  "entry": "TOM",
  "heading": "T — Triazolam; O — Oxazepam; M — Midazolam",
  "expansion": "Short-acting benzodiazepines",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "tom",
  "card": {
   "mode": "expand",
   "front": "TOM",
   "clue": "Short-acting benzodiazepines",
   "back": "",
   "points": [
    "T — Triazolam",
    "O — Oxazepam",
    "M — Midazolam"
   ],
   "note": ""
  }
 },
 {
  "id": 71,
  "sourcePage": 2,
  "category": "Benzodiazepines",
  "entry": "Lure a CAT",
  "heading": "Lor-azepam; Clonazepam; Alprazolam; Temazepam",
  "expansion": "Intermediate-acting benzodiazepines",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "lureacat",
  "card": {
   "mode": "expand",
   "front": "Lure a CAT",
   "clue": "Intermediate-acting benzodiazepines",
   "back": "",
   "points": [
    "Lor-azepam",
    "Clonazepam",
    "Alprazolam",
    "Temazepam"
   ],
   "note": ""
  }
 },
 {
  "id": 72,
  "sourcePage": 2,
  "category": "Benzodiazepines",
  "entry": "Works for días",
  "heading": "Chlor-diaz-epoxide; Diaz-epam",
  "expansion": "Long-acting benzodiazepines; note: “OK w/ liver dysfx (Outside The Liver)”",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "worksfordas",
  "card": {
   "mode": "expand",
   "front": "Works for días",
   "clue": "Long-acting benzodiazepines",
   "back": "",
   "points": [
    "Chlor-diaz-epoxide",
    "Diaz-epam"
   ],
   "note": "Note: “OK w/ liver dysfx (Outside The Liver)”"
  }
 },
 {
  "id": 73,
  "sourcePage": 2,
  "category": "Other anxiolytics",
  "entry": "Bus-pirone",
  "heading": "missing the bus",
  "expansion": "GAD",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "buspirone",
  "card": {
   "mode": "recall",
   "front": "Buspirone",
   "clue": "Other anxiolytics",
   "back": "Bus-pirone (missing the bus)",
   "points": [
    "GAD"
   ],
   "note": ""
  }
 },
 {
  "id": 74,
  "sourcePage": 2,
  "category": "Other anxiolytics",
  "entry": "Gaba-PEN-tin",
  "heading": "Pain, Epilepsy, Nervous",
  "expansion": "Pregabalin association also mentioned",
  "auditStatus": "Visually verified against PDF page 2; repeated motif retained with this page reference",
  "deduplicationKey": "gabapentin",
  "card": {
   "mode": "recall",
   "front": "Gabapentin (anxiolytic)",
   "clue": "Other anxiolytics",
   "back": "Gaba-PEN-tin",
   "points": [
    "Pain",
    "Epilepsy",
    "Nervous"
   ],
   "note": "Pregabalin association also mentioned"
  }
 },
 {
  "id": 75,
  "sourcePage": 2,
  "category": "Other anxiolytics",
  "entry": "Pregaba-lean",
  "heading": "faster lean-er gabapentin",
  "expansion": "Pregabalin association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "pregabalean",
  "card": {
   "mode": "recall",
   "front": "Pregabalin",
   "clue": "Other anxiolytics",
   "back": "Pregaba-lean",
   "points": [
    "faster lean-er gabapentin"
   ],
   "note": ""
  }
 },
 {
  "id": 76,
  "sourcePage": 2,
  "category": "Other anxiolytics",
  "entry": "Pro-ban-it-all",
  "heading": "perform anx, bans all β",
  "expansion": "Propranolol / beta-blocker association",
  "auditStatus": "Visually verified against PDF page 2; exact intended expansion remains uncertain, preserve source wording",
  "deduplicationKey": "probanitall",
  "card": {
   "mode": "recall",
   "front": "Propranolol",
   "clue": "Other anxiolytics",
   "back": "Pro-ban-it-all",
   "points": [
    "perform anx, bans all β"
   ],
   "note": ""
  }
 },
 {
  "id": 77,
  "sourcePage": 2,
  "category": "Other anxiolytics",
  "entry": "Pr-a-zos-in",
  "heading": "α-1 inhibitor, ↓ nightmares",
  "expansion": "Prazosin association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "prazosin",
  "card": {
   "mode": "recall",
   "front": "Prazosin",
   "clue": "Other anxiolytics",
   "back": "Pr-a-zos-in",
   "points": [
    "α-1 inhibitor, ↓ nightmares"
   ],
   "note": ""
  }
 },
 {
  "id": 78,
  "sourcePage": 2,
  "category": "Antihistamines",
  "entry": "Diphen-H₁-dramine",
  "heading": "Diphen-H₁-dramine",
  "expansion": "+++ anticholinergic",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "diphenhdramine",
  "card": {
   "mode": "recall",
   "front": "Diphenhydramine",
   "clue": "Antihistamines",
   "back": "Diphen-H₁-dramine",
   "points": [
    "+++ anticholinergic"
   ],
   "note": ""
  }
 },
 {
  "id": 79,
  "sourcePage": 2,
  "category": "Antihistamines",
  "entry": "H₁-drowsy-zine",
  "heading": "H₁-drowsy-zine",
  "expansion": "+ anticholinergic",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "hdrowsyzine",
  "card": {
   "mode": "recall",
   "front": "Hydroxyzine",
   "clue": "Antihistamines",
   "back": "H₁-drowsy-zine",
   "points": [
    "+ anticholinergic"
   ],
   "note": ""
  }
 },
 {
  "id": 80,
  "sourcePage": 2,
  "category": "Antihistamines",
  "entry": "Doxylamine",
  "heading": "Doxylamine",
  "expansion": "++ anticholinergic",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "doxylamine",
  "card": {
   "mode": "recall",
   "front": "Doxylamine",
   "clue": "Antihistamines",
   "back": "",
   "points": [
    "++ anticholinergic"
   ],
   "note": ""
  }
 },
 {
  "id": 81,
  "sourcePage": 2,
  "category": "Hypnotics",
  "entry": "Z-drug half-life is alphabetical",
  "heading": "Zaleplon — 4 hours; Zolpidem — 6 hours; Zopiclone — 8 hours",
  "expansion": "Z-drug half-lives",
  "auditStatus": "Visually verified against PDF page 2; values preserved as printed, not independently clinically validated",
  "deduplicationKey": "zdrughalflifeisalphabetical",
  "card": {
   "mode": "expand",
   "front": "Z-drug half-life is alphabetical",
   "clue": "Z-drug half-lives",
   "back": "",
   "points": [
    "Zaleplon — 4 hours",
    "Zolpidem — 6 hours",
    "Zopiclone — 8 hours"
   ],
   "note": ""
  }
 },
 {
  "id": 82,
  "sourcePage": 2,
  "category": "Hypnotics",
  "entry": "Soothe-orexant",
  "heading": "Soothe-orexant",
  "expansion": "orexin antagonist",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "sootheorexant",
  "card": {
   "mode": "recall",
   "front": "Orexin antagonist (hypnotic)",
   "clue": "Hypnotics",
   "back": "Soothe-orexant",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 83,
  "sourcePage": 2,
  "category": "Hypnotics",
  "entry": "Mela-turn-in",
  "heading": "turn in for the night",
  "expansion": "Melatonin association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "melaturnin",
  "card": {
   "mode": "recall",
   "front": "Melatonin",
   "clue": "Hypnotics",
   "back": "Mela-turn-in",
   "points": [
    "turn in for the night"
   ],
   "note": ""
  }
 },
 {
  "id": 84,
  "sourcePage": 2,
  "category": "Stimulants",
  "entry": "RACING",
  "heading": "R — Restlessness; A — Appetite suppression; C — Cardiovascular effects; I — Insomnia; N — Narcotic potential; G — Growth restriction",
  "expansion": "Stimulant side effects",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "racing",
  "card": {
   "mode": "expand",
   "front": "RACING",
   "clue": "Stimulant side effects",
   "back": "",
   "points": [
    "R — Restlessness",
    "A — Appetite suppression",
    "C — Cardiovascular effects",
    "I — Insomnia",
    "N — Narcotic potential",
    "G — Growth restriction"
   ],
   "note": ""
  }
 },
 {
  "id": 85,
  "sourcePage": 2,
  "category": "Stimulants",
  "entry": "Methylphe-N-i-DA-te",
  "heading": "Methylphe-N-i-DA-te",
  "expansion": "NE + DA reuptake inhibitor; “Weaker”",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "methylphenidate",
  "card": {
   "mode": "recall",
   "front": "Methylphenidate",
   "clue": "Stimulants",
   "back": "Methylphe-N-i-DA-te",
   "points": [
    "NE + DA reuptake inhibitor",
    "“Weaker”"
   ],
   "note": ""
  }
 },
 {
  "id": 86,
  "sourcePage": 2,
  "category": "Stimulants",
  "entry": "Amp-phetamines",
  "heading": "Amp-phetamines",
  "expansion": "NE + DA releasing agent; “Stronger”",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "ampphetamines",
  "card": {
   "mode": "recall",
   "front": "Amphetamines",
   "clue": "Stimulants",
   "back": "Amp-phetamines",
   "points": [
    "NE + DA releasing agent",
    "“Stronger”"
   ],
   "note": ""
  }
 },
 {
  "id": 87,
  "sourcePage": 2,
  "category": "Non-stimulants",
  "entry": "Atom-oxetine",
  "heading": "NRI, smaller effects",
  "expansion": "Atomoxetine association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "atomoxetine",
  "card": {
   "mode": "recall",
   "front": "Atomoxetine",
   "clue": "Non-stimulants",
   "back": "Atom-oxetine",
   "points": [
    "NRI, smaller effects"
   ],
   "note": ""
  }
 },
 {
  "id": 88,
  "sourcePage": 2,
  "category": "Non-stimulants",
  "entry": "Cl-awn-idine and gu-awn-facine",
  "heading": "make you yawn and put weight on",
  "expansion": "Clonidine and guanfacine association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "clawnidineandguawnfacine",
  "card": {
   "mode": "recall",
   "front": "Clonidine and guanfacine",
   "clue": "Non-stimulants",
   "back": "Cl-awn-idine and gu-awn-facine",
   "points": [
    "make you yawn and put weight on"
   ],
   "note": ""
  }
 },
 {
  "id": 89,
  "sourcePage": 2,
  "category": "Non-stimulants",
  "entry": "mo’ time for da final",
  "heading": "mo’ time for da final",
  "expansion": "Modafinil association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "motimefordafinal",
  "card": {
   "mode": "recall",
   "front": "Modafinil",
   "clue": "Non-stimulants",
   "back": "mo’ time for da final",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 90,
  "sourcePage": 2,
  "category": "Opioids",
  "entry": "Low-deine",
  "heading": "Low-deine",
  "expansion": "Low-potency opioid association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "lowdeine",
  "card": {
   "mode": "recall",
   "front": "Codeine",
   "clue": "Opioids",
   "back": "Low-deine",
   "points": [
    "Low-potency opioid"
   ],
   "note": ""
  }
 },
 {
  "id": 91,
  "sourcePage": 2,
  "category": "Opioids",
  "entry": "tram it all in = multiple NTs",
  "heading": "tram it all in = multiple NTs",
  "expansion": "Tramadol association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "tramitallinmultiplents",
  "card": {
   "mode": "recall",
   "front": "Tramadol",
   "clue": "Opioids",
   "back": "tram it all in = multiple NTs",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 92,
  "sourcePage": 2,
  "category": "Opioids",
  "entry": "Me-pair-idine",
  "heading": "pairs with other NTs",
  "expansion": "Meperidine association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "mepairidine",
  "card": {
   "mode": "recall",
   "front": "Meperidine",
   "clue": "Opioids",
   "back": "Me-pair-idine",
   "points": [
    "pairs with other NTs"
   ],
   "note": ""
  }
 },
 {
  "id": 93,
  "sourcePage": 2,
  "category": "Opioids",
  "entry": "Mighty Morphone Power Rangers",
  "heading": "Mighty Morphone Power Rangers",
  "expansion": "Hydromorphone association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "mightymorphonepowerrangers",
  "card": {
   "mode": "recall",
   "front": "Hydromorphone",
   "clue": "Opioids",
   "back": "Mighty Morphone Power Rangers",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 94,
  "sourcePage": 2,
  "category": "Opioids",
  "entry": "Vent-any-l (you’ll need a vent-ilator)",
  "heading": "Vent-any-l (you’ll need a vent-ilator)",
  "expansion": "Fentanyl association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "ventanylyoullneedaventilator",
  "card": {
   "mode": "recall",
   "front": "Fentanyl",
   "clue": "Opioids",
   "back": "Vent-any-l (you’ll need a vent-ilator)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 95,
  "sourcePage": 2,
  "category": "Non-opioid analgesics",
  "entry": "Nephrons/Stomach Are Incidentally Damaged",
  "heading": "Nephrons/Stomach Are Incidentally Damaged",
  "expansion": "NSAID association; sheet notes ↓ COX-1 (stomach) and COX-2 (pain)",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "nephronsstomachareincidentallydamaged",
  "card": {
   "mode": "recall",
   "front": "NSAIDs",
   "clue": "Non-opioid analgesics",
   "back": "Nephrons/Stomach Are Incidentally Damaged",
   "points": [],
   "note": "Sheet notes ↓ COX-1 (stomach) and COX-2 (pain)"
  }
 },
 {
  "id": 96,
  "sourcePage": 2,
  "category": "Non-opioid analgesics",
  "entry": "Select-coxib",
  "heading": "select-ive for COX-2",
  "expansion": "COX-2 association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "selectcoxib",
  "card": {
   "mode": "recall",
   "front": "COX-2 inhibitors",
   "clue": "Non-opioid analgesics",
   "back": "Select-coxib",
   "points": [
    "select-ive for COX-2"
   ],
   "note": ""
  }
 },
 {
  "id": 97,
  "sourcePage": 2,
  "category": "Non-opioid analgesics",
  "entry": "Ass-pair-en",
  "heading": "an ass to a pair of en-zymes",
  "expansion": "Aspirin association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "asspairen",
  "card": {
   "mode": "recall",
   "front": "Aspirin",
   "clue": "Non-opioid analgesics",
   "back": "Ass-pair-en",
   "points": [
    "an ass to a pair of en-zymes"
   ],
   "note": ""
  }
 },
 {
  "id": 98,
  "sourcePage": 2,
  "category": "Non-opioid analgesics",
  "entry": "Have acet",
  "heading": "Have acet",
  "expansion": "Acetaminophen / liver toxicity; overdose → N-acetylcysteine",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "haveacet",
  "card": {
   "mode": "recall",
   "front": "Acetaminophen",
   "clue": "Non-opioid analgesics",
   "back": "Have acet",
   "points": [
    "liver toxicity",
    "overdose → N-acetylcysteine"
   ],
   "note": ""
  }
 },
 {
  "id": 99,
  "sourcePage": 2,
  "category": "Antidementia",
  "entry": "one and done-pezil",
  "heading": "one and done-pezil = once daily",
  "expansion": "Donepezil association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "oneanddonepezil",
  "card": {
   "mode": "recall",
   "front": "Donepezil",
   "clue": "Antidementia",
   "back": "one and done-pezil = once daily",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 100,
  "sourcePage": 2,
  "category": "Antidementia",
  "entry": "River-stigmine",
  "heading": "fast like a river",
  "expansion": "Rivastigmine association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "riverstigmine",
  "card": {
   "mode": "recall",
   "front": "Rivastigmine",
   "clue": "Antidementia",
   "back": "River-stigmine",
   "points": [
    "fast like a river"
   ],
   "note": ""
  }
 },
 {
  "id": 101,
  "sourcePage": 2,
  "category": "Antidementia",
  "entry": "Mem-antine",
  "heading": "hold onto mem-ories",
  "expansion": "Memantine association",
  "auditStatus": "Verified against original PDF page 2 image; source wording preserved",
  "deduplicationKey": "memantine",
  "card": {
   "mode": "recall",
   "front": "Memantine",
   "clue": "Antidementia",
   "back": "Mem-antine",
   "points": [
    "hold onto mem-ories"
   ],
   "note": ""
  }
 },
 {
  "id": 102,
  "sourcePage": 3,
  "category": "Toxic states",
  "entry": "SHIVERS",
  "heading": "Shifts & SHIVERS",
  "expansion": "S — Shits (diarrhea); S — Shivering; H — Hyperreflexia; I — Increased temperature; V — Vital sign instability; E — Encephalopathy; R — Restlessness; S — Sweating",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "shivers",
  "card": {
   "mode": "expand",
   "front": "SHIVERS",
   "clue": "Toxic states",
   "back": "",
   "points": [
    "S — Shits (diarrhea)",
    "S — Shivering",
    "H — Hyperreflexia",
    "I — Increased temperature",
    "V — Vital sign instability",
    "E — Encephalopathy",
    "R — Restlessness",
    "S — Sweating"
   ],
   "note": "Printed as “Shifts & SHIVERS”"
  }
 },
 {
  "id": 103,
  "sourcePage": 3,
  "category": "Toxic states",
  "entry": "FEVER",
  "heading": "FEVER",
  "expansion": "F — Fever; E — Encephalopathy; V — Vital sign instability; E — Elevated WBC and CPK; R — Rigidity",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "fever",
  "card": {
   "mode": "expand",
   "front": "FEVER",
   "clue": "Toxic states",
   "back": "",
   "points": [
    "F — Fever",
    "E — Encephalopathy",
    "V — Vital sign instability",
    "E — Elevated WBC and CPK",
    "R — Rigidity"
   ],
   "note": ""
  }
 },
 {
  "id": 104,
  "sourcePage": 3,
  "category": "Toxic states",
  "entry": "Dan the Bro with dance FEVER",
  "heading": "Dan — Dantrolene; Bro — Bromocriptine",
  "expansion": "NMS treatment association",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "danthebrowithdancefever",
  "card": {
   "mode": "recall",
   "front": "NMS treatment",
   "clue": "Toxic states",
   "back": "Dan the Bro with dance FEVER",
   "points": [
    "Dan — Dantrolene",
    "Bro — Bromocriptine"
   ],
   "note": ""
  }
 },
 {
  "id": 105,
  "sourcePage": 3,
  "category": "Toxic states",
  "entry": "DTS are HELL",
  "heading": "DTS are HELL",
  "expansion": "D — Delirium; T — Tremor; S — Seizures; H — Hallucinations; E — ESR ↑; L — Leukocytosis; L — Liver function tests ↑",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "dtsarehell",
  "card": {
   "mode": "expand",
   "front": "DTS are HELL",
   "clue": "Toxic states",
   "back": "",
   "points": [
    "D — Delirium",
    "T — Tremor",
    "S — Seizures",
    "H — Hallucinations",
    "E — ESR ↑",
    "L — Leukocytosis",
    "L — Liver function tests ↑"
   ],
   "note": ""
  }
 },
 {
  "id": 106,
  "sourcePage": 3,
  "category": "EPS",
  "entry": "AD-A-P-T",
  "heading": "AD-A-P-T",
  "expansion": "Acute Dystonia (hours); Akathisia (days); Parkinsonism (weeks); Tardive Dyskinesia (years)",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "adapt",
  "card": {
   "mode": "expand",
   "front": "AD-A-P-T",
   "clue": "EPS",
   "back": "",
   "points": [
    "Acute Dystonia (hours)",
    "Akathisia (days)",
    "Parkinsonism (weeks)",
    "Tardive Dyskinesia (years)"
   ],
   "note": ""
  }
 },
 {
  "id": 107,
  "sourcePage": 3,
  "category": "Toxic states",
  "entry": "bi-car runs over tricycle",
  "heading": "Sodium bicarbonate — “bi-car runs over tricycle”",
  "expansion": "TCA overdose / wide QRS association",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "bicarrunsovertricycle",
  "card": {
   "mode": "recall",
   "front": "TCA overdose / wide QRS",
   "clue": "Toxic states",
   "back": "bi-car runs over tricycle",
   "points": [
    "Sodium bicarbonate"
   ],
   "note": ""
  }
 },
 {
  "id": 108,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "Proposing to Tyra Mine on Maui over wines and cheeses",
  "heading": "Proposing to Tyra Mine on Maui over wines and cheeses",
  "expansion": "High blood pressure / hypertensive crisis association",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "proposingtotyramineonmauioverwinesandcheeses",
  "card": {
   "mode": "recall",
   "front": "High blood pressure / hypertensive crisis",
   "clue": "Drug interactions",
   "back": "Proposing to Tyra Mine on Maui over wines and cheeses",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 109,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "brings you out of a-den-osine",
  "heading": "Caffeine (brings you out of a-den-osine)",
  "expansion": "Caffeine",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "bringsyououtofadenosine",
  "card": {
   "mode": "recall",
   "front": "Caffeine",
   "clue": "Recreational substances",
   "back": "brings you out of a-den-osine",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 110,
  "sourcePage": 3,
  "category": "Smoking cessation",
  "entry": "Very nic-clean",
  "heading": "Very-nic-clean (clean from nic-otine)",
  "expansion": "Smoking cessation",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "verynicclean",
  "card": {
   "mode": "recall",
   "front": "Varenicline",
   "clue": "Smoking cessation",
   "back": "Very-nic-clean (clean from nic-otine)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 111,
  "sourcePage": 3,
  "category": "Smoking cessation",
  "entry": "Nico-team replacement",
  "heading": "Nico-team replacement (2+ forms)",
  "expansion": "Nicotine replacement",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "nicoteamreplacement",
  "card": {
   "mode": "recall",
   "front": "Nicotine replacement",
   "clue": "Smoking cessation",
   "back": "Nico-team replacement (2+ forms)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 112,
  "sourcePage": 3,
  "category": "Smoking cessation",
  "entry": "remember budane lighter",
  "heading": "Bupropion (remember budane lighter)",
  "expansion": "Smoking cessation",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "rememberbudanelighter",
  "card": {
   "mode": "recall",
   "front": "Bupropion for smoking cessation",
   "clue": "Smoking cessation",
   "back": "remember budane lighter",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 113,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "XTC = Oxytocin, Bruxism",
  "heading": "XTC = Oxytocin, Bruxism",
  "expansion": "MDMA/ecstasy association",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "xtcoxytocinbruxism",
  "card": {
   "mode": "recall",
   "front": "MDMA / ecstasy",
   "clue": "Recreational substances",
   "back": "XTC = Oxytocin, Bruxism",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 114,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "Stronger Ritalin",
  "heading": "Stronger Ritalin",
  "expansion": "Cocaine association",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "strongerritalin",
  "card": {
   "mode": "recall",
   "front": "Cocaine",
   "clue": "Recreational substances",
   "back": "Stronger Ritalin",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 115,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "Cocaine constricts coronaries",
  "heading": "Cocaine constricts coronaries",
  "expansion": "Cocaine cardiovascular association",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "cocaineconstrictscoronaries",
  "card": {
   "mode": "recall",
   "front": "Cocaine: cardiovascular effect",
   "clue": "Recreational substances",
   "back": "Cocaine constricts coronaries",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 116,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "Stronger Adderall",
  "heading": "\"Stronger Adderall\"",
  "expansion": "Methamphetamine",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "strongeradderall",
  "card": {
   "mode": "recall",
   "front": "Methamphetamine",
   "clue": "Recreational substances",
   "back": "Stronger Adderall",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 117,
  "sourcePage": 3,
  "category": "Alcohol use disorder",
  "entry": "removes the carrot",
  "heading": "Naltrexone (\"removes the carrot\" = best!)",
  "expansion": "Naltrexone for alcohol use disorder",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "removesthecarrot",
  "card": {
   "mode": "recall",
   "front": "Naltrexone for alcohol use disorder",
   "clue": "Alcohol use disorder",
   "back": "“removes the carrot” = best!",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 118,
  "sourcePage": 3,
  "category": "Alcohol use disorder",
  "entry": "introduces a stick",
  "heading": "Disulfiram (\"introduces a stick\" = not as good)",
  "expansion": "Disulfiram for alcohol use disorder",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "introducesastick",
  "card": {
   "mode": "recall",
   "front": "Disulfiram for alcohol use disorder",
   "clue": "Alcohol use disorder",
   "back": "“introduces a stick” = not as good",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 119,
  "sourcePage": 3,
  "category": "Alcohol use disorder",
  "entry": "relaxing like camping",
  "heading": "A-cam-prosate (relaxing like camping)",
  "expansion": "Acamprosate for alcohol use disorder",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "relaxinglikecamping",
  "card": {
   "mode": "recall",
   "front": "Acamprosate for alcohol use disorder",
   "clue": "Alcohol use disorder",
   "back": "A-cam-prosate (relaxing like camping)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 120,
  "sourcePage": 3,
  "category": "Benzodiazepine use disorder",
  "entry": "Break-up rule: 1 mo to quit / 1 yr on a benzo",
  "heading": "Break-up rule: 1 mo to quit / 1 yr on a benzo",
  "expansion": "Benzodiazepine use disorder",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "breakuprule1motoquit1yronabenzo",
  "card": {
   "mode": "recall",
   "front": "Benzodiazepine use disorder: how fast to taper?",
   "clue": "Benzodiazepine use disorder",
   "back": "Break-up rule: 1 mo to quit / 1 yr on a benzo",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 121,
  "sourcePage": 3,
  "category": "Opioid use disorder",
  "entry": "Nal-blocks-one",
  "heading": "Nal-blocks-one (OD rescue med)",
  "expansion": "Naloxone",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "nalblocksone",
  "card": {
   "mode": "recall",
   "front": "Naloxone",
   "clue": "Opioid use disorder",
   "back": "Nal-blocks-one (OD rescue med)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 122,
  "sourcePage": 3,
  "category": "Opioid use disorder",
  "entry": "Meth-ad-one",
  "heading": "Meth-ad-one (half-life of 1 day)",
  "expansion": "Methadone",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "methadone",
  "card": {
   "mode": "recall",
   "front": "Methadone",
   "clue": "Opioid use disorder",
   "back": "Meth-ad-one (half-life of 1 day)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 123,
  "sourcePage": 3,
  "category": "Opioid use disorder",
  "entry": "Bup-renorphine boops the morphine",
  "heading": "Bup-renorphine boops the morphine, partial agonist",
  "expansion": "Buprenorphine",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "buprenorphineboopsthemorphine",
  "card": {
   "mode": "recall",
   "front": "Buprenorphine",
   "clue": "Opioid use disorder",
   "back": "Bup-renorphine boops the morphine",
   "points": [
    "partial agonist"
   ],
   "note": ""
  }
 },
 {
  "id": 124,
  "sourcePage": 3,
  "category": "Opioid use disorder",
  "entry": "Nal-trex-one",
  "heading": "Nal-trex-one (long trek of getting sober)",
  "expansion": "Naltrexone",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "naltrexone",
  "card": {
   "mode": "recall",
   "front": "Naltrexone for opioid use disorder",
   "clue": "Opioid use disorder",
   "back": "Nal-trex-one (long trek of getting sober)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 125,
  "sourcePage": 3,
  "category": "Hallucinogens",
  "entry": "Lasts a Semi-Day",
  "heading": "LSD (Lasts a Semi-Day = long half-life)",
  "expansion": "LSD",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "lastsasemiday",
  "card": {
   "mode": "recall",
   "front": "LSD",
   "clue": "Hallucinogens",
   "back": "Lasts a Semi-Day",
   "points": [
    "long half-life"
   ],
   "note": ""
  }
 },
 {
  "id": 126,
  "sourcePage": 3,
  "category": "Hallucinogens",
  "entry": "KIDDA-mine",
  "heading": "KIDDA-mine",
  "expansion": "K — Kids; I — Increase BP; D — Dissociation; D — anti-Depressant; A — Airway preservation",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "kiddamine",
  "card": {
   "mode": "expand",
   "front": "KIDDA-mine",
   "clue": "Hallucinogens",
   "back": "",
   "points": [
    "K — Kids",
    "I — Increase BP",
    "D — Dissociation",
    "D — anti-Depressant",
    "A — Airway preservation"
   ],
   "note": ""
  }
 },
 {
  "id": 127,
  "sourcePage": 3,
  "category": "Cannabis",
  "entry": "HASH PIPER",
  "heading": "HASH PIPER",
  "expansion": "H — High; A — Anxiety; S — Short-term memory loss; H — Hunger; P — Pain relief; I — Impairment; P — Paranoia; E — Energy; R — Redness of the eyes",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "hashpiper",
  "card": {
   "mode": "expand",
   "front": "HASH PIPER",
   "clue": "Cannabis",
   "back": "",
   "points": [
    "H — High",
    "A — Anxiety",
    "S — Short-term memory loss",
    "H — Hunger",
    "P — Pain relief",
    "I — Impairment",
    "P — Paranoia",
    "E — Energy",
    "R — Redness of the eyes"
   ],
   "note": ""
  }
 },
 {
  "id": 128,
  "sourcePage": 3,
  "category": "Cannabis",
  "entry": "The High Chemical",
  "heading": "THC = The High Chemical",
  "expansion": "THC",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "thehighchemical",
  "card": {
   "mode": "recall",
   "front": "THC",
   "clue": "Cannabis",
   "back": "The High Chemical",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 129,
  "sourcePage": 3,
  "category": "Cannabis",
  "entry": "Cannabis Bringer Downer",
  "heading": "CBD = Cannabis Bringer Downer",
  "expansion": "CBD",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "cannabisbringerdowner",
  "card": {
   "mode": "recall",
   "front": "CBD",
   "clue": "Cannabis",
   "back": "Cannabis Bringer Downer",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 130,
  "sourcePage": 3,
  "category": "Cannabis",
  "entry": "S-active-a",
  "heading": "S-active-a (activating)",
  "expansion": "Sativa",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "sactivea",
  "card": {
   "mode": "recall",
   "front": "Sativa",
   "clue": "Cannabis",
   "back": "S-active-a (activating)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 131,
  "sourcePage": 3,
  "category": "Cannabis",
  "entry": "Indica / book index",
  "heading": "Indica (sedating like book index)",
  "expansion": "Indica",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "indicabookindex",
  "card": {
   "mode": "recall",
   "front": "Indica",
   "clue": "Cannabis",
   "back": "Indica (sedating like book index)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 132,
  "sourcePage": 3,
  "category": "Other substances",
  "entry": "GHB Has Both",
  "heading": "GHB (GHB Has Both stim + depress effects)",
  "expansion": "GHB: stimulant + depressant effects",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "ghbhasboth",
  "card": {
   "mode": "recall",
   "front": "GHB",
   "clue": "Other substances",
   "back": "GHB Has Both",
   "points": [
    "stimulant + depressant effects"
   ],
   "note": ""
  }
 },
 {
  "id": 133,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "INducers bring Down, INhibitors raise High",
  "heading": "INducers bring Down, INhibitors raise High",
  "expansion": "Drug-drug interactions",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "inducersbringdowninhibitorsraisehigh",
  "card": {
   "mode": "recall",
   "front": "Inducers vs inhibitors: effect on drug levels",
   "clue": "Drug interactions",
   "back": "INducers bring Down, INhibitors raise High",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 134,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "Carb and Barb",
  "heading": "Inducers = Carbamazepine, Phenobarbital (\"Carb and Barb\")",
  "expansion": "Enzyme inducers",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "carbandbarb",
  "card": {
   "mode": "recall",
   "front": "Enzyme inducers",
   "clue": "Drug interactions",
   "back": "Carb and Barb",
   "points": [
    "Carbamazepine",
    "Phenobarbital"
   ],
   "note": ""
  }
 },
 {
  "id": 135,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "Big Freaking Problems",
  "heading": "Inhibitors = Bupropion, Fluoxetine, Paroxetine (\"Big Freaking Problems\")",
  "expansion": "Enzyme inhibitors",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "bigfreakingproblems",
  "card": {
   "mode": "recall",
   "front": "Enzyme inhibitors",
   "clue": "Drug interactions",
   "back": "Big Freaking Problems",
   "points": [
    "Bupropion",
    "Fluoxetine",
    "Paroxetine"
   ],
   "note": ""
  }
 },
 {
  "id": 136,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "Smoking induces 1A2",
  "heading": "Smoking induces 1A2 (Antipsychotics and Antidepressants)",
  "expansion": "Smoking / CYP1A2 induction",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "smokinginduces1a2",
  "card": {
   "mode": "recall",
   "front": "Smoking and CYP1A2",
   "clue": "Drug interactions",
   "back": "Smoking induces 1A2",
   "points": [
    "Antipsychotics and Antidepressants"
   ],
   "note": ""
  }
 },
 {
  "id": 137,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "I Can Have Fun Heartily Out Smarting Warring Drugs",
  "heading": "Major intern (\"I Can Have Fun Heartily Out Smarting Warring Drugs\")",
  "expansion": "Major drug-drug interactions; source provides mnemonic but no expansion",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "icanhavefunheartilyoutsmartingwarringdrugs",
  "card": {
   "mode": "recall",
   "front": "Major drug-drug interactions",
   "clue": "Drug interactions",
   "back": "I Can Have Fun Heartily Out Smarting Warring Drugs",
   "points": [],
   "note": "The source gives this mnemonic without an expansion"
  }
 },
 {
  "id": 138,
  "sourcePage": 3,
  "category": "Drug interactions",
  "entry": "NAGging WORry",
  "heading": "OTC intern (NAGging WORry = Nicotine, Alcohol, Grapefruit juice, St. John's WORt)",
  "expansion": "OTC interactions",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "naggingworry",
  "card": {
   "mode": "recall",
   "front": "OTC interactions",
   "clue": "Drug interactions",
   "back": "NAGging WORry",
   "points": [
    "Nicotine",
    "Alcohol",
    "Grapefruit juice",
    "St. John's WORt"
   ],
   "note": ""
  }
 },
 {
  "id": 139,
  "sourcePage": 3,
  "category": "Renal metabolism",
  "entry": "GAL",
  "heading": "Renally metabolized psych drugs (GAL = Gabapentin, Acamprosate, Lithium)",
  "expansion": "Renally metabolized psychiatric drugs",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "gal",
  "card": {
   "mode": "recall",
   "front": "Renally metabolized psych drugs",
   "clue": "Renal metabolism",
   "back": "GAL",
   "points": [
    "Gabapentin",
    "Acamprosate",
    "Lithium"
   ],
   "note": ""
  }
 },
 {
  "id": 140,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Can't Be Topped",
  "heading": "CBT (Can't Be Topped)",
  "expansion": "Cognitive behavioral therapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "cantbetopped",
  "card": {
   "mode": "recall",
   "front": "CBT",
   "clue": "Psychotherapy",
   "back": "Can't Be Topped",
   "points": [
    "Cognitive behavioral therapy"
   ],
   "note": ""
  }
 },
 {
  "id": 141,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "De-Borderline Therapy",
  "heading": "DBT (De-Borderline Therapy)",
  "expansion": "Dialectical behavior therapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "deborderlinetherapy",
  "card": {
   "mode": "recall",
   "front": "DBT",
   "clue": "Psychotherapy",
   "back": "De-Borderline Therapy",
   "points": [
    "Dialectical behavior therapy"
   ],
   "note": ""
  }
 },
 {
  "id": 142,
  "sourcePage": 3,
  "category": "Procedures",
  "entry": "shocking effective",
  "heading": "ECT (\"shocking effective\")",
  "expansion": "Electroconvulsive therapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "shockingeffective",
  "card": {
   "mode": "recall",
   "front": "ECT",
   "clue": "Procedures",
   "back": "“shocking effective”",
   "points": [
    "Electroconvulsive therapy"
   ],
   "note": ""
  }
 },
 {
  "id": 143,
  "sourcePage": 4,
  "category": "Psychiatric interview",
  "entry": "CHAMPION'S PSYCH EVAL",
  "heading": "C — Chief complaint; H — How to help; A — Additional information; M — Medical history; P — Psychiatric history; I — Ideation; O — Orientation; N — Navigation; S — Social support; P — Prescriptions; S — Substances; Y — Youth; C — Collateral; H — Housing; E — Employment; V — Victimization; A — Ancestry; L — Legal",
  "expansion": "Psychiatric interview checklist",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "championspsycheval",
  "card": {
   "mode": "expand",
   "front": "CHAMPION'S PSYCH EVAL",
   "clue": "Psychiatric interview checklist",
   "back": "",
   "points": [
    "C — Chief complaint",
    "H — How to help",
    "A — Additional information",
    "M — Medical history",
    "P — Psychiatric history",
    "I — Ideation",
    "O — Orientation",
    "N — Navigation",
    "S — Social support",
    "P — Prescriptions",
    "S — Substances",
    "Y — Youth",
    "C — Collateral",
    "H — Housing",
    "E — Employment",
    "V — Victimization",
    "A — Ancestry",
    "L — Legal"
   ],
   "note": ""
  }
 },
 {
  "id": 144,
  "sourcePage": 4,
  "category": "Mental status examination",
  "entry": "A Beautiful Mental Status Always Pleases Customers, Provided Of Course It’s Justified",
  "heading": "Appearance; Behavior; Motor; Speech; Affect and mood; Thought process; Thought content; Perception; Orientation; Cognition; Insight; Judgment",
  "expansion": "MSE components",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "abeautifulmentalstatusalwayspleasescustomersprovidedofcourseitsjustified",
  "card": {
   "mode": "expand",
   "front": "A Beautiful Mental Status Always Pleases Customers, Provided Of Course It’s Justified",
   "clue": "MSE components",
   "back": "",
   "points": [
    "A — Appearance",
    "B — Behavior",
    "M — Motor",
    "S — Speech",
    "A — Affect and mood",
    "T — Thought process",
    "T — Thought content",
    "P — Perception",
    "O — Orientation",
    "C — Cognition",
    "I — Insight",
    "J — Judgment"
   ],
   "note": ""
  }
 },
 {
  "id": 145,
  "sourcePage": 4,
  "category": "Diagnostic categories",
  "entry": "A MAP TO MIND SPACE",
  "heading": "Addiction; Mood; Anxiety; Psychosis; Trauma; OCD; Medical; Intoxicants; Normalcy; Delirium; Somatoform; Personality; ADHD/autism; Cognitive; Eating",
  "expansion": "Diagnostic categories",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "amaptomindspace",
  "card": {
   "mode": "expand",
   "front": "A MAP TO MIND SPACE",
   "clue": "Diagnostic categories",
   "back": "",
   "points": [
    "Addiction",
    "Mood",
    "Anxiety",
    "Psychosis",
    "Trauma",
    "OCD",
    "Medical",
    "Intoxicants",
    "Normalcy",
    "Delirium",
    "Somatoform",
    "Personality",
    "ADHD/autism",
    "Cognitive",
    "Eating"
   ],
   "note": ""
  }
 },
 {
  "id": 146,
  "sourcePage": 4,
  "category": "Psychiatric emergencies",
  "entry": "DIOS MIO",
  "heading": "D — Detainment; I — Inpatient; O — Observation; S — Sharps; M — Medical clearance; I — Injuries; O — Occult overdoses",
  "expansion": "Suicide treatment",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "diosmio",
  "card": {
   "mode": "expand",
   "front": "DIOS MIO",
   "clue": "Suicide treatment",
   "back": "",
   "points": [
    "D — Detainment",
    "I — Inpatient",
    "O — Observation",
    "S — Sharps",
    "M — Medical clearance",
    "I — Injuries",
    "O — Occult overdoses"
   ],
   "note": ""
  }
 },
 {
  "id": 147,
  "sourcePage": 4,
  "category": "Delirium",
  "entry": "WHERE THE F AM I",
  "heading": "W — Where (disorientation); T — Thought disorganization; H — Hallucinations; E — Energy changes; F — Fluctuating; A — Acute; M — Medical causes; I — Intoxicants",
  "expansion": "Delirium diagnosis",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "wherethefami",
  "card": {
   "mode": "expand",
   "front": "WHERE THE F AM I",
   "clue": "Delirium diagnosis",
   "back": "",
   "points": [
    "W — Where (disorientation)",
    "T — Thought disorganization",
    "H — Hallucinations",
    "E — Energy changes",
    "F — Fluctuating",
    "A — Acute",
    "M — Medical causes",
    "I — Intoxicants"
   ],
   "note": ""
  }
 },
 {
  "id": 148,
  "sourcePage": 4,
  "category": "Delirium",
  "entry": "U R SAFE",
  "heading": "U — Underlying cause; R — Reorientation; S — Sleep; A — Antipsychotics; F — Family/friends; E — Environment",
  "expansion": "Delirium treatment",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "ursafe",
  "card": {
   "mode": "expand",
   "front": "U R SAFE",
   "clue": "Delirium treatment",
   "back": "",
   "points": [
    "U — Underlying cause",
    "R — Reorientation",
    "S — Sleep",
    "A — Antipsychotics",
    "F — Family/friends",
    "E — Environment"
   ],
   "note": ""
  }
 },
 {
  "id": 149,
  "sourcePage": 4,
  "category": "Capacity",
  "entry": "CURBSIDE",
  "heading": "C — Communicate; U — Understand; R — Risks & benefits; B — Benefits; S — Situation; I — Impact; D — Decide; E — Explain",
  "expansion": "Capacity assessment",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "curbside",
  "card": {
   "mode": "expand",
   "front": "CURBSIDE",
   "clue": "Capacity assessment",
   "back": "",
   "points": [
    "C — Communicate",
    "U — Understand",
    "R — Risks & benefits",
    "B — Benefits",
    "S — Situation",
    "I — Impact",
    "D — Decide",
    "E — Explain"
   ],
   "note": ""
  }
 },
 {
  "id": 150,
  "sourcePage": 4,
  "category": "Catatonia",
  "entry": "LIMP MEN",
  "heading": "L — Lethargy (stupor); I — Immobility; M — Mutism; P — Positioning; M — Motor abnormalities; E — Echolalia/echopraxia; N — Negativism",
  "expansion": "Catatonia",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "limpmen",
  "card": {
   "mode": "expand",
   "front": "LIMP MEN",
   "clue": "Catatonia",
   "back": "",
   "points": [
    "L — Lethargy (stupor)",
    "I — Immobility",
    "M — Mutism",
    "P — Positioning",
    "M — Motor abnormalities",
    "E — Echolalia/echopraxia",
    "N — Negativism"
   ],
   "note": ""
  }
 },
 {
  "id": 151,
  "sourcePage": 4,
  "category": "Homelessness treatment",
  "entry": "A TRIP HOME",
  "heading": "A — Addiction; T — Traumatization; R — Rehabilitation; I — Immunization; P — Psychiatric services; H — Housing; O — Outreach; M — Multidisciplinary; E — Essentials",
  "expansion": "Homelessness treatment",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "atriphome",
  "card": {
   "mode": "expand",
   "front": "A TRIP HOME",
   "clue": "Homelessness treatment",
   "back": "",
   "points": [
    "A — Addiction",
    "T — Traumatization",
    "R — Rehabilitation",
    "I — Immunization",
    "P — Psychiatric services",
    "H — Housing",
    "O — Outreach",
    "M — Multidisciplinary",
    "E — Essentials"
   ],
   "note": ""
  }
 },
 {
  "id": 152,
  "sourcePage": 4,
  "category": "Mood disorders",
  "entry": "Reactive PLANETS",
  "heading": "P — Polarity; L — Lability; A — Attributability; N — Normality; E — Episodicity; T — Treatment responsivity; S — Severity",
  "expansion": "Mood assessment; “Reactivity” also listed separately",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "reactiveplanets",
  "card": {
   "mode": "expand",
   "front": "Reactive PLANETS",
   "clue": "Mood assessment",
   "back": "",
   "points": [
    "P — Polarity",
    "L — Lability",
    "A — Attributability",
    "N — Normality",
    "E — Episodicity",
    "T — Treatment responsivity",
    "S — Severity"
   ],
   "note": "“Reactivity” also listed separately"
  }
 },
 {
  "id": 153,
  "sourcePage": 4,
  "category": "Depression",
  "entry": "SIGECAPS",
  "heading": "S — Sleep; I — Interest/enjoyment; G — Guilt/hopelessness; E — Energy; C — Concentration; A — Appetite; P — Psychomotor retardation; S — Suicide",
  "expansion": "Depression; source note “5/9 — 2 blue weeks”",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "sigecaps",
  "card": {
   "mode": "expand",
   "front": "SIGECAPS",
   "clue": "Depression",
   "back": "",
   "points": [
    "S — Sleep",
    "I — Interest/enjoyment",
    "G — Guilt/hopelessness",
    "E — Energy",
    "C — Concentration",
    "A — Appetite",
    "P — Psychomotor retardation",
    "S — Suicide"
   ],
   "note": "Source note: “5/9 — 2 blue weeks”"
  }
 },
 {
  "id": 154,
  "sourcePage": 4,
  "category": "Dysthymia",
  "entry": "HE'S 2 SAD",
  "heading": "H — Hopelessness; E — Energy; S — Self-esteem; 2+ years; S — Sleep; A — Appetite; D — Decision-making",
  "expansion": "Dysthymia",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "hes2sad",
  "card": {
   "mode": "expand",
   "front": "HE'S 2 SAD",
   "clue": "Dysthymia",
   "back": "",
   "points": [
    "H — Hopelessness",
    "E — Energy",
    "S — Self-esteem",
    "2+ years",
    "S — Sleep",
    "A — Appetite",
    "D — Decision-making"
   ],
   "note": ""
  }
 },
 {
  "id": 155,
  "sourcePage": 4,
  "category": "Mania",
  "entry": "DIG FAST",
  "heading": "D — Distractibility; I — Impulsivity; G — Grandiosity; F — Flight of ideas; A — Activity ↑; S — Sleep ↓ need for; T — Talkativeness",
  "expansion": "Mania; source note “3–4/7 — 1 fun week”",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "digfast",
  "card": {
   "mode": "expand",
   "front": "DIG FAST",
   "clue": "Mania",
   "back": "",
   "points": [
    "D — Distractibility",
    "I — Impulsivity",
    "G — Grandiosity",
    "F — Flight of ideas",
    "A — Activity ↑",
    "S — Sleep ↓ need for",
    "T — Talkativeness"
   ],
   "note": "Source note: “3–4/7 — 1 fun week”"
  }
 },
 {
  "id": 156,
  "sourcePage": 4,
  "category": "Schizophrenia",
  "entry": "HD BS Network",
  "heading": "H — Hallucinations (auditory); D — Delusions (paranoid); B — Behavior (disorganized); S — Speech (disorganized); N — Negative symptoms",
  "expansion": "Schizophrenia symptoms",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "hdbsnetwork",
  "card": {
   "mode": "expand",
   "front": "HD BS Network",
   "clue": "Schizophrenia symptoms",
   "back": "",
   "points": [
    "H — Hallucinations (auditory)",
    "D — Delusions (paranoid)",
    "B — Behavior (disorganized)",
    "S — Speech (disorganized)",
    "N — Negative symptoms"
   ],
   "note": ""
  }
 },
 {
  "id": 157,
  "sourcePage": 4,
  "category": "Schizophrenia",
  "entry": "2-4-6-ophrenia",
  "heading": "2 symptoms for at least 6 months",
  "expansion": "Schizophrenia duration association",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "246ophrenia",
  "card": {
   "mode": "recall",
   "front": "Schizophrenia: duration",
   "clue": "Schizophrenia",
   "back": "2-4-6-ophrenia",
   "points": [
    "2 symptoms for at least 6 months"
   ],
   "note": ""
  }
 },
 {
  "id": 158,
  "sourcePage": 4,
  "category": "Negative symptoms",
  "entry": "5 A's",
  "heading": "Affect; Ambivalence; Alogia; Anhedonia; Asociality",
  "expansion": "Negative symptoms",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "5as",
  "card": {
   "mode": "expand",
   "front": "5 A's",
   "clue": "Negative symptoms",
   "back": "",
   "points": [
    "Affect",
    "Ambivalence",
    "Alogia",
    "Anhedonia",
    "Asociality"
   ],
   "note": ""
  }
 },
 {
  "id": 159,
  "sourcePage": 4,
  "category": "Malingered psychosis",
  "entry": "Vague AWD LIARS",
  "heading": "V — Vague; A — Associated With Delusions; L — Laterality; I — Inside; A — Able to resist; R — Reducing strategies; S — Secondary gain",
  "expansion": "Malingered psychosis",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "vagueawdliars",
  "card": {
   "mode": "expand",
   "front": "Vague AWD LIARS",
   "clue": "Malingered psychosis",
   "back": "",
   "points": [
    "V — Vague",
    "A — Associated With Delusions",
    "L — Laterality",
    "I — Inside",
    "A — Able to resist",
    "R — Reducing strategies",
    "S — Secondary gain"
   ],
   "note": ""
  }
 },
 {
  "id": 160,
  "sourcePage": 4,
  "category": "Psychoactive substances",
  "entry": "CAN HIS DOG Behave?",
  "heading": "Cannabis; Alcohol; Nicotine; Hallucinogens; Inhalants; Stimulants; Depressants; Opioids; Gambling; Behavioral",
  "expansion": "Psychoactive substances/categories",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "canhisdogbehave",
  "card": {
   "mode": "expand",
   "front": "CAN HIS DOG Behave?",
   "clue": "Psychoactive substances/categories",
   "back": "",
   "points": [
    "Cannabis",
    "Alcohol",
    "Nicotine",
    "Hallucinogens",
    "Inhalants",
    "Stimulants",
    "Depressants",
    "Opioids",
    "Gambling",
    "Behavioral"
   ],
   "note": ""
  }
 },
 {
  "id": 161,
  "sourcePage": 4,
  "category": "Addiction",
  "entry": "3 Reapers",
  "heading": "Repeated use of Reinforcers (positive) despite negative Repercussions",
  "expansion": "Addiction concept",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "3reapers",
  "card": {
   "mode": "expand",
   "front": "3 Reapers",
   "clue": "Addiction concept",
   "back": "",
   "points": [
    "Repeated use of Reinforcers (positive) despite negative Repercussions"
   ],
   "note": ""
  }
 },
 {
  "id": 162,
  "sourcePage": 4,
  "category": "Addiction",
  "entry": "TIME 2 CUT DOWN PAL",
  "heading": "Source list: Time spent; 2+ symptoms; Cravings; Unable to cut down; Tolerance; Dangerous use; Others affected; Withdrawal; Neglecting roles; Problems resulting; Activities given up; Larger amounts or for longer",
  "expansion": "Addiction criteria mnemonic; exact letter-to-item mapping unclear in source extraction",
  "auditStatus": "Verified against original PDF page 4 image; source list preserved; exact criterion-to-letter mapping remains unclear in source",
  "deduplicationKey": "time2cutdownpal",
  "card": {
   "mode": "expand",
   "front": "TIME 2 CUT DOWN PAL",
   "clue": "Addiction criteria",
   "back": "",
   "points": [
    "Time spent",
    "2+ symptoms",
    "Cravings",
    "Unable to cut down",
    "Tolerance",
    "Dangerous use",
    "Others affected",
    "Withdrawal",
    "Neglecting roles",
    "Problems resulting",
    "Activities given up",
    "Larger amounts or for longer"
   ],
   "note": "Exact letter-to-item mapping is unclear in the source"
  }
 },
 {
  "id": 163,
  "sourcePage": 4,
  "category": "Substance history",
  "entry": "TRAPPED",
  "heading": "T — Treatment history; R — Route of administration; A — Amount used; P — Pattern of use; P — Prior abstinence; E — Effects of use; D — Duration of use",
  "expansion": "Substance use history",
  "auditStatus": "Verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "trapped",
  "card": {
   "mode": "expand",
   "front": "TRAPPED",
   "clue": "Substance use history",
   "back": "",
   "points": [
    "T — Treatment history",
    "R — Route of administration",
    "A — Amount used",
    "P — Pattern of use",
    "P — Prior abstinence",
    "E — Effects of use",
    "D — Duration of use"
   ],
   "note": ""
  }
 },
 {
  "id": 164,
  "sourcePage": 5,
  "category": "Anxiety",
  "entry": "ONSTAGE",
  "heading": "O — Obsessive; N — Normalcy; S — Somatization; T — Trauma; A — Attributable; G — Generalized; E — Episodic",
  "expansion": "Anxiety assessment",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "onstage",
  "card": {
   "mode": "expand",
   "front": "ONSTAGE",
   "clue": "Anxiety assessment",
   "back": "",
   "points": [
    "O — Obsessive",
    "N — Normalcy",
    "S — Somatization",
    "T — Trauma",
    "A — Attributable",
    "G — Generalized",
    "E — Episodic"
   ],
   "note": ""
  }
 },
 {
  "id": 165,
  "sourcePage": 5,
  "category": "Anxiety",
  "entry": "EGADS! I'm MISERA-ble!",
  "heading": "EGADS: Excessive; Generalized; Anxiety; Daily; Six or more months. MISERA: Muscle tension; Irritability; Sleep; Energy; Restlessness; Attention. (3+ sx)",
  "expansion": "GAD",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "egadsimmiserable",
  "card": {
   "mode": "expand",
   "front": "EGADS! I'm MISERA-ble!",
   "clue": "Generalized anxiety disorder",
   "back": "",
   "points": [
    "EGADS — Excessive, Generalized, Anxiety, Daily, Six or more months",
    "MISERA — Muscle tension, Irritability, Sleep, Energy, Restlessness, Attention (3+ sx)"
   ],
   "note": ""
  }
 },
 {
  "id": 166,
  "sourcePage": 5,
  "category": "Anxiety",
  "entry": "STUDENTS Fear C's",
  "heading": "STUDENTS: Sweating; Trembling; Unsteadiness; Dissociation; Elevated heart rate; Nausea; Tingling; Shortness of breath. Fear C's: fear of dying etc.; Chest pain; Chills; Choking",
  "expansion": "Panic attack symptoms",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "studentsfearcs",
  "card": {
   "mode": "expand",
   "front": "STUDENTS Fear C's",
   "clue": "Panic attack symptoms",
   "back": "",
   "points": [
    "STUDENTS — Sweating, Trembling, Unsteadiness, Dissociation, Elevated heart rate, Nausea, Tingling, Shortness of breath",
    "Fear C's — fear of dying etc., Chest pain, Chills, Choking"
   ],
   "note": ""
  }
 },
 {
  "id": 167,
  "sourcePage": 5,
  "category": "Anxiety",
  "entry": "SURPrise",
  "heading": "S — Sudden; U — Unexpected; R — Recurrent; P — Panic",
  "expansion": "Panic disorder",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "surprise",
  "card": {
   "mode": "expand",
   "front": "SURPrise",
   "clue": "Panic disorder",
   "back": "",
   "points": [
    "S — Sudden",
    "U — Unexpected",
    "R — Recurrent",
    "P — Panic"
   ],
   "note": ""
  }
 },
 {
  "id": 168,
  "sourcePage": 5,
  "category": "OCD",
  "entry": "I MURDER?",
  "heading": "I — Intrusive; M — Mind-based; U — Unwanted; R — Resistant; D — Distressing; E — Ego-dystonic; R — Recurrent",
  "expansion": "Obsessions",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "imurder",
  "card": {
   "mode": "expand",
   "front": "I MURDER?",
   "clue": "Obsessions",
   "back": "",
   "points": [
    "I — Intrusive",
    "M — Mind-based",
    "U — Unwanted",
    "R — Resistant",
    "D — Distressing",
    "E — Ego-dystonic",
    "R — Recurrent"
   ],
   "note": ""
  }
 },
 {
  "id": 169,
  "sourcePage": 5,
  "category": "OCD",
  "entry": "Calm-pulsions help to calm obsessive thoughts",
  "heading": "Calm-pulsions help to calm obsessive thoughts",
  "expansion": "Compulsions",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "calmpulsionshelptocalmobsessivethoughts",
  "card": {
   "mode": "expand",
   "front": "Calm-pulsions help to calm obsessive thoughts",
   "clue": "OCD",
   "back": "",
   "points": [
    "Compulsions"
   ],
   "note": "",
   "skip": "Duplicate of entry 239"
  }
 },
 {
  "id": 170,
  "sourcePage": 5,
  "category": "OCD spectrum",
  "entry": "Fix ME DOC!",
  "heading": "F — Fixation on flaw; M — Medical care-seeking; E — Ego-syntonic; D — Disabling; O — Obsessive thoughts; C — Compulsive behaviors",
  "expansion": "Body dysmorphic disorder",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "fixmedoc",
  "card": {
   "mode": "expand",
   "front": "Fix ME DOC!",
   "clue": "Body dysmorphic disorder",
   "back": "",
   "points": [
    "F — Fixation on flaw",
    "M — Medical care-seeking",
    "E — Ego-syntonic",
    "D — Disabling",
    "O — Obsessive thoughts",
    "C — Compulsive behaviors"
   ],
   "note": ""
  }
 },
 {
  "id": 171,
  "sourcePage": 5,
  "category": "OCD spectrum",
  "entry": "Icks",
  "heading": "Tic, trichotillomania, sick (hypochondriasis), body dysmorphic",
  "expansion": "OCD spectrum",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "icks",
  "card": {
   "mode": "expand",
   "front": "Icks",
   "clue": "OCD spectrum",
   "back": "",
   "points": [
    "Tic",
    "trichotillomania",
    "sick (hypochondriasis)",
    "body dysmorphic"
   ],
   "note": ""
  }
 },
 {
  "id": 172,
  "sourcePage": 5,
  "category": "OCD spectrum",
  "entry": "Hypo-conned-riasis",
  "heading": "Patient believes doctor is being conned by normal signs & lab findings",
  "expansion": "Hypochondriasis wordplay",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "hypoconnedriasis",
  "card": {
   "mode": "recall",
   "front": "Hypochondriasis",
   "clue": "OCD spectrum",
   "back": "Hypo-conned-riasis",
   "points": [
    "Patient believes doctor is being conned by normal signs & lab findings"
   ],
   "note": ""
  }
 },
 {
  "id": 173,
  "sourcePage": 5,
  "category": "OCD spectrum",
  "entry": "TIC",
  "heading": "Transient Irresistible Contraction",
  "expansion": "Tics",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "tic",
  "card": {
   "mode": "expand",
   "front": "TIC",
   "clue": "Tics",
   "back": "",
   "points": [
    "Transient Irresistible Contraction"
   ],
   "note": ""
  }
 },
 {
  "id": 174,
  "sourcePage": 5,
  "category": "OCD spectrum",
  "entry": "Two-rette syndrome",
  "heading": "Two forms — motor + vocal",
  "expansion": "Tourette syndrome",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "tworettesyndrome",
  "card": {
   "mode": "recall",
   "front": "Tourette syndrome",
   "clue": "OCD spectrum",
   "back": "Two-rette syndrome",
   "points": [
    "Two forms — motor + vocal"
   ],
   "note": ""
  }
 },
 {
  "id": 175,
  "sourcePage": 5,
  "category": "PTSD",
  "entry": "TRAUMA",
  "heading": "T — Traumatic event; R — Re-experiencing; A — Arousal; U — Unable to function; M — Month or more; A — Avoidance",
  "expansion": "PTSD",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "trauma",
  "card": {
   "mode": "expand",
   "front": "TRAUMA",
   "clue": "PTSD",
   "back": "",
   "points": [
    "T — Traumatic event",
    "R — Re-experiencing",
    "A — Arousal",
    "U — Unable to function",
    "M — Month or more",
    "A — Avoidance"
   ],
   "note": ""
  }
 },
 {
  "id": 176,
  "sourcePage": 5,
  "category": "PTSD",
  "entry": "Prazosin / Therapy / Serotonin",
  "heading": "Prazosin / Therapy / Serotonin",
  "expansion": "Post-traumatic stress treatment association",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "prazosintherapyserotonin",
  "card": {
   "mode": "recall",
   "front": "PTSD treatment",
   "clue": "PTSD",
   "back": "Prazosin / Therapy / Serotonin",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 177,
  "sourcePage": 5,
  "category": "Dissociation",
  "entry": "DDREAMS",
  "heading": "D — Depersonalization; D — Derealization; R — Retrograde amnesia; E — Errors of commission; A — Absorption; M — Motor automaticity; S — Suggestibility",
  "expansion": "Dissociation",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "ddreams",
  "card": {
   "mode": "expand",
   "front": "DDREAMS",
   "clue": "Dissociation",
   "back": "",
   "points": [
    "D — Depersonalization",
    "D — Derealization",
    "R — Retrograde amnesia",
    "E — Errors of commission",
    "A — Absorption",
    "M — Motor automaticity",
    "S — Suggestibility"
   ],
   "note": ""
  }
 },
 {
  "id": 178,
  "sourcePage": 5,
  "category": "Somatic symptom disorders",
  "entry": "I Do CARE",
  "heading": "I — Interface; D — “Do no harm”; C — CBT; A — Antidepressants; R — Regular visits; E — Empathy",
  "expansion": "Somatization treatment",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "idocare",
  "card": {
   "mode": "expand",
   "front": "I Do CARE",
   "clue": "Somatization treatment",
   "back": "",
   "points": [
    "I — Interface",
    "D — “Do no harm”",
    "C — CBT",
    "A — Antidepressants",
    "R — Regular visits",
    "E — Empathy"
   ],
   "note": ""
  }
 },
 {
  "id": 179,
  "sourcePage": 5,
  "category": "Somatic symptom disorders",
  "entry": "SOME ATTIC",
  "heading": "S — Symptoms; O — One or more; M — Medically unexplained; E — Excessive; A — Anxiety; T — Thinking about; T — Time and energy; I — Impaired/distressed; C — Chronic",
  "expansion": "Somatic symptom disorder",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "someattic",
  "card": {
   "mode": "expand",
   "front": "SOME ATTIC",
   "clue": "Somatic symptom disorder",
   "back": "",
   "points": [
    "S — Symptoms",
    "O — One or more",
    "M — Medically unexplained",
    "E — Excessive",
    "A — Anxiety",
    "T — Thinking about",
    "T — Time and energy",
    "I — Impaired/distressed",
    "C — Chronic"
   ],
   "note": ""
  }
 },
 {
  "id": 180,
  "sourcePage": 5,
  "category": "Conversion disorder",
  "entry": "CAN'T-version",
  "heading": "C — Clinically unexplained; A — Abnormality; N — Neurologic; T — Trigger (sometimes)",
  "expansion": "Conversion disorder",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "cantversion",
  "card": {
   "mode": "expand",
   "front": "CAN'T-version",
   "clue": "Conversion disorder",
   "back": "",
   "points": [
    "C — Clinically unexplained",
    "A — Abnormality",
    "N — Neurologic",
    "T — Trigger (sometimes)"
   ],
   "note": ""
  }
 },
 {
  "id": 181,
  "sourcePage": 5,
  "category": "Malingering/factitious",
  "entry": "MALingering Always / FACtitious Always Comes back",
  "heading": "Leaves, FACtitious Always Comes back",
  "expansion": "Malingering vs factitious wordplay",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "malingeringalwaysfactitiousalwayscomesback",
  "card": {
   "mode": "recall",
   "front": "Malingering vs factitious disorder",
   "clue": "Malingering/factitious",
   "back": "MALingering Always Leaves, FACtitious Always Comes back",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 182,
  "sourcePage": 5,
  "category": "Personality disorders",
  "entry": "PaSS",
  "heading": "Paranoid; Schizoid; Schizotypal",
  "expansion": "Cluster A",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "pass",
  "card": {
   "mode": "expand",
   "front": "PaSS",
   "clue": "Cluster A personality disorders",
   "back": "",
   "points": [
    "Paranoid",
    "Schizoid",
    "Schizotypal"
   ],
   "note": ""
  }
 },
 {
  "id": 183,
  "sourcePage": 5,
  "category": "Personality disorders",
  "entry": "BAHNed",
  "heading": "Borderline; Antisocial; Histrionic; Narcissistic",
  "expansion": "Cluster B",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "bahned",
  "card": {
   "mode": "expand",
   "front": "BAHNed",
   "clue": "Cluster B personality disorders",
   "back": "",
   "points": [
    "Borderline",
    "Antisocial",
    "Histrionic",
    "Narcissistic"
   ],
   "note": ""
  }
 },
 {
  "id": 184,
  "sourcePage": 5,
  "category": "Personality disorders",
  "entry": "Dead On Arrival",
  "heading": "Dependent; Obsessive-compulsive; Avoidant",
  "expansion": "Cluster C",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "deadonarrival",
  "card": {
   "mode": "expand",
   "front": "Dead On Arrival",
   "clue": "Cluster C personality disorders",
   "back": "",
   "points": [
    "Dependent",
    "Obsessive-compulsive",
    "Avoidant"
   ],
   "note": ""
  }
 },
 {
  "id": 185,
  "sourcePage": 5,
  "category": "Borderline PD",
  "entry": "I DESPAIR",
  "heading": "I — Identity; D — Dysphoria/emptiness; E — Emotional instability; S — Suicide/self-harm; P — Psychotic/dissociative; A — Anger; I — Impulsivity; R — Relationships",
  "expansion": "Borderline personality disorder",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "idespair",
  "card": {
   "mode": "expand",
   "front": "I DESPAIR",
   "clue": "Borderline personality disorder",
   "back": "",
   "points": [
    "I — Identity",
    "D — Dysphoria/emptiness",
    "E — Emotional instability",
    "S — Suicide/self-harm",
    "P — Psychotic/dissociative",
    "A — Anger",
    "I — Impulsivity",
    "R — Relationships"
   ],
   "note": ""
  }
 },
 {
  "id": 186,
  "sourcePage": 5,
  "category": "Borderline PD",
  "entry": "DELAPSE",
  "heading": "D — Diagnose; E — Educate; L — Life outside of tx; A — Avoid meds; P — Prioritize; S — Safety plan; E — Expect change",
  "expansion": "Treatment",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "delapse",
  "card": {
   "mode": "expand",
   "front": "DELAPSE",
   "clue": "Borderline PD treatment",
   "back": "",
   "points": [
    "D — Diagnose",
    "E — Educate",
    "L — Life outside of tx",
    "A — Avoid meds",
    "P — Prioritize",
    "S — Safety plan",
    "E — Expect change"
   ],
   "note": ""
  }
 },
 {
  "id": 187,
  "sourcePage": 5,
  "category": "Antisocial PD",
  "entry": "ACID LIAR",
  "heading": "A — Adult (18+); C — Criminality; I — Impulsivity; D — Disregard for safety; L — Lying; I — Irresponsibility; A — Aggression; R — Remorselessness",
  "expansion": "Antisocial personality disorder",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "acidliar",
  "card": {
   "mode": "expand",
   "front": "ACID LIAR",
   "clue": "Antisocial personality disorder",
   "back": "",
   "points": [
    "A — Adult (18+)",
    "C — Criminality",
    "I — Impulsivity",
    "D — Disregard for safety",
    "L — Lying",
    "I — Irresponsibility",
    "A — Aggression",
    "R — Remorselessness"
   ],
   "note": ""
  }
 },
 {
  "id": 188,
  "sourcePage": 5,
  "category": "Psychopathy",
  "entry": "BDSM",
  "heading": "B — Boldness; D — Disinhibition; S — Shallowness; M — Meanness",
  "expansion": "Psychopathy",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "bdsm",
  "card": {
   "mode": "expand",
   "front": "BDSM",
   "clue": "Psychopathy",
   "back": "",
   "points": [
    "B — Boldness",
    "D — Disinhibition",
    "S — Shallowness",
    "M — Meanness"
   ],
   "note": ""
  }
 },
 {
  "id": 189,
  "sourcePage": 5,
  "category": "Eating disorders",
  "entry": "SCOFF",
  "heading": "S — Sick/uncomfortably full; C — Control over eating lost; O — One stone of weight loss; F — Feel fat when thin; F — Food dominates life",
  "expansion": "Eating disorder screen; page note 2+",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "scoff",
  "card": {
   "mode": "expand",
   "front": "SCOFF",
   "clue": "Eating disorder screen",
   "back": "",
   "points": [
    "S — Sick/uncomfortably full",
    "C — Control over eating lost",
    "O — One stone of weight loss",
    "F — Feel fat when thin",
    "F — Food dominates life"
   ],
   "note": "Page note: 2+"
  }
 },
 {
  "id": 190,
  "sourcePage": 5,
  "category": "Eating disorders",
  "entry": "UNDER-rexia",
  "heading": "U — Underweight; N — Nervous about weight gain; D — Distorted perception; E — Exercise, purging, etc.; R — Restricting intake",
  "expansion": "Anorexia",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "underrexia",
  "card": {
   "mode": "expand",
   "front": "UNDER-rexia",
   "clue": "Anorexia",
   "back": "",
   "points": [
    "U — Underweight",
    "N — Nervous about weight gain",
    "D — Distorted perception",
    "E — Exercise, purging, etc.",
    "R — Restricting intake"
   ],
   "note": ""
  }
 },
 {
  "id": 191,
  "sourcePage": 5,
  "category": "Eating disorders",
  "entry": "BOWL-imia",
  "heading": "B — Bingeing; O — Offsetting (purging); W — Weekly >3 mo; L — Linked to self-esteem",
  "expansion": "Bulimia",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "bowlimia",
  "card": {
   "mode": "expand",
   "front": "BOWL-imia",
   "clue": "Bulimia",
   "back": "",
   "points": [
    "B — Bingeing",
    "O — Offsetting (purging)",
    "W — Weekly >3 mo",
    "L — Linked to self-esteem"
   ],
   "note": ""
  }
 },
 {
  "id": 192,
  "sourcePage": 5,
  "category": "Autism",
  "entry": "ASD",
  "heading": "A — Aloneness; S — Sameness; D — Developmental onset",
  "expansion": "Autism",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "asd",
  "card": {
   "mode": "expand",
   "front": "ASD",
   "clue": "Autism",
   "back": "",
   "points": [
    "A — Aloneness",
    "S — Sameness",
    "D — Developmental onset"
   ],
   "note": ""
  }
 },
 {
  "id": 193,
  "sourcePage": 5,
  "category": "ADHD",
  "entry": "DETAILS OFF",
  "heading": "D — Details sloppy; E — Easily distracted; T — Task avoidance; A — Ignores instructions; I — Loses things; L — Sustained attention poor; S — Organization poor; O — Forgetful; F — Fails to finish tasks; second F not separately mapped in prior extraction",
  "expansion": "ADHD inattentive symptoms",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved; source contains an apparent extra F/mapping irregularity",
  "deduplicationKey": "detailsoff",
  "card": {
   "mode": "expand",
   "front": "DETAILS OFF",
   "clue": "ADHD inattentive symptoms",
   "back": "",
   "points": [
    "D — Details sloppy",
    "E — Easily distracted",
    "T — Task avoidance",
    "A — Ignores instructions",
    "I — Loses things",
    "L — Sustained attention poor",
    "S — Organization poor",
    "O — Forgetful",
    "F — Fails to finish tasks",
    "second F not separately mapped in prior extraction"
   ],
   "note": ""
  }
 },
 {
  "id": 194,
  "sourcePage": 5,
  "category": "ADHD",
  "entry": "HE RILED UP",
  "heading": "H — Hyperactive; E — Energetic; R — Running around; I — Interrupts; L — Loud; E — Effusive/talkative; D — Delay intolerant; U — Unseated/up and about; P — Premature answers",
  "expansion": "ADHD hyperactive symptoms",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "heriledup",
  "card": {
   "mode": "expand",
   "front": "HE RILED UP",
   "clue": "ADHD hyperactive symptoms",
   "back": "",
   "points": [
    "H — Hyperactive",
    "E — Energetic",
    "R — Running around",
    "I — Interrupts",
    "L — Loud",
    "E — Effusive/talkative",
    "D — Delay intolerant",
    "U — Unseated/up and about",
    "P — Premature answers"
   ],
   "note": ""
  }
 },
 {
  "id": 195,
  "sourcePage": 5,
  "category": "ADHD",
  "entry": "FIDGETY",
  "heading": "F — Functionally impairing; I — Inattention; D — Disinhibition; G — Greater than normal; E — Exclude other disorders; T — Two or more settings; Y — Young at onset (≤12)",
  "expansion": "ADHD diagnosis",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "fidgety",
  "card": {
   "mode": "expand",
   "front": "FIDGETY",
   "clue": "ADHD diagnosis",
   "back": "",
   "points": [
    "F — Functionally impairing",
    "I — Inattention",
    "D — Disinhibition",
    "G — Greater than normal",
    "E — Exclude other disorders",
    "T — Two or more settings",
    "Y — Young at onset (≤12)"
   ],
   "note": ""
  }
 },
 {
  "id": 196,
  "sourcePage": 5,
  "category": "Dementia",
  "entry": "DIRE",
  "heading": "D — Decline in cognition; I — Impairment; R — Rule out delirium; E — Exclude psych disorders",
  "expansion": "Dementia diagnosis",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "dire",
  "card": {
   "mode": "expand",
   "front": "DIRE",
   "clue": "Dementia diagnosis",
   "back": "",
   "points": [
    "D — Decline in cognition",
    "I — Impairment",
    "R — Rule out delirium",
    "E — Exclude psych disorders"
   ],
   "note": ""
  }
 },
 {
  "id": 197,
  "sourcePage": 5,
  "category": "Dementia",
  "entry": "MA 'N PA",
  "heading": "M — Memory; A — Awareness; N — Neurocognitive deficits; P — Psychiatric; A — Activity",
  "expansion": "Alzheimer's symptoms",
  "auditStatus": "Verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "manpa",
  "card": {
   "mode": "expand",
   "front": "MA 'N PA",
   "clue": "Alzheimer's symptoms",
   "back": "",
   "points": [
    "M — Memory",
    "A — Awareness",
    "N — Neurocognitive deficits",
    "P — Psychiatric",
    "A — Activity"
   ],
   "note": ""
  }
 },
 {
  "id": 198,
  "sourcePage": 1,
  "category": "Norepinephrine",
  "entry": "Locus coeruleus",
  "heading": "Locus coeruleus (being cer-rounded)",
  "expansion": "Norepinephrine section wordplay",
  "auditStatus": "Added during page 1 visual verification; present in original PDF",
  "deduplicationKey": "locuscoeruleus",
  "card": {
   "mode": "recall",
   "front": "Locus coeruleus",
   "clue": "Norepinephrine",
   "back": "Locus coeruleus (being cer-rounded)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 199,
  "sourcePage": 2,
  "category": "Bipolar disorder",
  "entry": "Antidepressants in Bipolar Disorder",
  "heading": "Antidepressants in Bipolar Disorder",
  "expansion": "Not effective! Risk of mania highest from ↑NE",
  "auditStatus": "Added during visual verification of PDF page 2; wording transcribed as printed",
  "deduplicationKey": "antidepressantsinbipolardisorder",
  "card": {
   "mode": "recall",
   "front": "Antidepressants in bipolar disorder",
   "clue": "Bipolar disorder",
   "back": "Not effective!",
   "points": [
    "Risk of mania highest from ↑NE"
   ],
   "note": ""
  }
 },
 {
  "id": 200,
  "sourcePage": 2,
  "category": "Other anxiolytics",
  "entry": "SRIs",
  "heading": "SRIs (broad-spectrum antineurotics)",
  "expansion": "Heading/descriptor printed above Bus-pirone",
  "auditStatus": "Added during visual verification of PDF page 2; source label preserved as printed",
  "deduplicationKey": "sris",
  "card": {
   "mode": "recall",
   "front": "SRIs",
   "clue": "Other anxiolytics",
   "back": "SRIs (broad-spectrum antineurotics)",
   "points": [],
   "note": "",
   "skip": "Section label, not a mnemonic"
  }
 },
 {
  "id": 201,
  "sourcePage": 2,
  "category": "Antidepressants",
  "entry": "Dull-oxetine",
  "heading": "Dull-oxetine, other NRIs",
  "expansion": "Antidepressants section in Analgesics/Antidementia block",
  "auditStatus": "Added during visual verification of PDF page 2; wording transcribed as printed",
  "deduplicationKey": "duloxetine",
  "card": {
   "mode": "recall",
   "front": "Duloxetine (analgesia)",
   "clue": "Analgesics",
   "back": "Dull-oxetine, other NRIs",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 202,
  "sourcePage": 2,
  "category": "Anticonvulsants",
  "entry": "Gaba-PEN-tine",
  "heading": "Gaba-PEN-tine (Pain), pregabalin",
  "expansion": "Anticonvulsants section in Analgesics/Antidementia block",
  "auditStatus": "Added during visual verification of PDF page 2; source wording preserved",
  "deduplicationKey": "gabapentin",
  "card": {
   "mode": "recall",
   "front": "Gabapentin (analgesia)",
   "clue": "Analgesics",
   "back": "Gaba-PEN-tine (Pain), pregabalin",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 203,
  "sourcePage": 2,
  "category": "Antidementia",
  "entry": "ACEIs",
  "heading": "ACEIs",
  "expansion": "Section heading above Done-pezil, River-stigmine, and Galantamine",
  "auditStatus": "Added during visual verification of PDF page 2; heading preserved as printed",
  "deduplicationKey": "aceis",
  "card": {
   "mode": "recall",
   "front": "ACEIs",
   "clue": "Antidementia",
   "back": "",
   "points": [],
   "note": "",
   "skip": "Section heading, not a mnemonic"
  }
 },
 {
  "id": 204,
  "sourcePage": 2,
  "category": "Antidementia",
  "entry": "Galantamine",
  "heading": "Galantamine (medium half-life)",
  "expansion": "Antidementia entry",
  "auditStatus": "Added during visual verification of PDF page 2; wording transcribed as printed",
  "deduplicationKey": "galantamine",
  "card": {
   "mode": "recall",
   "front": "Galantamine",
   "clue": "Antidementia",
   "back": "Galantamine (medium half-life)",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 205,
  "sourcePage": 2,
  "category": "Cannabinoids",
  "entry": "Cannabinoids",
  "heading": "Cannabinoids",
  "expansion": "Section heading visible at the bottom of PDF page 2; no associated mnemonic is visible on this page",
  "auditStatus": "Added during visual verification of PDF page 2; heading only, do not infer missing content",
  "deduplicationKey": "cannabinoids",
  "card": {
   "mode": "expand",
   "front": "Cannabinoids",
   "clue": "Cannabinoids",
   "back": "",
   "points": [
    "Section heading visible at the bottom of PDF page 2",
    "no associated mnemonic is visible on this page"
   ],
   "note": "",
   "skip": "Section heading only; no mnemonic on the page"
  }
 },
 {
  "id": 206,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Psychoanalysis (long and expensive)",
  "heading": "Psychoanalysis (long and expensive)",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "psychoanalysislongandexpensive",
  "card": {
   "mode": "recall",
   "front": "Psychoanalysis",
   "clue": "Psychotherapy",
   "back": "long and expensive",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 207,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Psychodynamic (every patient)",
  "heading": "Psychodynamic (every patient)",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "psychodynamiceverypatient",
  "card": {
   "mode": "recall",
   "front": "Psychodynamic",
   "clue": "Psychotherapy",
   "back": "every patient",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 208,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Supportive therapy (adjustment d/o)",
  "heading": "Supportive therapy (adjustment d/o)",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "supportivetherapyadjustmentdo",
  "card": {
   "mode": "recall",
   "front": "Supportive therapy",
   "clue": "Psychotherapy",
   "back": "adjustment d/o",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 209,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Exposure (PTSD, phobias)",
  "heading": "Exposure (PTSD, phobias)",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "exposureptsdphobias",
  "card": {
   "mode": "recall",
   "front": "Exposure",
   "clue": "Psychotherapy",
   "back": "PTSD, phobias",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 210,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Motivational interviewing (addiction)",
  "heading": "Motivational interviewing (addiction)",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "motivationalinterviewingaddiction",
  "card": {
   "mode": "recall",
   "front": "Motivational interviewing",
   "clue": "Psychotherapy",
   "back": "addiction",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 211,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "ABA (Autism, Behavioral Anomalies)",
  "heading": "ABA (Autism, Behavioral Anomalies)",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "abaautismbehavioralanomalies",
  "card": {
   "mode": "recall",
   "front": "ABA",
   "clue": "Psychotherapy",
   "back": "Autism, Behavioral Anomalies",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 212,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Family therapy",
  "heading": "Family therapy",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "familytherapy",
  "card": {
   "mode": "recall",
   "front": "Family therapy",
   "clue": "Psychotherapy",
   "back": "",
   "points": [],
   "note": "",
   "skip": "Listed without a cue to recall"
  }
 },
 {
  "id": 213,
  "sourcePage": 3,
  "category": "Psychotherapy",
  "entry": "Support groups",
  "heading": "Support groups",
  "expansion": "Type of psychotherapy",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "supportgroups",
  "card": {
   "mode": "recall",
   "front": "Support groups",
   "clue": "Psychotherapy",
   "back": "",
   "points": [],
   "note": "",
   "skip": "Listed without a cue to recall"
  }
 },
 {
  "id": 214,
  "sourcePage": 3,
  "category": "Procedures",
  "entry": "TMS (weaker than ECT but + sfx)",
  "heading": "TMS (weaker than ECT but + sfx)",
  "expansion": "Procedure",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "tmsweakerthanectbutsfx",
  "card": {
   "mode": "recall",
   "front": "TMS",
   "clue": "Procedures",
   "back": "weaker than ECT but + sfx",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 215,
  "sourcePage": 3,
  "category": "Procedures",
  "entry": "Biofeedback (variety of disorders)",
  "heading": "Biofeedback (variety of disorders)",
  "expansion": "Procedure",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "biofeedbackvarietyofdisorders",
  "card": {
   "mode": "recall",
   "front": "Biofeedback",
   "clue": "Procedures",
   "back": "variety of disorders",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 216,
  "sourcePage": 3,
  "category": "Procedures",
  "entry": "Psychosurgery (not used much anymore)",
  "heading": "Psychosurgery (not used much anymore)",
  "expansion": "Procedure",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "psychosurgerynotusedmuchanymore",
  "card": {
   "mode": "recall",
   "front": "Psychosurgery",
   "clue": "Procedures",
   "back": "not used much anymore",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 217,
  "sourcePage": 3,
  "category": "Supplements",
  "entry": "St. John's wort (depression)",
  "heading": "St. John's wort (depression)",
  "expansion": "Supplement",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "stjohnswortdepression",
  "card": {
   "mode": "recall",
   "front": "St. John's wort",
   "clue": "Supplements",
   "back": "depression",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 218,
  "sourcePage": 3,
  "category": "Supplements",
  "entry": "SAMe (depression)",
  "heading": "SAMe (depression)",
  "expansion": "Supplement",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "samedepression",
  "card": {
   "mode": "recall",
   "front": "SAMe",
   "clue": "Supplements",
   "back": "depression",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 219,
  "sourcePage": 3,
  "category": "Supplements",
  "entry": "Omega-3 fatty acids (depression, bipolar)",
  "heading": "Omega-3 fatty acids (depression, bipolar)",
  "expansion": "Supplement",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "omega3fattyacidsdepressionbipolar",
  "card": {
   "mode": "recall",
   "front": "Omega-3 fatty acids",
   "clue": "Supplements",
   "back": "depression, bipolar",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 220,
  "sourcePage": 3,
  "category": "Supplements",
  "entry": "Melatonin (insomnia)",
  "heading": "Melatonin (insomnia)",
  "expansion": "Supplement",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "melatonininsomnia",
  "card": {
   "mode": "recall",
   "front": "Melatonin",
   "clue": "Supplements",
   "back": "insomnia",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 221,
  "sourcePage": 3,
  "category": "Lifestyle",
  "entry": "Nutrition (Mediterranean diet = ↓ depression)",
  "heading": "Nutrition (Mediterranean diet = ↓ depression)",
  "expansion": "Lifestyle",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "nutritionmediterraneandietdepression",
  "card": {
   "mode": "recall",
   "front": "Nutrition",
   "clue": "Lifestyle",
   "back": "Mediterranean diet = ↓ depression",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 222,
  "sourcePage": 3,
  "category": "Lifestyle",
  "entry": "Exercise (yoga in particular)",
  "heading": "Exercise (yoga in particular)",
  "expansion": "Lifestyle",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "exerciseyogainparticular",
  "card": {
   "mode": "recall",
   "front": "Exercise",
   "clue": "Lifestyle",
   "back": "yoga in particular",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 223,
  "sourcePage": 3,
  "category": "Lifestyle",
  "entry": "Sleep (helps with most things)",
  "heading": "Sleep (helps with most things)",
  "expansion": "Lifestyle",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "sleephelpswithmostthings",
  "card": {
   "mode": "recall",
   "front": "Sleep",
   "clue": "Lifestyle",
   "back": "helps with most things",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 224,
  "sourcePage": 3,
  "category": "Lifestyle",
  "entry": "Emotional support animals (why not?)",
  "heading": "Emotional support animals (why not?)",
  "expansion": "Lifestyle",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "emotionalsupportanimalswhynot",
  "card": {
   "mode": "recall",
   "front": "Emotional support animals",
   "clue": "Lifestyle",
   "back": "why not?",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 225,
  "sourcePage": 3,
  "category": "Lifestyle",
  "entry": "Acupuncture (↓ pain, no mental health fx)",
  "heading": "Acupuncture (↓ pain, no mental health fx)",
  "expansion": "Lifestyle",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "acupuncturepainnomentalhealthfx",
  "card": {
   "mode": "recall",
   "front": "Acupuncture",
   "clue": "Lifestyle",
   "back": "↓ pain, no mental health fx",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 226,
  "sourcePage": 3,
  "category": "Lifestyle",
  "entry": "Socializing (helps with most things)",
  "heading": "Socializing (helps with most things)",
  "expansion": "Lifestyle",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "socializinghelpswithmostthings",
  "card": {
   "mode": "recall",
   "front": "Socializing",
   "clue": "Lifestyle",
   "back": "helps with most things",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 227,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "Cathinones (khat, Africa & Middle East)",
  "heading": "Cathinones (khat, Africa & Middle East)",
  "expansion": "Stimulants",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "cathinoneskhatafricamiddleeast",
  "card": {
   "mode": "recall",
   "front": "Cathinones",
   "clue": "Stimulants",
   "back": "khat, Africa & Middle East",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 228,
  "sourcePage": 3,
  "category": "Recreational substances",
  "entry": "Arecoline (betel nut, SE Asia & Pacific)",
  "heading": "Arecoline (betel nut, SE Asia & Pacific)",
  "expansion": "Stimulants",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "arecolinebetelnutseasiapacific",
  "card": {
   "mode": "recall",
   "front": "Arecoline",
   "clue": "Stimulants",
   "back": "betel nut, SE Asia & Pacific",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 229,
  "sourcePage": 3,
  "category": "Other substances",
  "entry": "Inhalants — Solvents",
  "heading": "Solvents (short “head rush,” dangerous)",
  "expansion": "Inhalants",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "inhalantssolvents",
  "card": {
   "mode": "recall",
   "front": "Solvents",
   "clue": "Inhalants",
   "back": "short “head rush,” dangerous",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 230,
  "sourcePage": 3,
  "category": "Other substances",
  "entry": "Inhalants — Anesthetics",
  "heading": "Anesthetics (euphoria, flammable)",
  "expansion": "Inhalants",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "inhalantsanesthetics",
  "card": {
   "mode": "recall",
   "front": "Anesthetics",
   "clue": "Inhalants",
   "back": "euphoria, flammable",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 231,
  "sourcePage": 3,
  "category": "Other substances",
  "entry": "Inhalants — Nitrites",
  "heading": "Nitrites (used during sex, ↓ BP)",
  "expansion": "Inhalants",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "inhalantsnitrites",
  "card": {
   "mode": "recall",
   "front": "Nitrites",
   "clue": "Inhalants",
   "back": "used during sex, ↓ BP",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 232,
  "sourcePage": 3,
  "category": "Other substances",
  "entry": "Steroids",
  "heading": "↑ muscle mass but many med/psych issues, testicular atrophy",
  "expansion": "Steroids",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "steroids",
  "card": {
   "mode": "recall",
   "front": "Steroids",
   "clue": "Other substances",
   "back": "↑ muscle mass but many med/psych issues, testicular atrophy",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 233,
  "sourcePage": 3,
  "category": "Other substances",
  "entry": "“It’s All in the Eyes”",
  "heading": "Dilated pupils = Stimulants; “Pinpoint” pupils = Opioids; Nystagmus = Phencyclidine (PCP); Red eyes = Cannabis",
  "expansion": "Eye findings by substance",
  "auditStatus": "Verified against original PDF page 3 image; source wording preserved",
  "deduplicationKey": "itsallintheeyes",
  "card": {
   "mode": "recall",
   "front": "Eye findings by substance",
   "clue": "Other substances",
   "back": "“It’s All in the Eyes”",
   "points": [
    "Dilated pupils = Stimulants",
    "“Pinpoint” pupils = Opioids",
    "Nystagmus = Phencyclidine (PCP)",
    "Red eyes = Cannabis"
   ],
   "note": ""
  }
 },
 {
  "id": 234,
  "sourcePage": 4,
  "category": "Mental status examination",
  "entry": "A Beautiful Mental Status Always Pleases Customers, Provided Of Course It's Justified",
  "heading": "A Beautiful Mental Status Always Pleases Customers, Provided Of Course It's Justified",
  "expansion": "A Appearance; B Behavior; M Motor; S Speech; A Affect/mood; T Thought process; T Thought content; P Perception; O Orientation; C Cognition; I Insight; J Judgment",
  "auditStatus": "Added/verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "abeautifulmentalstatusalwayspleasescustomersprovidedofcourseitsjustified",
  "card": {
   "mode": "expand",
   "front": "A Beautiful Mental Status Always Pleases Customers, Provided Of Course It's Justified",
   "clue": "Mental status examination",
   "back": "",
   "points": [
    "A Appearance",
    "B Behavior",
    "M Motor",
    "S Speech",
    "A Affect/mood",
    "T Thought process",
    "T Thought content",
    "P Perception",
    "O Orientation",
    "C Cognition",
    "I Insight",
    "J Judgment"
   ],
   "note": "",
   "skip": "Duplicate of entry 144"
  }
 },
 {
  "id": 235,
  "sourcePage": 4,
  "category": "Depression",
  "entry": "5/9 — 2 blue weeks",
  "heading": "5/9 — 2 blue weeks",
  "expansion": "Source note accompanying SIGECAPS",
  "auditStatus": "Added/verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "592blueweeks",
  "card": {
   "mode": "recall",
   "front": "Depression (SIGECAPS): how many, how long?",
   "clue": "Depression",
   "back": "5/9 — 2 blue weeks",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 236,
  "sourcePage": 4,
  "category": "Mania",
  "entry": "3–4/7 — 1 fun week",
  "heading": "3–4/7 — 1 fun week",
  "expansion": "Source note accompanying DIG FAST; hypomania described as DIG FAST lesser/not impairing; mixed episode = ↓ mood + ↑ activity",
  "auditStatus": "Added/verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "3471funweek",
  "card": {
   "mode": "recall",
   "front": "Mania (DIG FAST): how many, how long?",
   "clue": "Mania",
   "back": "3–4/7 — 1 fun week",
   "points": [
    "Hypomania described as DIG FAST lesser/not impairing",
    "mixed episode = ↓ mood + ↑ activity"
   ],
   "note": ""
  }
 },
 {
  "id": 237,
  "sourcePage": 4,
  "category": "Psychosis",
  "entry": "Positive sx = Present = sPecific",
  "heading": "Positive sx = Present = sPecific",
  "expansion": "Source mnemonic contrasting positive and negative symptoms",
  "auditStatus": "Added/verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "positivesxpresentspecific",
  "card": {
   "mode": "recall",
   "front": "Positive symptoms",
   "clue": "Psychosis",
   "back": "Positive sx = Present = sPecific",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 238,
  "sourcePage": 4,
  "category": "Psychosis",
  "entry": "Negative sx = Not present = seNsitive",
  "heading": "Negative sx = Not present = seNsitive",
  "expansion": "Source mnemonic contrasting positive and negative symptoms",
  "auditStatus": "Added/verified against original PDF page 4 image; source wording preserved",
  "deduplicationKey": "negativesxnotpresentsensitive",
  "card": {
   "mode": "recall",
   "front": "Negative symptoms",
   "clue": "Psychosis",
   "back": "Negative sx = Not present = seNsitive",
   "points": [],
   "note": ""
  }
 },
 {
  "id": 239,
  "sourcePage": 5,
  "category": "OCD",
  "entry": "Calm-pulsions",
  "heading": "Calm-pulsions help to calm obsessive thoughts",
  "expansion": "Compulsions help to calm obsessive thoughts",
  "auditStatus": "Added/verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "calmpulsions",
  "card": {
   "mode": "recall",
   "front": "Compulsions",
   "clue": "OCD",
   "back": "Calm-pulsions",
   "points": [
    "Calm-pulsions help to calm obsessive thoughts"
   ],
   "note": ""
  }
 },
 {
  "id": 240,
  "sourcePage": 5,
  "category": "Personality disorders — Cluster A",
  "entry": "A PaSS",
  "heading": "A PaSS",
  "expansion": "P Paranoid; S Schizoid; S Schizotypal",
  "auditStatus": "Added/verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "apass",
  "card": {
   "mode": "expand",
   "front": "A PaSS",
   "clue": "Personality disorders — Cluster A",
   "back": "",
   "points": [
    "P Paranoid",
    "S Schizoid",
    "S Schizotypal"
   ],
   "note": "",
   "skip": "Duplicate of entry 182"
  }
 },
 {
  "id": 241,
  "sourcePage": 5,
  "category": "Personality disorders — Cluster B",
  "entry": "B BAHNed",
  "heading": "B BAHNed",
  "expansion": "B Borderline; A Antisocial; H Histrionic; N Narcissistic",
  "auditStatus": "Added/verified against original PDF page 5 image; source wording preserved",
  "deduplicationKey": "bbahned",
  "card": {
   "mode": "expand",
   "front": "B BAHNed",
   "clue": "Personality disorders — Cluster B",
   "back": "",
   "points": [
    "B Borderline",
    "A Antisocial",
    "H Histrionic",
    "N Narcissistic"
   ],
   "note": "",
   "skip": "Duplicate of entry 183"
  }
 },
 {
  "id": 242,
  "sourcePage": 6,
  "category": "Paranoid personality disorder",
  "entry": "SUSPECT",
  "heading": "SUSPECT",
  "expansion": "S — Spousal infidelity suspected; U — Unforgiving (bears grudges); S — Suspicious; P — Perceives attacks (and reacts quickly); E — Enemy or friend? (suspects associates and friends); C — Confiding in others is feared; T — Threats perceived in benign Events",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "suspect",
  "card": {
   "mode": "expand",
   "front": "SUSPECT",
   "clue": "Paranoid personality disorder",
   "back": "",
   "points": [
    "S — Spousal infidelity suspected",
    "U — Unforgiving (bears grudges)",
    "S — Suspicious",
    "P — Perceives attacks (and reacts quickly)",
    "E — Enemy or friend? (suspects associates and friends)",
    "C — Confiding in others is feared",
    "T — Threats perceived in benign Events"
   ],
   "note": ""
  }
 },
 {
  "id": 243,
  "sourcePage": 6,
  "category": "Schizoid personality disorder",
  "entry": "DISTANT",
  "heading": "DISTANT",
  "expansion": "D — Detached or flattened affect; I — Indifferent to criticism or praise; S — Sexual experiences of little interest; T — Tasks done solitarily; A — Absence of close friends; N — Neither desires nor enjoys close relationships; T — Takes pleasure in few activities",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "distant",
  "card": {
   "mode": "expand",
   "front": "DISTANT",
   "clue": "Schizoid personality disorder",
   "back": "",
   "points": [
    "D — Detached or flattened affect",
    "I — Indifferent to criticism or praise",
    "S — Sexual experiences of little interest",
    "T — Tasks done solitarily",
    "A — Absence of close friends",
    "N — Neither desires nor enjoys close relationships",
    "T — Takes pleasure in few activities"
   ],
   "note": ""
  }
 },
 {
  "id": 244,
  "sourcePage": 6,
  "category": "Schizotypal personality disorder",
  "entry": "ME PECULIAR",
  "heading": "ME PECULIAR",
  "expansion": "M — Magical thinking; E — Experiences unusual perceptions; P — Paranoid ideation; E — Eccentric behavior or appearance; C — Constricted or inappropriate affect; U — Unusual thinking or speech; L — Lacks close friends; I — Ideas of reference; A — Anxiety in social situations; R — Rule out psychotic or pervasive developmental disorders",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "mepeculiar",
  "card": {
   "mode": "expand",
   "front": "ME PECULIAR",
   "clue": "Schizotypal personality disorder",
   "back": "",
   "points": [
    "M — Magical thinking",
    "E — Experiences unusual perceptions",
    "P — Paranoid ideation",
    "E — Eccentric behavior or appearance",
    "C — Constricted or inappropriate affect",
    "U — Unusual thinking or speech",
    "L — Lacks close friends",
    "I — Ideas of reference",
    "A — Anxiety in social situations",
    "R — Rule out psychotic or pervasive developmental disorders"
   ],
   "note": ""
  }
 },
 {
  "id": 245,
  "sourcePage": 6,
  "category": "Antisocial personality disorder",
  "entry": "CORRUPT",
  "heading": "CORRUPT",
  "expansion": "C — Cannot conform to law; O — Obligations ignored; R — Reckless disregard for safety; R — Remorseless; U — Underhanded (deceitful); P — Planning insufficient (impulsive); T — Temper (irritable and aggressive)",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "corrupt",
  "card": {
   "mode": "expand",
   "front": "CORRUPT",
   "clue": "Antisocial personality disorder",
   "back": "",
   "points": [
    "C — Cannot conform to law",
    "O — Obligations ignored",
    "R — Reckless disregard for safety",
    "R — Remorseless",
    "U — Underhanded (deceitful)",
    "P — Planning insufficient (impulsive)",
    "T — Temper (irritable and aggressive)"
   ],
   "note": ""
  }
 },
 {
  "id": 246,
  "sourcePage": 6,
  "category": "Borderline personality disorder",
  "entry": "IMPULSIVE",
  "heading": "IMPULSIVE",
  "expansion": "I — Impulsive; M — Moodiness; P — Paranoia or dissociation under stress; U — Unstable self-image; L — Labile intense relationships; S — Suicidal gestures; I — Inappropriate anger; V — Vulnerability to abandonment; E — Emptiness (feelings of)",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "impulsive",
  "card": {
   "mode": "expand",
   "front": "IMPULSIVE",
   "clue": "Borderline personality disorder",
   "back": "",
   "points": [
    "I — Impulsive",
    "M — Moodiness",
    "P — Paranoia or dissociation under stress",
    "U — Unstable self-image",
    "L — Labile intense relationships",
    "S — Suicidal gestures",
    "I — Inappropriate anger",
    "V — Vulnerability to abandonment",
    "E — Emptiness (feelings of)"
   ],
   "note": ""
  }
 },
 {
  "id": 247,
  "sourcePage": 6,
  "category": "Borderline personality disorder",
  "entry": "DESPAIRER",
  "heading": "DESPAIRER",
  "expansion": "D — Disturbance of identity; E — Emotionally labile; S — Suicidal behavior; P — Paranoia or dissociation; A — Abandonment (fear of); I — Impulsive; R — Relationships unstable; E — Emptiness (feelings of)",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "despairer",
  "card": {
   "mode": "expand",
   "front": "DESPAIRER",
   "clue": "Borderline personality disorder",
   "back": "",
   "points": [
    "D — Disturbance of identity",
    "E — Emotionally labile",
    "S — Suicidal behavior",
    "P — Paranoia or dissociation",
    "A — Abandonment (fear of)",
    "I — Impulsive",
    "R — Relationships unstable",
    "E — Emptiness (feelings of)"
   ],
   "note": ""
  }
 },
 {
  "id": 248,
  "sourcePage": 6,
  "category": "Histrionic personality disorder",
  "entry": "PRAISE ME",
  "heading": "PRAISE ME",
  "expansion": "P — Provocative or seductive behavior; R — Relationships considered more intimate than they are; A — Attention (need to be the center of); I — Influenced easily; S — Style of speech (impressionistic, lacking detail); E — Emotions (rapidly shifting, shallow); M — Make up (physical appearance used to draw attention to self); E — Emotions exaggerated",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "praiseme",
  "card": {
   "mode": "expand",
   "front": "PRAISE ME",
   "clue": "Histrionic personality disorder",
   "back": "",
   "points": [
    "P — Provocative or seductive behavior",
    "R — Relationships considered more intimate than they are",
    "A — Attention (need to be the center of)",
    "I — Influenced easily",
    "S — Style of speech (impressionistic, lacking detail)",
    "E — Emotions (rapidly shifting, shallow)",
    "M — Make up (physical appearance used to draw attention to self)",
    "E — Emotions exaggerated"
   ],
   "note": ""
  }
 },
 {
  "id": 249,
  "sourcePage": 6,
  "category": "Histrionic personality disorder",
  "entry": "ACTRESSS",
  "heading": "ACTRESSS",
  "expansion": "A — Appearance focused; C — Center of attention; T — Theatrical; R — Relationships (believed to be more intimate than they are); E — Easily influenced; S — Seductive behavior; S — Shallow emotions; S — Speech (impressionistic and vague)",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "actresss",
  "card": {
   "mode": "expand",
   "front": "ACTRESSS",
   "clue": "Histrionic personality disorder",
   "back": "",
   "points": [
    "A — Appearance focused",
    "C — Center of attention",
    "T — Theatrical",
    "R — Relationships (believed to be more intimate than they are)",
    "E — Easily influenced",
    "S — Seductive behavior",
    "S — Shallow emotions",
    "S — Speech (impressionistic and vague)"
   ],
   "note": ""
  }
 },
 {
  "id": 250,
  "sourcePage": 6,
  "category": "Narcissistic personality disorder",
  "entry": "GRANDIOSE",
  "heading": "GRANDIOSE",
  "expansion": "G — Grandiose; R — Requires attention; A — Arrogant; N — Need to be special; D — Dreams of success and power; I — Interpersonally exploitative; O — Others (unable to recognize feelings/needs of); S — Sense of entitlement; E — Envious",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "grandiose",
  "card": {
   "mode": "expand",
   "front": "GRANDIOSE",
   "clue": "Narcissistic personality disorder",
   "back": "",
   "points": [
    "G — Grandiose",
    "R — Requires attention",
    "A — Arrogant",
    "N — Need to be special",
    "D — Dreams of success and power",
    "I — Interpersonally exploitative",
    "O — Others (unable to recognize feelings/needs of)",
    "S — Sense of entitlement",
    "E — Envious"
   ],
   "note": ""
  }
 },
 {
  "id": 251,
  "sourcePage": 6,
  "category": "Avoidant personality disorder",
  "entry": "CRINGES",
  "heading": "CRINGES",
  "expansion": "C — Criticism or rejection preoccupies thoughts in social situations; R — Restraint in relationships due to fear of shame; I — Inhibited in new relationships; N — Needs to be sure of being liked before engaging socially; G — Gets around occupational activities with need for interpersonal contact; E — Embarrassment prevents new activity or taking risks; S — Self viewed as unappealing or inferior",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "cringes",
  "card": {
   "mode": "expand",
   "front": "CRINGES",
   "clue": "Avoidant personality disorder",
   "back": "",
   "points": [
    "C — Criticism or rejection preoccupies thoughts in social situations",
    "R — Restraint in relationships due to fear of shame",
    "I — Inhibited in new relationships",
    "N — Needs to be sure of being liked before engaging socially",
    "G — Gets around occupational activities with need for interpersonal contact",
    "E — Embarrassment prevents new activity or taking risks",
    "S — Self viewed as unappealing or inferior"
   ],
   "note": ""
  }
 },
 {
  "id": 252,
  "sourcePage": 6,
  "category": "Dependent personality disorder",
  "entry": "RELIANCE",
  "heading": "RELIANCE",
  "expansion": "R — Reassurance required; E — Expressing disagreement difficult; L — Life responsibilities assumed by others; I — Initiating projects difficult; A — Alone (feels helpless and uncomfortable when alone); N — Nurturance (goes to excessive lengths to obtain); C — Companionship sought urgently when a relationship ends; E — Exaggerated fears of being left to care for self",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "reliance",
  "card": {
   "mode": "expand",
   "front": "RELIANCE",
   "clue": "Dependent personality disorder",
   "back": "",
   "points": [
    "R — Reassurance required",
    "E — Expressing disagreement difficult",
    "L — Life responsibilities assumed by others",
    "I — Initiating projects difficult",
    "A — Alone (feels helpless and uncomfortable when alone)",
    "N — Nurturance (goes to excessive lengths to obtain)",
    "C — Companionship sought urgently when a relationship ends",
    "E — Exaggerated fears of being left to care for self"
   ],
   "note": ""
  }
 },
 {
  "id": 253,
  "sourcePage": 6,
  "category": "Obsessive-compulsive personality disorder",
  "entry": "SCRIMPER",
  "heading": "SCRIMPER",
  "expansion": "S — Stubborn; C — Cannot discard worthless objects; R — Rule obsessed; I — Inflexible; M — Miserly; P — Perfectionist; E — Excludes leisure due to devotion to work; R — Reluctant to delegate to others",
  "auditStatus": "Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved",
  "deduplicationKey": "scrimper",
  "card": {
   "mode": "expand",
   "front": "SCRIMPER",
   "clue": "Obsessive-compulsive personality disorder",
   "back": "",
   "points": [
    "S — Stubborn",
    "C — Cannot discard worthless objects",
    "R — Rule obsessed",
    "I — Inflexible",
    "M — Miserly",
    "P — Perfectionist",
    "E — Excludes leisure due to devotion to work",
    "R — Reluctant to delegate to others"
   ],
   "note": ""
  }
 }
];
