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
    tools: 'NASA V-Model, Requirement Traceability',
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
      'Considering regolith interference, we selected a dump mechanism due to concerns with cycle repetition, sealing, and mass.',
      'Drafted documentation detailing the implementation or consideration of reviewer feedback from control gate reviews. The full final paper was awarded the Rocket Award for Accelerating Systems Engineering Mastery.'
    ],
    images: [{src: 'media/IRIS26-competition-robot.jpg', caption: 'Lunar Rover at Competition'}],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: null    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Robotics',
    short: 'Rover Drivetrain Research',                         // text on the book spine and cover (keep it short)
    title: 'Lunar Rover Drivetrain Research - Lunabotics \'26',
    blurb: 'Ground Interface Systems Evaluation. Analysis of track and wheel configurations for lunar rovers.',   // one line, shown in the ledger
    role: 'Researcher', years: '2025', status: 'Complete',
    tools: 'Trade Studies, LaTeX',
    summary: 'I conducted component literature review and trade studies on 5 drivetrain configurations, ultimately advocating for the Neutral Steering Track.',
    highlights: [
      'Evaluated each variant on 5 Relevant Design Objectives: Regolith Interference, Contact Surface, Mass, Steerability, and Propensity to Failure.',
      'Made an ultimate recommendation weighing scoring, criterion importance, and existing infrastructure.'
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: { url: 'media/Illinois Robotics in Space (IRIS) - Ground Interface System Recommendation.pdf' }    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Rocketry',
    short: 'Detachable Ignition',                         // text on the book spine and cover (keep it short)
    title: 'Shear Pin Detachable Ignition System - Mk1 Liquid Rocket Engine',
    blurb: 'Tested, Redesigned, and Printed a Detachable Ignition System for a Liquid Rocket Engine.',   // one line, shown in the ledger
    role: 'Mk1 Engine Ignition Lead', years: '2026', status: 'Complete',
    tools: 'Siemens NX, OnShape, BambuLab, Testing',
    summary: 'Redesigned, verified, and deployed a detachable Ignition System for the Overture Mk1 Liquid Rocket Engine. The ignition system is attached to the closure flange via shear pins, which are designed to break at loads exceeding 23.4N.',
    highlights: [
      'Calculated desired Component load to be 7.8N (23.4N of kickback from the solid ignition motor, divided by 3 shear pins).',
      'Calculated a minimum diameter of 0.45 mm (see calculations in documentation).',
      'Printed and Tested shear pins with varying sizes (DIA 1, 2, 3, 4mm) as Components; 2mm DIA moved onto second cycle Component Testing.',
      'Trialed DIA 2.25, 2.50, and 2.75mm shear pins as Components, and Verified the 2.25mm DIA pin as an Assembly mounted to the engine prior to deployment (hotfire).'
    ],
    images: [{src: 'media/LRI-attached-ign.jpg', caption: 'Ignition System is shown attached to the closure flange (at ENG FWD) via Shear Pins (shown in white) at 12\', 3\', and 9\' o\'clock positions.'}],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: { url: 'media/lri-om1-ign-doc.pdf' }    // example: { url: 'media/report.pdf' }  (shows the documentation button)
  },
  {
    category: 'Rocketry',
    short: 'Thrust Modeling',                         // text on the book spine and cover (keep it short)
    title: 'Thrust Controller Modeling',
    blurb: 'Simulation for fuel efficiency and soft-landing success of a 1-D lunar lander under various thrust profiles.',   // one line, shown in the ledger
    role: 'Researcher', years: '2026', status: 'Complete',
    tools: 'MATLAB',
    summary: 'I modeled several Thrust Control Systems for a 1-D lander, and built a simulation that computes simulation-long arrays for time, height, velocity, thrust, and mass from initial scenario and engine parameters.',
    highlights: [
      'Error-based controllers seem to be a great fit for flight-corrective and orbital integrity.',
      'Energy-based controllers are efficient, but may be unforgiving to altimeter error as it computes required Thrust(height, velocity).',
      'Bang-bang (On-Off) controllers ideally are most fuel-efficient, but are unforgiving to startup and shutdown disturbances and seem largely impractical for landing scenarios.'
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: { url: 'media/ThrustControllerModeling.pdf' }  // (shows the documentation button)
  },
  {
    category: 'Space Systems',
    short: 'ISS Model',                         // text on the book spine and cover (keep it short)
    title: 'International Space Station Model',
    blurb: '1:1 Scale NX Siemens CAD model of the International Space Station',   // one line, shown in the ledger
    role: '[Your role]', years: '[YEAR]', status: '[Complete / In progress]',
    tools: '[Software · materials · processes]',
    summary: 'I modeled the International Space Station (1:1 Scale in NX Siemens) with animated Dual Joint Solar Arrays and decals for surface-details. I also got to learn more about each of the modules, their functions, and went down a rabbit hole of docking port variations.',
    highlights: [
      'Achieved ±4.12% error (RMS) for General Truss Segment Dimensions.',
      'Used pixel count for exact relative dimensioning from ESA profile views.',
      'Presented project renderings and modeling methodology to Aerospace Engineering Classmates and Professor.'
    ],
    images: [{src: 'media/ISSAssemblyDG.jpg', caption: 'Full Assembly Rendering from NX Siemens.'}, {src: 'media/ISSUnityDG.jpg', caption: 'Closeup Rendering of the docked Unity Module.'}],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: { url: 'media/ISSFinalPresentation.pdf' }      // (shows the documentation button)
  },
  {
    category: 'Space Systems',
    short: 'Brand Identity in LEO',                         // text on the book spine and cover (keep it short)
    title: 'Establishing Brand Identity in Low Earth Orbit',
    blurb: 'Commented on the rising industry of human-centered LEO providers.',   // one line, shown in the ledger
    role: 'Author', years: '2026', status: 'Complete',
    tools: 'Microsoft Word',
    summary: 'I wrote an article about the transformation of the spacecraft industry towards mass-access to LEO. Primarily, I concentrated on the following topics:',
    highlights: [
      'The changing role of humans from astronauts to customers.',
      'The prioritization of cosmetic comfort and wellness of space-tourists;',
      'The current change of revenue from grants to everyday consumers. '
    ],
    images: [],   // example: [{ src: 'media/photo1.jpg', caption: 'Caption' }]
    docs: { url: 'media/EstablishingBrandIdentityInLEO.pdf' }    // example: (shows the documentation button)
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
    const thumb = p.images?.length ? `<span class="th"><img src="${p.images[0].src}" alt=""></span>` : '';
    return `<a class="lr" href="#shelves" data-i="${i}"><span class="no">${num(i)}</span>${thumb}
      <span class="grow"><span class="tt">${p.title}</span><span class="ts">${p.blurb}</span></span>
      <span class="lab">${p.category}</span></a>`;
  }).join('');
  document.querySelectorAll('.lr').forEach((a) => a.addEventListener('click', () => select(+a.dataset.i)));
}

