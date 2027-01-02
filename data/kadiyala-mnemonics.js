/* Set 8: more mnemonics from Kadiyala PK, "Mnemonics for diagnostic criteria of DSM V mental disorders: a scoping review",
   General Psychiatry 2020;33:e100109 (CC BY-NC 4.0). This file is edited by hand.
   About 120 mnemonics from the same review are already in set 7 (data/dsm-mnemonics.js, synced from DSMVapp); they are not repeated here.
     CARDS  (ids 4001+): mnemonics that were missing and whose letters were confirmed in a source (named in src).
     NAMES  (ids 4101+): one entry per disorder listing the mnemonics the review gives by name only. Their letters are NOT
                         filled in, because the review does not print them. They stay in Browse and search, out of decks and quizzes.
   To promote a name to a card: read the letters in the cited original, add a CARDS row with the next free id, and delete the name.
   Ids must stay stable: ratings and hearts are saved by id. */
(function () {
  var REVIEW = 'Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)';
  var CH = {
    1: 'Neurodevelopmental Disorders', 2: 'Schizophrenia Spectrum and Other Psychotic Disorders', 3: 'Bipolar and Related Disorders',
    4: 'Depressive Disorders', 5: 'Anxiety Disorders', 6: 'Obsessive-Compulsive and Related Disorders', 7: 'Trauma- and Stressor-Related Disorders',
    10: 'Feeding and Eating Disorders', 12: 'Sleep-Wake Disorders', 15: 'Disruptive, Impulse-Control, and Conduct Disorders',
    16: 'Substance-Related and Addictive Disorders', 17: 'Neurocognitive Disorders', 18: 'Personality Disorders',
    21: 'Medication-Induced Movement Disorders and Other Adverse Effects of Medication'
  };
  function cat(n) { return 'Ch ' + n + ' · ' + CH[n]; }   // same wording as set 7, so the topic filters line up

  var CARDS = [
    { id: 4001, ch: 4, name: 'IN SAD CAGES', topic: 'Major depressive episode: all nine symptoms', rule: '5 of 9 for 2 weeks, including mood or interest',
      letters: [['IN', 'Interest', 'Loss of interest or pleasure; one of the two core symptoms'], ['S', 'Sleep', 'Insomnia or hypersomnia'], ['A', 'Appetite', 'Appetite or weight change'],
        ['D', 'Depressed mood', 'The other core symptom'], ['C', 'Concentration', 'Or indecisiveness'], ['A', 'Activity', 'Psychomotor agitation or retardation, observable by others'],
        ['G', 'Guilt', 'Or worthlessness'], ['E', 'Energy', 'Fatigue or loss of energy'], ['S', 'Suicide', 'Recurrent thoughts of death, suicidal ideation, a plan or an attempt']],
      caveat: 'IN is **one** item, so the letters give nine symptoms. At least one of the five must be **depressed mood** or **loss of interest**. Distress or impairment, and ruling out a past manic or hypomanic episode, are not in the letters.',
      src: 'Rund & Hutzler 1983, Am J Psychiatry 140:641 (original not seen); letters as given in J Emerg Med 2008, Screening for Depression in Emergency Department Patients; listed in ' + REVIEW },
    { id: 4002, ch: 4, name: 'SIGECA', topic: 'Persistent depressive disorder: SIGECAPS cut down to the six Criterion B symptoms', rule: 'Depressed mood + 2 of 6 for 2 years; never well >2 months',
      letters: [['S', 'Sleep', 'Insomnia or hypersomnia'], ['I', 'Low self-esteem', 'Replaces “interest decreased”'], ['G', 'Hopelessness', 'Replaces “guilt”'],
        ['E', 'Energy', 'Low energy or fatigue'], ['C', 'Concentration', 'Or difficulty making decisions'], ['A', 'Appetite', 'Poor appetite or overeating']],
      caveat: 'I and G **do not match their words**: the trick is to drop P and S from SIGECAPS, then swap **interest → low self-esteem** and **guilt → hopelessness**. Depressed mood is required on top. Duration is **1 year** in children and adolescents.',
      src: 'Carandang & Martin 2009, in Treating Child and Adolescent Depression, as explained in ' + REVIEW },
    { id: 4003, ch: 5, name: 'AND I C REST', topic: 'Generalized anxiety disorder: three core features, then the six symptoms', rule: 'AND (all 3) + 3 of 6 from I C REST (1 in children)',
      letters: [['A', 'Anxiety', 'Excessive anxiety and worry, more days than not'], ['N', 'No control', 'Hard to control the worry'], ['D', 'Duration', 'At least 6 months'],
        ['I', 'Irritability', ''], ['C', 'Concentration impairment', 'Or mind going blank'], ['R', 'Restlessness', 'Or feeling keyed up or on edge'],
        ['E', 'Energy decreased', 'Easily fatigued'], ['S', 'Sleep impairment', 'Trouble falling or staying asleep, or unsatisfying sleep'], ['T', 'Tension in muscles', '']],
      caveat: 'Read it as “and I see rest”. Written for **DSM-IV-TR**, and the items are the same in DSM-5-TR. **Distress or impairment** and the exclusions (substances, medical conditions, another mental disorder) are not in the letters. The short form **I C REST** is the six symptoms alone.',
      src: 'Seitz 2005, Can Fam Physician 51:1340–2; listed in ' + REVIEW },
    { id: 4004, ch: 12, name: 'CHESS', topic: 'Narcolepsy: the five main clinical features', rule: 'Clinical features, not the DSM criteria (for those, see CHES)',
      letters: [['C', 'Cataplexy', 'Brief loss of muscle tone, usually set off by laughter or joking'], ['H', 'Hallucinations', 'While falling asleep or waking up'], ['E', 'Excessive daytime sleepiness', 'The symptom every patient has'],
        ['S', 'Sleep paralysis', ''], ['S', 'Sleep disruption', 'Broken sleep at night']],
      caveat: 'Only **E** and **C** are DSM-5-TR criteria. Hallucinations, sleep paralysis and disturbed night sleep **support** the diagnosis but do not count toward it. DSM needs sleep attacks **at least 3 times a week for 3 months** plus cataplexy, hypocretin deficiency **or** sleep-study evidence.',
      src: 'Skjodt 2008, Can Fam Physician 54:1408–12 (letters are in a figure, not read); letters as given in 5-Minute Pediatric Consult, Narcolepsy; listed in ' + REVIEW },
    { id: 4005, ch: 16, name: 'CHEW THAT COP', topic: 'Substance use disorder: all 11 criteria', rule: '2 of 11 in 12 months: mild 2–3, moderate 4–5, severe 6+',
      letters: [['C', 'Cut down', 'Persistent desire or unsuccessful efforts to cut down or control use'], ['H', 'Health', 'Use continues despite a physical or psychological problem it causes or worsens'], ['E', 'Excessive use', 'Larger amounts or for longer than intended'], ['W', 'Withdrawal', 'Not for every substance'],
        ['T', 'Time', 'Spent getting, using or recovering'], ['H', 'Hazardous use', 'In physically dangerous situations'], ['A', 'Activities', 'Important activities given up or reduced'], ['T', 'Tolerance', ''],
        ['C', 'Craving', 'New in DSM-5'], ['O', 'Obligations', 'Failure at work, school or home'], ['P', 'Personal problems', 'Use continues despite social or interpersonal problems']],
      caveat: 'One letter per criterion, with no fillers. **Tolerance** and **withdrawal** do not count when the drug is taken as prescribed under medical supervision. The two H’s are easy to mix up: **health** harm known, then **hazardous** situations.',
      src: 'CASAColumbia 2014, Overview of Addiction Medicine for Primary Care (slides); listed in ' + REVIEW },
    { id: 4006, ch: 18, name: 'GET FACT', topic: 'Paranoid personality disorder', rule: '4 of 7',
      letters: [['G', 'Grudges', 'Held for long periods'], ['E', 'Exploitation expected', 'Without sufficient basis'], ['T', 'Trustworthiness doubted', 'Of friends or associates'], ['F', 'Fidelity questioned', 'Of spouse or sexual partner'],
        ['A', 'Attacks on character perceived', 'And quick to counterattack'], ['C', 'Confides rarely', 'Fears the information will be used against them'], ['T', 'Threatening meanings', 'Read into benign remarks or events']],
      caveat: 'One letter per criterion. Must not occur **only** during schizophrenia, a mood disorder with psychotic features or another psychotic disorder. Compare **SUSPECT**, which covers the same seven.',
      src: 'Robinson 2001, Mnemonics & More for Psychiatry (original not seen); letters as reproduced on study sites (Brainscape, Quizlet); listed in ' + REVIEW },
    { id: 4007, ch: 18, name: 'UFO AIDER', topic: 'Schizotypal personality disorder', rule: '5 of 9 (O holds two criteria)',
      letters: [['U', 'Unusual perceptions', 'Including bodily illusions'], ['F', 'Friendless except for family', 'No close friends outside first-degree relatives'], ['O', 'Odd beliefs, thinking and speech', 'Two criteria: odd beliefs or magical thinking, and odd thinking and speech'],
        ['A', 'Affect', 'Inappropriate or constricted'], ['I', 'Ideas of reference', 'Not delusions of reference'], ['D', 'Doubts others', 'Suspicious or paranoid'], ['E', 'Eccentric', 'Odd appearance or behavior'], ['R', 'Reluctant in social situations', 'Anxious, and it does not ease with familiarity']],
      caveat: 'Eight letters for **nine** criteria: count **O** as two. The social anxiety comes from **paranoid fears**, not from a poor opinion of oneself. Must not occur **only** during schizophrenia, a mood disorder with psychotic features, another psychotic disorder or autism spectrum disorder.',
      src: 'Robinson 2001, Mnemonics & More for Psychiatry (original not seen); letters as reproduced on study sites (Brainscape, Quizlet); listed in ' + REVIEW }
  ];

  // here: mnemonics for the same disorder that this app spells out. names: [name as printed in the review, the review's citation]
  var ROB = 'Robinson 2001', ROS = 'Rosenberg 2003', KES = 'Keshavan 2010', SWA = 'Swartz 1998', REE = 'Reeves & Bullen 1995', SHO = 'Short 1992', SCH = 'Schnieden 1999', PUR = 'Puri 2014';
  var NAMES = [
    { id: 4101, ch: 1, dx: 'Autism spectrum disorder', here: [1116, 1117, 1118], names: [['AUTISTIC PEOPLE', 'Webster 1980']] },
    { id: 4102, ch: 1, dx: 'ADHD', here: [1119, 1120, 1121, 1122, 1123], names: [['SOLID (inattention)', PUR], ['WORST FAIL (hyperactivity and impulsivity)', PUR], ['DETAILS OFF (inattention)', 'Sadek 2019'], ['RAPID GIRL (hyperactivity and impulsivity)', 'Sadek 2019'], ['CAN’T FOCUS? (inattentive)', ROS], ['DO I FIDGET? (hyperactive/impulsive)', ROS]] },
    { id: 4103, ch: 2, dx: 'Delusional disorder', here: [1204], names: [['NO FAME', ROB]] },
    { id: 4104, ch: 2, dx: 'Schizophrenia', here: [1207, 1208], names: [['Haldol-D', KES], ['A HARD CRASH', SWA], ['HALDOL BENDER', ROB]] },
    { id: 4105, ch: 3, dx: 'Manic episode', here: [1301, 1306], names: [['DAFTSIG', REE], ['FASTPED', 'Bost 1997'], ['GIDDY HIGH', SWA], ['GRANDIOSE', KES], ['IE RATE DIS', 'Reite 2002'], ['GIDDINESS', 'Rundell 1994'], ['GREAT SAD', SHO], ['DR MANIA', ROS], ['GST PAID', 'Kumar 2019'], ['Grand Sex Through Impulse Distracts (from) Appropriate Pleasure', 'Maris 2015']] },
    { id: 4106, ch: 3, dx: 'Hypomanic episode', here: [1307, 1308], names: [['HIGH-4', 'Chiu & Chokka 2003']] },
    { id: 4107, ch: 4, dx: 'Major depressive episode', here: [1401, 1413, 1414, 1415, 1416, 1417, 4001], names: [['DISGUSTED', ROS], ['DEPRESSING', 'Criss 2014'], ['SAMPLEIDS', SWA], ['Depression Is Worth Seriously Memorizing Extremely Weighty Criteria Sorry', REE], ['Depression Is Worth Studiously Memorizing Extremely Grueling Criteria. Sorry (DIWSMEGCS)', 'Black & Andreasen 2014'], ['SAD IMAGES', ROB], ['MASS FEE GAP FITS', ROB], ['SAD FACES', 'Tucker & Morgan 2002'], ['ESCAPISMS', 'Guerra 2018'], ['ESCAPERS', 'Rund 1986']] },
    { id: 4108, ch: 4, dx: 'Melancholic features', here: [1409, 1410], names: [['PAGER MAD', ROB], ['MAD GRADS', PUR]] },
    { id: 4109, ch: 4, dx: 'Persistent depressive disorder', here: [1402, 1419, 1420, 4002], names: [['Depressed mood plus CHASE E', 'Ghaemi 2003'], ['DESPOND', ROS], ['HE TAILS', ROB], ['CHASES', REE]] },
    { id: 4110, ch: 4, dx: 'Premenstrual dysphoric disorder', here: [1412], names: [['TOUGH MENSES', ROS]] },
    { id: 4111, ch: 5, dx: 'Specific phobia', here: [1508], names: [['PHOBIA (a second version)', 'Elder 2009'], ['FEARED', ROB]] },
    { id: 4112, ch: 5, dx: 'Social anxiety disorder', here: [1509, 1510], names: [['FAINT', 'Berber 2004'], ['FEARS', ROS]] },
    { id: 4113, ch: 5, dx: 'Panic attack and panic disorder', here: [1502, 1511, 1521, 1522], names: [['ABC2D2F3P2S2', REE], ['CATASTROOF₃IES', SHO], ['SUDDENLY SCARY', ROS], ['STUDENTS', 'Arnold & Dash 2013']] },
    { id: 4114, ch: 5, dx: 'Generalized anxiety disorder', here: [1504, 1514, 1515, 1516, 1517, 1518, 1519, 4003], names: [['MERCI-S', 'Ghaemi 2003'], ['TICKES', 'Raj 2009'], ['STOMACH', SHO + '; ' + SCH], ['I’M TENSED', ROS], ['DEFICITS', SWA], ['I’M A FICKLE CASE', ROB]] },
    { id: 4115, ch: 6, dx: 'Obsessive-compulsive disorder', here: [1606, 1607], names: [['RITUALS (obsessions need RITU, compulsions AL, both S)', ROS], ['REPEATER MRS PETER (obsessions REPEATER, compulsions MRS, both PETER)', ROS], ['A BIT FORCED', ROB], ['RESIDENT PRISONER', SCH], ['RITUAL', KES]] },
    { id: 4116, ch: 7, dx: 'Posttraumatic stress disorder', here: [1709, 1710, 1711, 1712, 1715, 1716], names: [['CRASH', ROS], ['PRIDE AFRAID CHAINS', ROB], ['ERAA', REE]] },
    { id: 4117, ch: 7, dx: 'Adjustment disorder', here: [1714], names: [['IT’S BAD', ROB]] },
    { id: 4118, ch: 10, dx: 'Anorexia nervosa', here: [2009], names: [['RAID', REE], ['FLAB', KES], ['I FEAR LARD', ROB]] },
    { id: 4119, ch: 10, dx: 'Bulimia nervosa', here: [2010], names: [['A BINGE', ROB], ['BASTE', 'Short & Fears 2014'], ['BORCEN', SCH], ['BINS', REE], ['FRIDGES', KES]] },
    { id: 4120, ch: 12, dx: 'Narcolepsy', here: [2214, 4004], names: [['CRASH', 'Rogers 1992']] },
    { id: 4121, ch: 15, dx: 'Conduct disorder', here: [2510, 2511], names: [['DDAVP', ROB]] },
    { id: 4122, ch: 16, dx: 'Substance use disorders', here: [2608, 2609, 2610, 2611, 2612, 2613, 4005], names: [['WHATCAT (DSM-IV dependence)', 'Nordstrom & Levin 2008'], ['WE are unable TO CUT our drinking (DSM-IV dependence)', 'Neugroschl 2004'], ['Tempted With Cognac (DSM-IV dependence)', 'Carlat 2005'], ['ROLAID PUPILS (DSM-IV dependence)', ROB], ['PEWTERR (DSM-IV dependence)', 'Krikke 1998'], ['Won’t Resist Imbibing and Seeks Tipple Every Night (DSM-IV dependence)', 'Nicholson 2006'], ['I DRANK MORE (DSM-IV dependence)', ROS], ['TEACH (DSM-IV dependence, behavior)', 'Barber 1999'], ['CLOD (DSM-IV abuse)', 'Barber 1999'], ['FOLD (DSM-IV abuse)', 'Nordstrom & Levin 2008'], ['When alcohol takes HOLD of you (DSM-IV abuse)', 'Neugroschl 2004'], ['FAILS (DSM-IV abuse)', ROS]] },
    { id: 4123, ch: 17, dx: 'Delirium', here: [2712, 2715], names: [['DELIRIUM', 'Khouzam 2007'], ['PHYSICAL', 'Negi & Kounnis 2016'], ['C, DIPPS', 'Yousaf & Chaudhry 2006'], ['FEELS SPACED', SHO + '; ' + SCH], ['CCCC', REE]] },
    { id: 4124, ch: 17, dx: 'Major neurocognitive disorder', here: [2713, 2714], names: [['DEMENTIA', 'Khouzam 2007']] },
    { id: 4125, ch: 18, dx: 'Schizoid personality disorder', here: [2803, 2815], names: [['DISORDER', ROS], ['CLOSED IN', KES]] },
    { id: 4126, ch: 18, dx: 'Schizotypal personality disorder', here: [2804, 4007], names: [['PERSONALITY', ROS], ['UFO IDEA', PUR], ['PERCEPTS', KES]] },
    { id: 4127, ch: 18, dx: 'Antisocial personality disorder', here: [2805], names: [['CALL ASPD', 'source unclear in the review'], ['CALLOUS MAN', ROB], ['CAR FIRM WAGER', SCH]] },
    { id: 4128, ch: 18, dx: 'Borderline personality disorder', here: [2806, 2816, 2817, 2818, 2819, 2820], names: [['DISTURBED', ROS], ['BIAS IRA', SCH], ['I RAISED A PAIN', ROB], ['I DESPAIR', 'Healy 2008'], ['ARISES MAD', REE], ['LABILITY', KES]], note: 'One more in the review is left out here because, as the review notes, it was criticized in print as stigmatizing.' },
    { id: 4129, ch: 18, dx: 'Histrionic personality disorder', here: [2807, 2821], names: [['I CRAVE SIN', ROB], ['SEDUCTIVE', ROS], ['Five S’s', KES]] },
    { id: 4130, ch: 18, dx: 'Narcissistic personality disorder', here: [2822, 2823], names: [['SELF-IMPORT', ROS], ['A FAME GAME', ROB], ['Five E’s', KES]] },
    { id: 4131, ch: 18, dx: 'Avoidant personality disorder', here: [2809], names: [['RESERVED', ROS], ['RIDICULE', ROB]] },
    { id: 4132, ch: 18, dx: 'Dependent personality disorder', here: [2810], names: [['DEPENDENT', ROS], ['DARN HUT', ROB], ['FEARS', PUR]] },
    { id: 4133, ch: 18, dx: 'Obsessive-compulsive personality disorder', here: [2824, 2825], names: [['COMPULSIVE', ROS], ['PERFECTION', PUR], ['LOW MIRTH', ROB]] },
    { id: 4134, ch: 21, dx: 'Neuroleptic malignant syndrome', here: [3110], names: [['RECTAL', 'Mannan 2013']] }
  ];

  var entries = CARDS.map(function (m) {
    return {
      id: m.id, sourcePage: 8, category: cat(m.ch), entry: m.name, heading: m.topic,
      expansion: m.letters.map(function (l) { return l[0] + ' — ' + l[1]; }).join('; '),
      auditStatus: 'Published mnemonic named in Kadiyala 2020. Letters from the source given on the card; details and DSM check added for this app (Jan 2027)',
      deduplicationKey: 'kad-' + m.id,
      card: { mode: 'expand', front: m.name, clue: m.topic, back: '', points: m.letters.map(function (l) { return l[0] + ' — ' + l[1]; }), note: '', letters: m.letters, rule: m.rule, caveat: m.caveat, src: m.src, original: false }
    };
  }).concat(NAMES.map(function (m) {
    var list = m.names.map(function (n) { return n[0] + ' (' + n[1] + ')'; });
    return {
      id: m.id, sourcePage: 8, category: cat(m.ch), entry: m.names.map(function (n) { return n[0]; }).join(', '), heading: m.dx, expansion: '',
      auditStatus: 'Listed by name only in Kadiyala 2020; letters not printed there, so not filled in here',
      deduplicationKey: 'kad-' + m.id,
      card: { mode: 'recall', front: m.dx + ': other published mnemonics', clue: '', back: '', points: list,
        note: 'The review gives these by name only, so their letters are not shown. Look them up in the source in brackets.' + (m.note ? ' ' + m.note : ''),
        here: m.here, src: REVIEW, skip: 'Names only, nothing to recall' }
    };
  }));

  window.MNEMONIC_SOURCES = window.MNEMONIC_SOURCES || {};
  window.MNEMONIC_SOURCES[8] = { label: 'Kadiyala 2020', title: 'More from the Kadiyala Review', short: 'Kadiyala 2020',
    cite: 'Kadiyala PK, Mnemonics for diagnostic criteria of DSM V mental disorders: a scoping review, General Psychiatry 2020;33:e100109 (CC BY-NC 4.0). Most of its mnemonics are in the DSM-5-TR set. This set adds ' + CARDS.length + ' more with their letters and, by disorder, the ones the review only names. Adapted: DSM checks were added for this app.' };
  window.MNEMONICS = (window.MNEMONICS || []).concat(entries);
})();
