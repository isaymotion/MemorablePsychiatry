import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cards import D, cards, norm
R='recall'; E='expand'
# id: (mode, front, clue, back, points, note)   None = keep default; '' = clear
O={
2:(R,None,'Serotonin',None,None,''),
3:(R,None,None,'DOPAMINE',None,None),
4:(R,None,None,None,'',None),6:(R,None,None,None,'',None),7:(R,None,None,None,'',None),8:(R,None,None,None,'',None),
5:(R,None,None,None,'','Printed as “-Sx: Mesocortical” in the source'),
10:(R,None,None,None,None,''),11:(R,None,None,None,None,''),12:(R,None,None,None,None,''),
13:(R,None,None,None,'','Source line above reads “You beta have 1 heart and 2 lungs”'),
15:(R,'Anticholinergic toxidrome','Acetylcholine','',None,None),
16:(R,'Nicotinic','Acetylcholine','Nic’s muscle memory','',None),
17:(R,'H₁ receptor','Histamine','H₁S+A-mine',None,None),
19:(R,'Mu receptor','Opioids','Mu for morphine!','',''),
20:(R,'GABA',None,None,'',None),21:(R,'Glutamate',None,None,'',None),
23:(R,'Orexin',None,'Go-rex-in',None,None),
39:(R,'TCAs',None,'Trans, Chans, and Ans',None,''),
45:(R,None,None,None,None,''),46:(R,None,None,None,None,''),
56:(E,None,'Injectable (IM) antipsychotics',None,None,None),
57:(E,None,'Long-acting injectable antipsychotics',None,None,None),
58:(E,None,'Lithium adverse effects','',None,'Target level ≈ 1'),
59:(E,None,'Valproate adverse effects','',None,'Target dose note: 20 mg/kg/day (wt in lbs × 10); target level ≈ 100'),
61:(E,None,'Carbamazepine adverse effects','',None,'Target level ≈ 10'),
62:(R,'Lamotrigine for bipolar depression','Mood stabilizers','less like a lion and more like a lamb','',None),
63:(R,'Lamotrigine: rash','Mood stabilizers','Lamot-itch-gine',None,None),
64:(R,'Valproate + lamotrigine','Mood stabilizers','Val-hal-la',None,None),
65:(R,'Topiramate','Mood stabilizers','Dope-iramate',None,None),
66:(R,'Gabapentin (mood stabilizers)','Mood stabilizers','Gaba-PEN-tin',None,None),
67:(R,None,None,'“maybe” mood stabilizer','',None),
68:(R,'Which antipsychotics are antimanic?','Bipolar disorder','Antimanic = All of them',None,None),
69:(R,'Antipsychotics for bipolar depression','Bipolar disorder','Carries quiet, low, and old',None,'Printed as “Antidepressivo = Carries quiet, low, and old”'),
72:(E,None,'Long-acting benzodiazepines','','Chlor-diaz-epoxide; Diaz-epam','Note: “OK w/ liver dysfx (Outside The Liver)”'),
73:(R,'Buspirone','Other anxiolytics','Bus-pirone (missing the bus)','GAD',None),
74:(R,'Gabapentin (anxiolytic)','Other anxiolytics','Gaba-PEN-tin','Pain; Epilepsy; Nervous','Pregabalin association also mentioned'),
75:(R,'Pregabalin','Other anxiolytics','Pregaba-lean','faster lean-er gabapentin',''),
76:(R,'Propranolol','Other anxiolytics','Pro-ban-it-all','perform anx, bans all β',''),
77:(R,'Prazosin','Other anxiolytics','Pr-a-zos-in','α-1 inhibitor, ↓ nightmares',''),
78:(R,'Diphenhydramine',None,'Diphen-H₁-dramine',None,None),
79:(R,'Hydroxyzine',None,'H₁-drowsy-zine',None,None),
82:(R,'Orexin antagonist (hypnotic)',None,'Soothe-orexant','',None),
83:(R,'Melatonin',None,'Mela-turn-in','turn in for the night',''),
85:(R,'Methylphenidate',None,'Methylphe-N-i-DA-te',None,None),
86:(R,'Amphetamines',None,'Amp-phetamines',None,None),
87:(R,'Atomoxetine',None,'Atom-oxetine','NRI, smaller effects',''),
88:(R,'Clonidine and guanfacine',None,'Cl-awn-idine and gu-awn-facine','make you yawn and put weight on',''),
89:(R,'Modafinil',None,'mo’ time for da final','',''),
90:(R,'Codeine',None,'Low-deine','Low-potency opioid',''),
91:(R,'Tramadol',None,'tram it all in = multiple NTs','',''),
92:(R,'Meperidine',None,'Me-pair-idine','pairs with other NTs',''),
93:(R,'Hydromorphone',None,'Mighty Morphone Power Rangers','',''),
94:(R,'Fentanyl',None,'Vent-any-l (you’ll need a vent-ilator)','',''),
95:(R,'NSAIDs',None,'Nephrons/Stomach Are Incidentally Damaged','','Sheet notes ↓ COX-1 (stomach) and COX-2 (pain)'),
96:(R,'COX-2 inhibitors',None,'Select-coxib','select-ive for COX-2',''),
97:(R,'Aspirin',None,'Ass-pair-en','an ass to a pair of en-zymes',''),
98:(R,'Acetaminophen',None,'Have acet','liver toxicity; overdose → N-acetylcysteine',None),
99:(R,'Donepezil',None,None,'',''),
100:(R,'Rivastigmine',None,'River-stigmine','fast like a river',''),
101:(R,'Memantine',None,'Mem-antine','hold onto mem-ories',''),
102:(E,None,None,'',None,'Printed as “Shifts & SHIVERS”'),
104:(R,'NMS treatment','Toxic states','Dan the Bro with dance FEVER','Dan — Dantrolene; Bro — Bromocriptine',''),
107:(R,'TCA overdose / wide QRS','Toxic states','bi-car runs over tricycle','Sodium bicarbonate',''),
108:(R,'High blood pressure / hypertensive crisis','Drug interactions','Proposing to Tyra Mine on Maui over wines and cheeses','',''),
109:(R,'Caffeine',None,'brings you out of a-den-osine','',None),
110:(R,'Varenicline','Smoking cessation','Very-nic-clean (clean from nic-otine)','',None),
111:(R,'Nicotine replacement',None,'Nico-team replacement (2+ forms)','',None),
112:(R,'Bupropion for smoking cessation',None,'remember budane lighter','',None),
113:(R,'MDMA / ecstasy',None,'XTC = Oxytocin, Bruxism','',''),
114:(R,'Cocaine',None,'Stronger Ritalin','',''),
115:(R,'Cocaine: cardiovascular effect',None,'Cocaine constricts coronaries','',''),
116:(R,'Methamphetamine',None,'Stronger Adderall','',None),
117:(R,'Naltrexone for alcohol use disorder',None,'“removes the carrot” = best!','',None),
118:(R,'Disulfiram for alcohol use disorder',None,'“introduces a stick” = not as good','',None),
119:(R,'Acamprosate for alcohol use disorder',None,'A-cam-prosate (relaxing like camping)','',None),
120:(R,'Benzodiazepine use disorder: how fast to taper?','Benzodiazepine use disorder','Break-up rule: 1 mo to quit / 1 yr on a benzo','',None),
121:(R,'Naloxone',None,'Nal-blocks-one (OD rescue med)','',None),
122:(R,'Methadone',None,'Meth-ad-one (half-life of 1 day)','',None),
123:(R,'Buprenorphine',None,'Bup-renorphine boops the morphine','partial agonist',None),
124:(R,'Naltrexone for opioid use disorder',None,'Nal-trex-one (long trek of getting sober)','',None),
125:(R,'LSD',None,'Lasts a Semi-Day','long half-life',None),
128:(R,'THC',None,'The High Chemical','',None),
129:(R,'CBD',None,'Cannabis Bringer Downer','',None),
130:(R,'Sativa',None,'S-active-a (activating)','',None),
131:(R,'Indica',None,'Indica (sedating like book index)','',None),
132:(R,'GHB',None,'GHB Has Both','stimulant + depressant effects',None),
133:(R,'Inducers vs inhibitors: effect on drug levels',None,'INducers bring Down, INhibitors raise High','',None),
134:(R,'Enzyme inducers',None,'Carb and Barb','Carbamazepine; Phenobarbital',None),
135:(R,'Enzyme inhibitors',None,'Big Freaking Problems','Bupropion; Fluoxetine; Paroxetine',None),
136:(R,'Smoking and CYP1A2',None,'Smoking induces 1A2','Antipsychotics and Antidepressants',None),
137:(R,'Major drug-drug interactions',None,'I Can Have Fun Heartily Out Smarting Warring Drugs','','The source gives this mnemonic without an expansion'),
138:(R,'OTC interactions',None,'NAGging WORry','Nicotine; Alcohol; Grapefruit juice; St. John\'s WORt',None),
139:(R,'Renally metabolized psych drugs',None,'GAL','Gabapentin; Acamprosate; Lithium',None),
140:(R,'CBT',None,'Can\'t Be Topped','Cognitive behavioral therapy',None),
141:(R,'DBT',None,'De-Borderline Therapy','Dialectical behavior therapy',None),
142:(R,'ECT',None,'“shocking effective”','Electroconvulsive therapy',None),
144:(E,None,'MSE components',None,'A — Appearance; B — Behavior; M — Motor; S — Speech; A — Affect and mood; T — Thought process; T — Thought content; P — Perception; O — Orientation; C — Cognition; I — Insight; J — Judgment',None),
152:(E,None,'Mood assessment','',None,'“Reactivity” also listed separately'),
153:(E,None,'Depression','',None,'Source note: “5/9 — 2 blue weeks”'),
155:(E,None,'Mania','',None,'Source note: “3–4/7 — 1 fun week”'),
157:(R,'Schizophrenia: duration','Schizophrenia','2-4-6-ophrenia','2 symptoms for at least 6 months',''),
161:(E,None,'Addiction concept','','Repeated use of Reinforcers (positive) despite negative Repercussions',None),
162:(E,None,'Addiction criteria','','Time spent; 2+ symptoms; Cravings; Unable to cut down; Tolerance; Dangerous use; Others affected; Withdrawal; Neglecting roles; Problems resulting; Activities given up; Larger amounts or for longer','Exact letter-to-item mapping is unclear in the source'),
165:(E,None,'Generalized anxiety disorder','','EGADS — Excessive, Generalized, Anxiety, Daily, Six or more months; MISERA — Muscle tension, Irritability, Sleep, Energy, Restlessness, Attention (3+ sx)',None),
166:(E,None,'Panic attack symptoms','','STUDENTS — Sweating, Trembling, Unsteadiness, Dissociation, Elevated heart rate, Nausea, Tingling, Shortness of breath; Fear C\'s — fear of dying etc., Chest pain, Chills, Choking',None),
171:(E,None,'OCD spectrum','','Tic; trichotillomania; sick (hypochondriasis); body dysmorphic',None),
172:(R,'Hypochondriasis',None,'Hypo-conned-riasis','Patient believes doctor is being conned by normal signs & lab findings',''),
173:(E,None,'Tics','','Transient Irresistible Contraction',None),
174:(R,'Tourette syndrome',None,'Two-rette syndrome','Two forms — motor + vocal',None),
176:(R,'PTSD treatment',None,'Prazosin / Therapy / Serotonin','',''),
181:(R,'Malingering vs factitious disorder',None,'MALingering Always Leaves, FACtitious Always Comes back','',''),
182:(E,None,'Cluster A personality disorders',None,None,None),
183:(E,None,'Cluster B personality disorders',None,None,None),
184:(E,None,'Cluster C personality disorders',None,None,None),
186:(E,None,'Borderline PD treatment',None,None,None),
189:(E,None,'Eating disorder screen','',None,'Page note: 2+'),
198:(R,None,None,None,None,''),
199:(R,'Antidepressants in bipolar disorder',None,'Not effective!','Risk of mania highest from ↑NE',None),
201:(R,'Duloxetine (analgesia)','Analgesics',None,None,''),
202:(R,'Gabapentin (analgesia)','Analgesics',None,None,''),
204:(R,None,None,None,'',None),
227:(R,'Cathinones','Stimulants','khat, Africa & Middle East','',''),
228:(R,'Arecoline','Stimulants','betel nut, SE Asia & Pacific','',''),
229:(R,'Solvents','Inhalants','short “head rush,” dangerous','',''),
230:(R,'Anesthetics','Inhalants','euphoria, flammable','',''),
231:(R,'Nitrites','Inhalants','used during sex, ↓ BP','',''),
232:(R,None,None,None,'',None),
80:(R,None,None,'',None,None),
233:(R,'Eye findings by substance','Other substances','“It’s All in the Eyes”',None,None),
235:(R,'Depression (SIGECAPS): how many, how long?','Depression','5/9 — 2 blue weeks','',''),
236:(R,'Mania (DIG FAST): how many, how long?','Mania','3–4/7 — 1 fun week','Hypomania described as DIG FAST lesser/not impairing; mixed episode = ↓ mood + ↑ activity',''),
237:(R,'Positive symptoms','Psychosis','Positive sx = Present = sPecific','',''),
238:(R,'Negative symptoms','Psychosis','Negative sx = Not present = seNsitive','',''),
239:(R,'Compulsions','OCD','Calm-pulsions','Calm-pulsions help to calm obsessive thoughts',None),
}
# parenthetical facts: "X (Y)" -> front X, back Y
for i in list(range(206,212))+list(range(214,227)):
    O[i]='paren'
