// Copy and numbers verbatim from canvas Home L / Phone L. Do not edit wording here.
export const nav = ['Home', 'Start here', 'Campaign', 'Builds', 'Character', 'Endgame'] as const;
export const tabs = ['Character', 'Farm', 'Atlas', 'Checklist'] as const;

export const readiness = {
  title: 'Getting ready for 1.0',
  lede: 'The live site runs 0.5.5 data until the 1.0 switch.',
  items: [
    { tone: 'good', tag: 'Ready', label: 'Build-site links', long: 'Import from a build-site link.', sub: 'pobb.in, Maxroll, poe2db, Pastebin and Rentry.' },
    { tone: 'warn', tag: 'Limited', label: 'Path of Building codes', long: 'Paste a Path of Building code.', sub: 'A 1.0 character loads with a notice; some checks stay off.' },
    { tone: 'pending', tag: 'Pending', label: 'Tree, items, gems', long: 'Passive tree, items and gem data.', sub: 'Updated once Path of Building 2 supports 1.0.' },
    { tone: 'pending', tag: 'Pending', label: 'Campaign, Acts 1–6', long: 'Campaign checklist, Acts 1–6.', sub: 'Not built yet; Acts 5 and 6 are new in 1.0.' },
  ],
} as const;

export const patch = { chip: 'Patch 0.5.5', short: '0.5.5', updated: 'Data updated 2026-09-25' };

export const hero = {
  top: 'Path of Exile 2',
  bottom: 'Endgame Companion',
  motto: 'Stay sane exile',
  lede: 'Paste a Path of Building code. Get a graded read of your character and the next fix, ranked by what it costs you.',
  label: 'Path of Building code or build link',
  placeholder: 'Paste a Path of Building code or a build link',
  cta: 'Analyse my character',
  sources: 'Works with pobb.in, Maxroll, poe2db, Pastebin and Rentry links.',
  // Proposed copy (not on the live site): caddy voice, one action + one reason.
  invalid: "That isn't a Path of Building code or a supported link.",
  parsing: 'Reading your character',
};

export const totals = [
  { n: 32, label: 'Steps' },
  { n: 14, label: 'Strategies' },
  { n: 8, label: 'Pinnacles' },
  { n: 42, label: 'Atlas nodes' },
];

export const character = {
  grades: [
    { g: 'A', label: 'Defence', tone: 'good' },
    { g: 'B', label: 'Gear', tone: 'gold' },
    { g: 'A', label: 'Damage', tone: 'good' },
  ],
  defence: 84, aFrom: 70, sFrom: 85,
  defenceLine: 'Defence 84%: A from 70%, S from 85%.',
  verdictPre: 'Physical hits kill you first, at ',
  verdictNum: '5,182',
  verdictPost: '.',
  who: 'Martial Artist, level 90',
  cta: 'Open the analysis',
} as const;

export const upNext = {
  step: 9, of: 32, done: 8,
  stepLine: 'Step 9 of 32',
  title: 'Kill Arbiter of Ash, the quest version.',
  why: 'Beating Ash unlocks stronger tablets with 3 modifiers, a big boost to map sustain.',
  cta: 'Mark done',
  saved: 'Saved in this browser',
};

export const tools = [
  { key: 'checklist', name: 'Checklist', line: '8 of 32 steps done.', sub: '', value: 8, max: 32, cta: 'Continue' },
  { key: 'atlas', name: 'Atlas tree', line: '0 of 42 nodes planned.', sub: 'Which nodes to take next, and which to skip.', value: 0, max: 42, cta: 'Plan the Atlas' },
  { key: 'farm', name: 'Farm', line: '14 strategies, 8 pinnacles.', sub: 'What to farm in 0.5.5 and what each boss needs.', value: 14, max: 14, cta: 'Pick a strategy' },
] as const;
