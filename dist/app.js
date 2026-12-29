'use strict';
const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('.nav a')];
function showPage(focus = false) {
  const requested = location.hash.slice(1) || 'home';
  const id = pages.some(page => page.id === requested) ? requested : 'home';
  pages.forEach(page => { page.hidden = page.id !== id; });
  navLinks.forEach(link => {
    if (link.hash === `#${id}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = id === 'home' ? 'Praveen Raj Kalidoss — AI & Security' : `${id[0].toUpperCase() + id.slice(1)} — Praveen Raj Kalidoss`;
  window.scrollTo(0, 0);
  if (focus) document.querySelector(`#${id} h1, #${id} h2`).focus({preventScroll: true});
}
window.addEventListener('hashchange', () => showPage(true));
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.getElementById('main').focus();
});
showPage();

function activateTab(tab, group) {
  const tabs = [...group.querySelectorAll('[role="tab"]')];
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    if (group.classList.contains('tabs')) document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
  if (tab.dataset.project) renderProject(tab.dataset.project);
}
document.querySelectorAll('[role="tablist"]').forEach(group => {
  group.addEventListener('click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) activateTab(tab, group);
  });
  group.addEventListener('keydown', event => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(document.activeElement);
    if (index < 0) return;
    let target;
    if (event.key === 'ArrowRight') target = tabs[(index + 1) % tabs.length];
    if (event.key === 'ArrowLeft') target = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === 'Home') target = tabs[0];
    if (event.key === 'End') target = tabs[tabs.length - 1];
    if (target) { event.preventDefault(); activateTab(target, group); target.focus(); }
  });
});

const projects = {
  dns: {
    category: 'MACHINE LEARNING / NETWORK SECURITY', title: 'DNS Tunneling Detection',
    description: 'A hybrid detection framework combining statistical traffic analysis, Random Forest, LSTM, and decision fusion to identify suspicious DNS activity.',
    detail: 'PCAP analysis and a Streamlit monitoring dashboard bring model outputs into a practical traffic review workflow.',
    tags: ['Python', 'Scikit-learn', 'LSTM', 'Streamlit'], url: 'https://github.com/praveenrajasneo/dns-tunneling-detection',
    label: 'NETWORK INTELLIGENCE', foot: 'OBSERVE · ANALYZE · CLASSIFY', input: 'DNS traffic', models: ['Random Forest', 'LSTM'], output: 'Decision fusion'
  },
  agent: {
    category: 'AGENTIC AI / GROUNDED GENERATION', title: 'Grounded Research Agent',
    description: 'An investigative assistant that retrieves live information and builds answers around real, traceable sources.',
    detail: 'LangGraph orchestrates retrieval, validation, and generation. The assistant flags insufficient grounding rather than presenting unsupported claims as facts.',
    tags: ['Python', 'LangGraph', 'LLMs', 'Streamlit'], url: 'https://github.com/praveenrajasneo/AI-chatbot',
    label: 'RETRIEVAL BEFORE GENERATION', foot: 'RETRIEVE · VALIDATE · CITE', input: 'Research question', models: ['Live sources', 'Validation'], output: 'Grounded answer'
  },
  vision: {
    category: 'COMPUTER VISION / REAL-TIME TRACKING', title: 'Vehicle Tracker',
    description: 'GPU-accelerated traffic junction monitoring with real-time vehicle detection, persistent tracking IDs, and directional transit alerts.',
    detail: 'YOLOv8 and ByteTrack process video files, webcam input, or RTSP streams. Configurable zones identify when tracked vehicles move between directions.',
    tags: ['Python', 'YOLOv8', 'ByteTrack', 'OpenCV'], url: 'https://github.com/praveenrajasneo/vehicle-tracker',
    label: 'REAL-TIME COMPUTER VISION', foot: 'DETECT · TRACK · UNDERSTAND', input: 'Video stream', models: ['YOLOv8', 'ByteTrack'], output: 'Directional alerts'
  }
};
function renderProject(key) {
  const p = projects[key];
  const set = (id, text) => { document.getElementById(id).textContent = text; };
  set('project-category', p.category); set('project-title', p.title);
  set('project-description', p.description); set('project-detail', p.detail);
  set('visual-label', p.label); set('visual-foot', p.foot);
  document.getElementById('project-link').href = p.url;
  document.getElementById('project-panel').setAttribute('aria-labelledby', `project-${key}`);
  const tags = document.getElementById('project-tags');
  tags.replaceChildren(...p.tags.map(tag => { const el = document.createElement('span'); el.textContent = tag; return el; }));
  const nodes = document.querySelectorAll('.diagram-node');
  nodes[0].textContent = p.input; nodes[1].textContent = p.output;
  document.querySelectorAll('.diagram-models span').forEach((span, index) => { span.textContent = p.models[index]; });
}

const motionButton = document.querySelector('.motion-control');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused = reducedMotion.matches;
try { const saved = localStorage.getItem('praveen-motion'); if (saved !== null) motionPaused = saved === 'paused'; } catch {}
function applyMotion() {
  document.body.classList.toggle('paused', motionPaused);
  const label = `${motionPaused ? 'Play' : 'Pause'} background animation`;
  motionButton.setAttribute('aria-label', label); motionButton.title = label;
  motionButton.setAttribute('aria-pressed', String(motionPaused));
  motionButton.querySelector('use').setAttribute('href', motionPaused ? '#i-play' : '#i-pause');
}
applyMotion();
motionButton.addEventListener('click', () => {
  motionPaused = !motionPaused; applyMotion();
  try { localStorage.setItem('praveen-motion', motionPaused ? 'paused' : 'playing'); } catch {}
});
document.getElementById('copy-email').addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try { await navigator.clipboard.writeText('praveenraj2k05@gmail.com'); status.textContent = 'Email address copied. Let’s talk!'; }
  catch { status.textContent = 'Please select the email address above to copy it, or click it to open your email app.'; }
});
document.getElementById('year').textContent = new Date().getFullYear();