EXCLUDE={169:'Duplicate of entry 239',200:'Section label, not a mnemonic',203:'Section heading, not a mnemonic',205:'Section heading only; no mnemonic on the page',
 212:'Listed without a cue to recall',213:'Listed without a cue to recall',234:'Duplicate of entry 144',240:'Duplicate of entry 182',241:'Duplicate of entry 183'}

def split(s): return [p.strip() for p in s.split(';') if p.strip()] if s else []
out=[]
for e in D:
    c=dict(cards[e['id']]); mode=None
    o=O.get(e['id'])
    if o=='paren':
        m=re.match(r'^(.*?)\s*\((.*)\)\s*$',e['heading'])
        c.update(q=m.group(1),hint=e['category'],a=m.group(2),detail='',note=''); mode=R
    elif o:
        mode=o[0]
        for k,v in zip(['q','hint','a','detail','note'],o[1:]):
            if v is not None: c[k]=v
    if not mode: mode = E if (not c['a'] and c['detail']) else R
    if not (o and o!='paren' and o[5] is not None): c['note']=''
    if e['id'] in (58,59,61,152,153,155,189): c['detail']=e['heading']
    card={'mode':mode,'front':c['q'],'clue':c['hint'] if norm(c['hint'])!=norm(c['q']) else '','back':c['a'],'points':split(c['detail']),'note':c['note']}
    if mode==E and not card['clue']: card['clue']=e['category']
    if e['id'] in EXCLUDE: card['skip']=EXCLUDE[e['id']]
    e2=dict(e); e2['card']=card; out.append(e2)

