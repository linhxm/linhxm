// The short version of every project. `what` says what it is (second screen), `step` how I made it (timeline);
// the full version is the project's file in content/projects.
export const work: Record<string, { name: string; art: string; got?: string; what: string; step: string; at?: string }> = {
  'deepfake-detection': { name: 'Deepfake detection', art: 'clip', got: 'Preparing a conference paper', at: 'Since Sep 2026',
    what: 'Tells whether a Vietnamese video or voice is fake, using M3-R, a new architecture I designed, and a new Vietnamese dataset I built for it.',
    step: 'I built a Vietnamese dataset first, then M3-R, a new architecture that checks the lips, the voice and whether they move together.' },
  beliefmem: { name: 'BeliefMem', art: 'hidden', got: 'Kalman filter + neural network',
    what: 'When a pedestrian disappears behind a truck, a self-driving car has to remember where they probably are. This small filter does that.',
    step: 'A classic tracking filter that a small network adjusts to each situation. Smaller than the deep models I compared, and closer to the true position.' },
  'student-card': { name: 'Student card reader', art: 'card', got: 'JAIT, Scopus Q3 journal',
    what: 'Reads the name and student ID from an ordinary photo, so nobody types them in. YOLOv10 finds the card and OCR reads it.',
    step: 'My first paper. YOLOv10 finds the card in the photo, then OCR reads what is written on it.' },
  sorcererxstreme: { name: 'SorcererXStreme', art: 'tarot', got: 'Top 10 best teams', at: 'Sep to Dec 2025',
    what: 'Cloud intern and AI developer. I built the AI services of SorcererXStreme, a Vietnamese tarot and astrology app: the chatbot, the readings and the knowledge behind them.',
    step: 'The AI side of a Vietnamese tarot app. The charts are calculated in code, and the model only writes the explanation.' },
  aabw: { name: 'AABW', art: 'shield', got: 'Judges’ Choice, AWS build week',
    what: 'Watches bank transactions for money laundering. A model scores each one, AI agents look into the suspicious ones, and a human analyst decides. I designed the architecture and set up each part on AWS.',
    step: 'My part was the architecture. I designed the three tiers and set up each one on AWS, from the data stream to the dashboard.' },
  clausebid: { name: 'ClauseBid', art: 'scales', got: 'LLM + legal rule engine',
    what: 'One missing phrase can disqualify a contractor. ClauseBid finds tenders, reads what they require and checks the bid before it is sent.',
    step: 'Built by two people for the VNPT AI Hackathon. The model suggests, fixed rules decide, and every finding shows its source page.' },
  socai: { name: 'SOCAI', art: 'abacus', got: 'Question to SQL, offline',
    what: 'Ask in everyday Vietnamese, and it writes the SQL that finds the answer in a small shop’s messy spreadsheets.',
    step: 'The model only writes the query; the database does the arithmetic. Several attempts vote, and it stays silent when unsure.' },
  'muvi-search': { name: 'MuVi Search', art: 'film', got: 'Multimodal search, rank fusion',
    what: 'Finds a moment in Vietnamese videos by what is shown, written or said. I led the team and built the input and the output.',
    step: 'I built both ends: splitting the question into three searches, and merging their results. Teammates built the searches.' },
  'sign-language': { name: 'Sign language', art: 'hand', got: 'Reinforcement learning in the loss',
    what: 'Turns sign language on video into written sentences. The model is rewarded for a better translation, so it learns from the whole sentence.',
    step: 'I put the translation score into the loss through reinforcement learning, then compared six encoders and eight methods.' },
  'wobble-rush-quiz': { name: 'Wobble Rush Quiz', art: 'gate',
    what: 'A 3D obstacle course in the browser: ten trick stages, with a question at every gate.',
    step: 'A 3D game in the browser. A wrong answer at a gate throws you off the course.' },
  'nn-myheart': { name: 'nn-myheart', art: 'heart',
    what: 'An interactive 3D greeting page with a field of particles, animation and music.',
    step: 'A 3D greeting page with music. It inspired the dots that float behind this page.' },
  'fcj-report': { name: 'Internship report', art: 'report',
    what: 'The website where I wrote up my AWS First Cloud Journey internship.',
    step: 'Four months of internship, written up as a website.' },
};
// Second screen: two columns, the first of each part drawn large.
export const columns = [
  [
    { key: 'experience', title: 'Experience', ids: ['sorcererxstreme'] },
    { key: 'side', title: 'Side projects', ids: ['wobble-rush-quiz', 'nn-myheart', 'fcj-report'] },
  ],
  [
    { key: 'research', title: 'Research', ids: ['deepfake-detection', 'beliefmem', 'student-card', 'sign-language'] },
    { key: 'projects', title: 'Projects', ids: ['aabw', 'clausebid', 'socai', 'muvi-search'] },
  ],
];
// Third screen: by time, the newest first. Add a stage or a project and the road simply goes on.
export const stages = [
  { year: '2026', title: 'Research', ids: ['deepfake-detection', 'beliefmem'] },
  { year: '2026', title: 'AI agents', ids: ['clausebid', 'socai', 'wobble-rush-quiz', 'nn-myheart', 'aabw'] },
  { year: '2026', title: 'Video and language', ids: ['muvi-search', 'sign-language'] },
  { year: '2025', title: 'First paper, first internship', ids: ['fcj-report', 'sorcererxstreme', 'student-card'] },
];
// The bar of months above the road: a few months, then their year. Each month leads to a project.
export const months = [
  { year: '2026', at: [['Dec', 'deepfake-detection'], ['Nov', 'socai'], ['Sep', 'wobble-rush-quiz'], ['Jul', 'aabw'], ['Mar', 'muvi-search']] },
  { year: '2025', at: [['Dec', 'fcj-report'], ['Sep', 'sorcererxstreme'], ['Jun', 'student-card']] },
];