function render(p, i) {
  const media = p.images?.length
    ? `<div class="media">${p.images.map((m) => `<figure class="photo"><div class="ph"><img src="${m.src}" alt="${m.caption}"></div><figcaption>${m.caption}</figcaption></figure>`).join('')}</div>`
    : '';
  const action = p.docs
    ? `<button class="btn" id="doc-btn" aria-expanded="false">LEARN MORE: OPEN FULL DOCUMENTATION</button>`
    : '<span class="muted">Full documentation coming soon.</span>';
      
  $('reading').innerHTML = `<div class="rtop"><div class="rtext">
      <div class="lab">Now reading · ${p.category} · No. ${num(i)}</div>
      <h2>${p.title}</h2><p>${p.summary}</p>
      <ul>${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>${action}</div>
    <div class="card"><div class="cr"><b>Type</b><span>${p.category}</span></div><div class="cr"><b>Role</b><span>${p.role}</span></div>
      <div class="cr"><b>Year</b><span>${p.years}</span></div><div class="cr"><b>Tools</b><span>${p.tools}</span></div>
      <div class="cr"><b>Status</b><span>${p.status}</span></div></div></div><div class="docview" id="docview" hidden><iframe title="Documentation: ${p.title}"></iframe>
<p class="muted">Trouble reading it here? <a href="${p.docs ? p.docs.url : '#'}" target="_blank" rel="noopener">Open in a new tab</a> or <a href="${p.docs ? p.docs.url : '#'}" download>download a copy</a>.</p></div>${media}`;
const btn = $('doc-btn');
if (btn) btn.addEventListener('click', () => {
  const box = $('docview'), frame = box.querySelector('iframe');
  const opening = box.hidden;
  if (opening && !frame.getAttribute('src')) frame.src = p.docs.url;
  box.hidden = !opening;
  btn.setAttribute('aria-expanded', opening);
  btn.textContent = opening ? 'CLOSE DOCUMENTATION' : 'LEARN MORE: OPEN FULL DOCUMENTATION';
});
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