PD=[
('Paranoid personality disorder','SUSPECT','S — Spousal infidelity suspected; U — Unforgiving (bears grudges); S — Suspicious; P — Perceives attacks (and reacts quickly); E — Enemy or friend? (suspects associates and friends); C — Confiding in others is feared; T — Threats perceived in benign Events'),
('Schizoid personality disorder','DISTANT','D — Detached or flattened affect; I — Indifferent to criticism or praise; S — Sexual experiences of little interest; T — Tasks done solitarily; A — Absence of close friends; N — Neither desires nor enjoys close relationships; T — Takes pleasure in few activities'),
('Schizotypal personality disorder','ME PECULIAR','M — Magical thinking; E — Experiences unusual perceptions; P — Paranoid ideation; E — Eccentric behavior or appearance; C — Constricted or inappropriate affect; U — Unusual thinking or speech; L — Lacks close friends; I — Ideas of reference; A — Anxiety in social situations; R — Rule out psychotic or pervasive developmental disorders'),
('Antisocial personality disorder','CORRUPT','C — Cannot conform to law; O — Obligations ignored; R — Reckless disregard for safety; R — Remorseless; U — Underhanded (deceitful); P — Planning insufficient (impulsive); T — Temper (irritable and aggressive)'),
('Borderline personality disorder','IMPULSIVE','I — Impulsive; M — Moodiness; P — Paranoia or dissociation under stress; U — Unstable self-image; L — Labile intense relationships; S — Suicidal gestures; I — Inappropriate anger; V — Vulnerability to abandonment; E — Emptiness (feelings of)'),
('Borderline personality disorder','DESPAIRER','D — Disturbance of identity; E — Emotionally labile; S — Suicidal behavior; P — Paranoia or dissociation; A — Abandonment (fear of); I — Impulsive; R — Relationships unstable; E — Emptiness (feelings of)'),
('Histrionic personality disorder','PRAISE ME','P — Provocative or seductive behavior; R — Relationships considered more intimate than they are; A — Attention (need to be the center of); I — Influenced easily; S — Style of speech (impressionistic, lacking detail); E — Emotions (rapidly shifting, shallow); M — Make up (physical appearance used to draw attention to self); E — Emotions exaggerated'),
('Histrionic personality disorder','ACTRESSS','A — Appearance focused; C — Center of attention; T — Theatrical; R — Relationships (believed to be more intimate than they are); E — Easily influenced; S — Seductive behavior; S — Shallow emotions; S — Speech (impressionistic and vague)'),
('Narcissistic personality disorder','GRANDIOSE','G — Grandiose; R — Requires attention; A — Arrogant; N — Need to be special; D — Dreams of success and power; I — Interpersonally exploitative; O — Others (unable to recognize feelings/needs of); S — Sense of entitlement; E — Envious'),
('Avoidant personality disorder','CRINGES','C — Criticism or rejection preoccupies thoughts in social situations; R — Restraint in relationships due to fear of shame; I — Inhibited in new relationships; N — Needs to be sure of being liked before engaging socially; G — Gets around occupational activities with need for interpersonal contact; E — Embarrassment prevents new activity or taking risks; S — Self viewed as unappealing or inferior'),
('Dependent personality disorder','RELIANCE','R — Reassurance required; E — Expressing disagreement difficult; L — Life responsibilities assumed by others; I — Initiating projects difficult; A — Alone (feels helpless and uncomfortable when alone); N — Nurturance (goes to excessive lengths to obtain); C — Companionship sought urgently when a relationship ends; E — Exaggerated fears of being left to care for self'),
('Obsessive-compulsive personality disorder','SCRIMPER','S — Stubborn; C — Cannot discard worthless objects; R — Rule obsessed; I — Inflexible; M — Miserly; P — Perfectionist; E — Excludes leisure due to devotion to work; R — Reluctant to delegate to others'),
]
nid=max(e['id'] for e in out)+1
for dis,mn,ex in PD:
    out.append({'id':nid,'sourcePage':6,'category':dis,'entry':mn,'heading':mn,'expansion':ex,
      'auditStatus':'Transcribed from Baskaran M., “Mnemonics for personality disorders,” TNNMC JMHN Vol V, Issue 1, Jan–Jun 2017, pp. 43–44; source wording preserved',
      'deduplicationKey':norm(mn),
      'card':{'mode':E,'front':mn,'clue':dis,'back':'','points':split(ex),'note':''}})
    nid+=1
