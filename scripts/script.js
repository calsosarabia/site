/* ============ EDIT YOUR PROJECTS HERE ============
   Each project becomes one book on the shelf, one row in the ledger,
   and one page in the reading panel. Copy a block to add another project.
   - category: must match one of CATEGORIES below (rename or add categories there)
   - images:   put image files in the media folder and list them here
   - docs:     put a PDF (or any file) in the media folder and link it here, or use null
*/
const CATEGORIES = ['Robotics', 'Rocketry', 'Space Systems'];

const PROJECTS = [
  {
    category: 'Robotics',
    short: 'Lunar Rover: Testing & Verification',                         // text on the book spine and cover (keep it short)
    title: 'Subassembly Testing and Verification - Lunabotics \'27',
    blurb: 'There had never been a testing stack during preliminary design-- I designed and implemented one.',   // one line, shown in the ledger
    role: 'Testing Lead', years: '2026-27', status: 'In-Progress',
    tools: 'NASA V-Model · Requirement Traceability',
    summary: 'I direct all design-cycle testing and requirement verification in tandem with Preliminary Design. We started monthly testing on Low Fidelity Prototypes supporting iteration of mechanical subassemblies.',
    highlights: [
      'Led the team through Development Testing of Collection, Deposition, and Drivetrain.',
      'Our Testing Stack advised the design of: Scoop Funnel Inserts, Bracket-Covers for Bucket, New Tracks with larger footprint.',
      'Our Testing alerted design teams of: Tipping during Deposition, Material Loss during Scoop to Bucket transfer.',
      'To support integration, my team compiled: Electrical OpsCheck Documentation, a Full Assembly Wiring Diagram, TeleOp Start and Driver Initiation Instructions.',
      'In tandem with the System Engineering Team, I also developed a Requirement Traceability Matrix and collaborated on the Preliminary Design Review Presentation and Report.'
    ],
    images: [{src: 'media/IRIS27-dtest1-fix.jpg', caption: 'Commercial Scoop installation during Development Test 1'}, {src: 'media/IRIS27-test-stack.png', caption: 'Custom iterative testing stack we implement'}],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Robotics',
    short: 'Lunar Rover: Deposition',                         // text on the book spine and cover (keep it short)
    title: 'Storage and Deposition System - Lunabotics \'26',
    blurb: 'Large-volume dispensing and dual actuator dumping system.',   // one line, shown in the ledger
    role: 'Subassembly Lead', years: '2025', status: 'Complete',
    tools: 'Fusion 360, Trade Studies',
    summary: 'As subassembly lead, I conducted and finalized the selection and design of the IRIS \'26 Storage and Deposition system. Before ultimately designing a dual-actuator dumptruck assembly, we evaluated rack-and-pinion, garage-door, and dump-truck material release mechanisms.',
    highlights: [
      'Conducted trade studies evaulating three systems on Complexity, Weight, and Reliability.',
      'Considering regolith interference, we selected a dump mechanism due to concerns with cycle repetition, sealing, and mass.'
    ],
    images: [{src: 'media/IRIS26-competition-robot.jpg', caption: 'Lunar Rover at Competition'}],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Rocketry',
    short: 'Project 03',                         // text on the book spine and cover (keep it short)
    title: '[Project title]',
    blurb: '[Short description of the project.]',   // one line, shown in the ledger
    role: '[Your role]', years: '[YEAR]', status: '[Complete / In progress]',
    tools: '[Software · materials · processes]',
    summary: '[Two or three sentences summarizing what the project is, why you made it, and the result.]',
    highlights: [
      '[Key result or detail]',
      '[Key result or detail]'
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Rocketry',
    short: 'Project 04',                         // text on the book spine and cover (keep it short)
    title: '[Project title]',
    blurb: '[Short description of the project.]',   // one line, shown in the ledger
    role: '[Your role]', years: '[YEAR]', status: '[Complete / In progress]',
    tools: '[Software · materials · processes]',
    summary: '[Two or three sentences summarizing what the project is, why you made it, and the result.]',
    highlights: [
      '[Key result or detail]',
      '[Key result or detail]'
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Space Systems',
    short: 'Project 05',                         // text on the book spine and cover (keep it short)
    title: '[Project title]',
    blurb: '[Short description of the project.]',   // one line, shown in the ledger
    role: '[Your role]', years: '[YEAR]', status: '[Complete / In progress]',
    tools: '[Software · materials · processes]',
    summary: '[Two or three sentences summarizing what the project is, why you made it, and the result.]',
    highlights: [
      '[Key result or detail]',
      '[Key result or detail]'
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Space Systems',
    short: 'Project 06',                         // text on the book spine and cover (keep it short)
    title: '[Project title]',
    blurb: '[Short description of the project.]',   // one line, shown in the ledger
    role: '[Your role]', years: '[YEAR]', status: '[Complete / In progress]',
    tools: '[Software · materials · processes]',
    summary: '[Two or three sentences summarizing what the project is, why you made it, and the result.]',
    highlights: [
      '[Key result or detail]',
      '[Key result or detail]'
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  }
];

/* ============ SHELF LOGIC (no need to edit below) ============ */
const COLORS = ['#6B1F26', '#3B2A22', '#7E2A33', '#4A3226', '#5A1A21', '#352520'];
const HEIGHTS = [125, 145, 135, 148, 140, 120, 130, 138];
const $ = (id) => document.getElementById(id);
const num = (i) => String(i + 1).padStart(2, '0');
let current = 0;

function widthForTitle(title, height) {
  const charactersPerLine = Math.max(1, Math.floor((height - 20) / 14));
  const lines = Math.max(1, Math.ceil(title.length / charactersPerLine));
  return 28 + lines * 8;
}

PROJECTS.forEach((p, i) => {
  const h = HEIGHTS[i % HEIGHTS.length];
  const short = p.short || 'Project ' + num(i);
  p.h = h; p.w = widthForTitle(short, h); p.d = Math.round(h * 0.72); p.color = COLORS[i % COLORS.length];
});

function buildShelf() {
  const shelf = $('shelf');
  shelf.innerHTML = '';
  CATEGORIES.forEach((cat, ci) => {
    if (ci) { const dv = document.createElement('div'); dv.className = 'dv'; shelf.appendChild(dv); }
    const grp = document.createElement('div');
    grp.className = 'grp';
    grp.innerHTML = `<div class="lab">${cat}</div><div class="bks"></div>`;
    PROJECTS.forEach((p, i) => {
      if (p.category !== cat) return;
      const bk = document.createElement('div');
      bk.className = 'bk'; bk.dataset.i = i;
      bk.style.cssText = `--w:${p.w}px;--h:${p.h}px;--d:${p.d}px;--bg-c:${p.color}`;
      bk.innerHTML = `<div class="bb"><button class="sp" aria-label="Open ${p.title}" aria-pressed="false">${p.short || 'Project ' + num(i)}</button>
        <div class="cv" aria-hidden="true"><span class="cl">${p.category}</span><span class="ct">${p.short || 'Project ' + num(i)}</span></div></div>`;
      bk.querySelector('button').addEventListener('click', () => select(i));
      grp.querySelector('.bks').appendChild(bk);
    });
    shelf.appendChild(grp);
  });
}

function buildLedger() {
  $('ledger-rows').innerHTML = PROJECTS.map((p, i) => {
    const thumb = p.images.length ? `<img src="${p.images[0].src}" alt="">` : '[Photo]';
    return `<a class="lr" href="#shelves" data-i="${i}"><span class="no">${num(i)}</span><span class="th">${thumb}</span>
      <span class="grow"><span class="tt">${p.title}</span><span class="ts">${p.blurb}</span></span>
      <span class="lab">${p.category}</span></a>`;
  }).join('');
  document.querySelectorAll('.lr').forEach((a) => a.addEventListener('click', () => select(+a.dataset.i)));
}

function render(p, i) {
  const media = p.images.length
    ? p.images.map((m) => `<figure class="photo"><div class="ph"><img src="${m.src}" alt="${m.caption}"></div><figcaption>${m.caption}</figcaption></figure>`).join('')
    : '<figure class="placeholder"><div class="ph">[Add photos in script.js]</div></figure>'.repeat(3);
  const action = p.docs
    ? `<a class="btn" href="${p.docs.url}" target="_blank" rel="noopener">LEARN MORE: OPEN FULL DOCUMENTATION</a>`
    : '';
  $('reading').innerHTML = `<div class="rtop"><div class="rtext">
      <div class="lab">Now reading · ${p.category} · No. ${num(i)}</div>
      <h2>${p.title}</h2><p>${p.summary}</p>
      <ul>${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>${action}</div>
    <div class="card"><div class="cr"><b>Type</b><span>${p.category}</span></div><div class="cr"><b>Role</b><span>${p.role}</span></div>
      <div class="cr"><b>Year</b><span>${p.years}</span></div><div class="cr"><b>Tools</b><span>${p.tools}</span></div>
      <div class="cr"><b>Status</b><span>${p.status}</span></div></div></div><div class="media">${media}</div>`;
}

function select(i) {
  current = i;
  document.querySelectorAll('.bk').forEach((b) => {
    const on = +b.dataset.i === i;
    b.classList.toggle('open', on);
    b.querySelector('button').setAttribute('aria-pressed', on);
  });
  document.querySelectorAll('.lr').forEach((r) => r.classList.toggle('on', +r.dataset.i === i));
  render(PROJECTS[i], i);
}

buildShelf(); buildLedger(); select(0);