SOURCES={1:{'label':'Page 1','title':'Psychopharmacology','short':'Psychopharm'},
2:{'label':'Page 2','title':'Mood Stabilizers & Other Psychopharm','short':'Mood stabilizers'},
3:{'label':'Page 3','title':'Toxic States & Substance Use','short':'Toxic states'},
4:{'label':'Page 4','title':'Psychiatric Assessment & Major Disorders','short':'Assessment'},
5:{'label':'Page 5','title':'Anxiety, OCD, Personality & More','short':'Anxiety & more'},
6:{'label':'PD set','title':'Personality Disorders (Baskaran, 2017)','short':'Personality disorders','cite':'Baskaran M. Mnemonics for personality disorders. TNNMC Journal of Mental Health Nursing. 2017;5(1):43–44.'}}
js='/* Mnemonic database. Source fields (entry, heading, expansion, category, sourcePage, auditStatus) keep the\n   source wording. `card` says how the flashcard and quiz show it: mode "recall" = front is the topic, recall the\n   mnemonic; mode "expand" = front is the mnemonic, recall what it stands for. `skip` keeps an entry out of decks. */\n'
js+='window.MNEMONIC_SOURCES = '+json.dumps(SOURCES,ensure_ascii=False,indent=1)+';\n'
js+='window.MNEMONICS = '+json.dumps(out,ensure_ascii=False,indent=1)+';\n'
open(sys.argv[1],'w').write(js)
print(len(out),'entries;',sum(1 for e in out if 'skip' in e['card']),'skipped')
if len(sys.argv)>2:
  for e in out:
    c=e['card'];print(e['id'],c['mode'][0],'|',c['front'],'|',c['clue'],'||',c['back'],'|',' ; '.join(c['points'])[:70],'|',c['note'][:40],'SKIP' if 'skip' in c else '')
