/**
 * SANIDHYA SAHOO - PORTFOLIO INTERACTION ENGINE
 * Features: Tab Navigation, Neural Graph Canvas, Theme Switcher,
 * Audio Synthesis FX, Interactive ML Simulators, & Modals.
 */

// Global State
const state = {
  currentTab: 'bio',
  theme: localStorage.getItem('ss_theme') || 'light',
  audioEnabled: localStorage.getItem('ss_audio') === 'true',
  viewMode: localStorage.getItem('ss_view_mode') || 'phone' // 'phone' or 'wide'
};

// ==========================================================================
// 1. SOUND EFFECTS SYNTHESIZER (Web Audio API)
// ==========================================================================
let audioCtx = null;

function initAudio() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
}

function playCyberClick(frequency = 800, duration = 0.04, type = 'sine') {
  if (!state.audioEnabled) return;
  try {
    initAudio();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 0.4, audioCtx.currentTime + duration);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn('Audio synthesis note:', e);
  }
}

// ==========================================================================
// 2. TAB NAVIGATION SYSTEM
// ==========================================================================
const TABS = ['bio', 'skills', 'work', 'reach'];

function switchTab(tabId, pushHistory = true) {
  if (!TABS.includes(tabId)) tabId = 'bio';
  state.currentTab = tabId;

  // Sound FX
  playCyberClick(700, 0.05, 'triangle');

  // Update panels
  document.querySelectorAll('.screen-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  const targetPanel = document.getElementById(`panel-${tabId}`);
  if (targetPanel) {
    targetPanel.classList.add('active');
    // Scroll top of viewport smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update dock buttons
  document.querySelectorAll('.dock-tab').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-target') === tabId) {
      btn.classList.add('active');
    }
  });

  // URL hash sync
  if (pushHistory && window.location.hash !== `#${tabId}`) {
    history.pushState(null, '', `#${tabId}`);
  }
}

// ==========================================================================
// 3. TOAST NOTIFICATION SYSTEM
// ==========================================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const icon = type === 'success' ? '✓' : type === 'copy' ? '📋' : 'ℹ';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;

  container.appendChild(toast);
  playCyberClick(1200, 0.08, 'sine');

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

// ==========================================================================
// 4. MODAL MANAGEMENT
// ==========================================================================
function openModal(modalId) {
  closeAllModals();
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    playCyberClick(900, 0.06);
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.classList.remove('open');
  });
  document.body.style.overflow = '';
}

// Close modal on escape key or clicking backdrop
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

// ==========================================================================
// 5. INTERACTIVE PROJECT PLAYGROUNDS
// ==========================================================================
function openPlayground(projectKey) {
  const titleElem = document.getElementById('playground-title');
  const badgeElem = document.getElementById('playground-badge');
  const contentElem = document.getElementById('playground-content');

  if (projectKey === 'house-price') {
    badgeElem.innerText = 'ML_REGRESSION // XGBOOST';
    titleElem.innerText = 'House Price Valuation Predictor';
    contentElem.innerHTML = `
      <p style="font-size: 0.88rem; color: var(--color-text-secondary); margin-bottom: 1.25rem;">
        Adjust the real-estate features below to run client-side inference simulated with an XGBoost Regression model.
      </p>

      <div class="sim-grid">
        <div class="form-group">
          <label>Square Footage (Sq Ft): <span id="val-sqft" style="color:var(--color-brand-teal); font-weight:bold;">2,150</span></label>
          <input type="range" id="input-sqft" min="600" max="6000" step="50" value="2150" oninput="updateHousePrediction()">
        </div>
        <div class="form-group">
          <label>Bedrooms: <span id="val-bed" style="color:var(--color-brand-teal); font-weight:bold;">3</span></label>
          <input type="range" id="input-bed" min="1" max="7" step="1" value="3" oninput="updateHousePrediction()">
        </div>
        <div class="form-group">
          <label>Bathrooms: <span id="val-bath" style="color:var(--color-brand-teal); font-weight:bold;">2.5</span></label>
          <input type="range" id="input-bath" min="1" max="5" step="0.5" value="2.5" oninput="updateHousePrediction()">
        </div>
        <div class="form-group">
          <label>Location Quality Rating (1-10): <span id="val-loc" style="color:var(--color-brand-teal); font-weight:bold;">8.5</span></label>
          <input type="range" id="input-loc" min="1" max="10" step="0.5" value="8.5" oninput="updateHousePrediction()">
        </div>
      </div>

      <div class="sim-metric-box">
        <span class="sim-metric-label">PREDICTED VALUATION</span>
        <div class="sim-metric-val" id="pred-house-price">$384,200</div>
        <span style="font-size: 0.72rem; color: var(--color-text-muted); font-family: var(--font-mono);">R² SCORE: 0.942 | RMSE: ±$14,200</span>
      </div>

      <div style="margin-top: 1.25rem;">
        <h4 style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--color-brand-teal);">MODEL FEATURE IMPORTANCE WEIGHTS:</h4>
        <div class="sim-feature-bar-list">
          <div class="sim-feature-row">
            <span class="sim-feature-name">Square Footage</span>
            <div class="sim-feature-track"><div class="sim-feature-fill" style="width: 85%;"></div></div>
            <span>46%</span>
          </div>
          <div class="sim-feature-row">
            <span class="sim-feature-name">Location Grade</span>
            <div class="sim-feature-track"><div class="sim-feature-fill" style="width: 62%;"></div></div>
            <span>31%</span>
          </div>
          <div class="sim-feature-row">
            <span class="sim-feature-name">Bed / Bath Ratio</span>
            <div class="sim-feature-track"><div class="sim-feature-fill" style="width: 32%;"></div></div>
            <span>15%</span>
          </div>
        </div>
      </div>
    `;
    openModal('modal-playground');
    updateHousePrediction();
  } 
  else if (projectKey === 'credit-wise') {
    badgeElem.innerText = 'FINANCE_CLASSIFICATION // LIGHTGBM';
    titleElem.innerText = 'Credit Wise Risk Engine';
    contentElem.innerHTML = `
      <p style="font-size: 0.88rem; color: var(--color-text-secondary); margin-bottom: 1.25rem;">
        Simulate loan default probabilities using SMOTE-balanced gradient boosting classification.
      </p>

      <div class="sim-grid">
        <div class="form-group">
          <label>Credit Score (FICO): <span id="val-score" style="color:var(--color-brand-teal); font-weight:bold;">720</span></label>
          <input type="range" id="input-score" min="450" max="850" step="5" value="720" oninput="updateCreditRisk()">
        </div>
        <div class="form-group">
          <label>Debt-to-Income (DTI %): <span id="val-dti" style="color:var(--color-brand-teal); font-weight:bold;">24%</span></label>
          <input type="range" id="input-dti" min="5" max="65" step="1" value="24" oninput="updateCreditRisk()">
        </div>
        <div class="form-group">
          <label>Annual Income ($): <span id="val-income" style="color:var(--color-brand-teal); font-weight:bold;">$85,000</span></label>
          <input type="range" id="input-income" min="20000" max="250000" step="5000" value="85000" oninput="updateCreditRisk()">
        </div>
        <div class="form-group">
          <label>Requested Loan ($): <span id="val-loan" style="color:var(--color-brand-teal); font-weight:bold;">$25,000</span></label>
          <input type="range" id="input-loan" min="2000" max="100000" step="2000" value="25000" oninput="updateCreditRisk()">
        </div>
      </div>

      <div class="sim-metric-box">
        <span class="sim-metric-label">DEFAULT RISK ASSESSMENT</span>
        <div class="sim-metric-val" id="pred-risk-score" style="color: #10b981;">LOW (4.8%)</div>
        <span id="pred-risk-decision" style="font-size: 0.76rem; font-weight: bold; color: var(--color-brand-teal); font-family: var(--font-mono);">DECISION: APPROVED // TIER A</span>
      </div>
    `;
    openModal('modal-playground');
    updateCreditRisk();
  }
  else if (projectKey === 'resume-parser') {
    badgeElem.innerText = 'NLP_PIPELINE // SPACY & REGEX';
    titleElem.innerText = 'Resume Entity Extraction Demo';
    contentElem.innerHTML = `
      <p style="font-size: 0.88rem; color: var(--color-text-secondary); margin-bottom: 1.25rem;">
        Paste sample candidate text below to see spaCy custom entity recognition (NER) extract structured skills, credentials, and roles.
      </p>

      <div class="form-group">
        <label>Resume Candidate Text:</label>
        <textarea id="nlp-input-text" rows="4" style="font-family: var(--font-mono); font-size: 0.8rem;" oninput="runNLPEntityExtraction()">Sanidhya Sahoo is a Data Science and Machine Learning Engineer graduating with B.Tech in Computer Science from CV Raman Global University. Expert in Python, XGBoost, PyTorch, SQL, Docker, and spaCy NLP pipelines with 2 years of predictive modeling experience.</textarea>
      </div>

      <div style="margin-top: 1rem;">
        <h4 style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--color-brand-teal); margin-bottom: 0.5rem;">EXTRACTED NAMED ENTITIES:</h4>
        <div id="nlp-entity-output" style="background: var(--color-surface-card); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--color-card-border); min-height: 80px;">
          <!-- Entities injected -->
        </div>
      </div>
    `;
    openModal('modal-playground');
    runNLPEntityExtraction();
  }
  else if (projectKey === 'student-db') {
    badgeElem.innerText = 'FULLSTACK_DATABASE // POSTGRESQL & API';
    titleElem.innerText = 'Student Management DB Schema & Query Inspector';
    contentElem.innerHTML = `
      <p style="font-size: 0.88rem; color: var(--color-text-secondary); margin-bottom: 1.25rem;">
        Test simulated RESTful endpoints and view relational database schemas with live query executions.
      </p>

      <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
        <button class="mini-tag" style="cursor:pointer;" onclick="runDBQuery('SELECT * FROM students WHERE gpa >= 3.8')">Query: High Honors Students</button>
        <button class="mini-tag" style="cursor:pointer;" onclick="runDBQuery('SELECT course_name, COUNT(enrollment_id) FROM enrollments GROUP BY course_name')">Query: Course Enrollments</button>
        <button class="mini-tag" style="cursor:pointer;" onclick="runDBQuery('GET /api/v1/metrics/department_performance')">API: Department Stats</button>
      </div>

      <div style="background: #091216; color: #a5f3fc; padding: 1rem; border-radius: var(--radius-md); font-family: var(--font-mono); font-size: 0.78rem; overflow-x: auto;">
        <div style="color: #64748b; margin-bottom: 0.5rem;">$ psql -U postgres -d student_management</div>
        <div id="db-query-cmd" style="color: #00e5cc; margin-bottom: 0.5rem;">SELECT * FROM students LIMIT 3;</div>
        <pre id="db-query-result" style="margin: 0; color: #f1f5f9;">
[
  { "id": 1042, "name": "Sanidhya Sahoo", "dept": "CSE", "gpa": 3.92, "status": "Active" },
  { "id": 1043, "name": "Elena Rostova", "dept": "AI/ML", "gpa": 3.88, "status": "Active" },
  { "id": 1044, "name": "Marcus Vance", "dept": "Data Eng", "gpa": 3.75, "status": "Active" }
]
        </pre>
      </div>
    `;
    openModal('modal-playground');
  }
}

// Live Calculations for Simulators
function updateHousePrediction() {
  const sqft = parseFloat(document.getElementById('input-sqft')?.value || 2150);
  const bed = parseFloat(document.getElementById('input-bed')?.value || 3);
  const bath = parseFloat(document.getElementById('input-bath')?.value || 2.5);
  const loc = parseFloat(document.getElementById('input-loc')?.value || 8.5);

  document.getElementById('val-sqft').innerText = sqft.toLocaleString();
  document.getElementById('val-bed').innerText = bed;
  document.getElementById('val-bath').innerText = bath;
  document.getElementById('val-loc').innerText = loc;

  // Simulated regression formula based on trained weights
  const basePrice = 65000;
  const price = basePrice + (sqft * 115) + (bed * 14500) + (bath * 18000) + (loc * 16500);
  const formatted = '$' + Math.round(price).toLocaleString();
  
  const display = document.getElementById('pred-house-price');
  if (display) display.innerText = formatted;
}

function updateCreditRisk() {
  const score = parseFloat(document.getElementById('input-score')?.value || 720);
  const dti = parseFloat(document.getElementById('input-dti')?.value || 24);
  const income = parseFloat(document.getElementById('input-income')?.value || 85000);
  const loan = parseFloat(document.getElementById('input-loan')?.value || 25000);

  document.getElementById('val-score').innerText = score;
  document.getElementById('val-dti').innerText = dti + '%';
  document.getElementById('val-income').innerText = '$' + income.toLocaleString();
  document.getElementById('val-loan').innerText = '$' + loan.toLocaleString();

  // Probability calculation
  const loanToIncome = (loan / income) * 100;
  let riskProb = (850 - score) * 0.08 + (dti * 0.55) + (loanToIncome * 0.45) - 20;
  riskProb = Math.max(1.2, Math.min(96.5, riskProb));

  const display = document.getElementById('pred-risk-score');
  const decision = document.getElementById('pred-risk-decision');

  if (display && decision) {
    display.innerText = `${riskProb < 15 ? 'LOW' : riskProb < 35 ? 'MODERATE' : 'HIGH'} (${riskProb.toFixed(1)}%)`;
    if (riskProb < 15) {
      display.style.color = '#10b981';
      decision.innerText = 'DECISION: APPROVED // TIER A (LOWEST APR)';
      decision.style.color = '#10b981';
    } else if (riskProb < 35) {
      display.style.color = '#f59e0b';
      decision.innerText = 'DECISION: CONDITIONAL APPROVAL // MANUAL REVIEW';
      decision.style.color = '#f59e0b';
    } else {
      display.style.color = '#ef4444';
      decision.innerText = 'DECISION: HIGH RISK // REQUIRES CO-SIGNER';
      decision.style.color = '#ef4444';
    }
  }
}

function runNLPEntityExtraction() {
  const text = document.getElementById('nlp-input-text')?.value || '';
  const output = document.getElementById('nlp-entity-output');
  if (!output) return;

  const skillKeywords = ['Python', 'XGBoost', 'PyTorch', 'SQL', 'Docker', 'spaCy', 'NLP', 'Data Science', 'Machine Learning', 'Predictive Modeling', 'Algorithms'];
  const eduKeywords = ['B.Tech', 'Computer Science', 'CV Raman Global University', 'Degree'];
  
  let badges = '';
  skillKeywords.forEach(k => {
    if (new RegExp(`\\b${k}\\b`, 'i').test(text)) {
      badges += `<span class="entity-badge entity-skill">SKILL: ${k}</span>`;
    }
  });

  eduKeywords.forEach(k => {
    if (new RegExp(`\\b${k}\\b`, 'i').test(text)) {
      badges += `<span class="entity-badge entity-edu">EDU: ${k}</span>`;
    }
  });

  if (!badges) {
    badges = '<span style="color:var(--color-text-muted); font-size:0.8rem;">No recognizable entities found in text snippet.</span>';
  }

  output.innerHTML = badges;
}

function runDBQuery(query) {
  const cmdElem = document.getElementById('db-query-cmd');
  const resElem = document.getElementById('db-query-result');
  if (!cmdElem || !resElem) return;

  cmdElem.innerText = query;
  playCyberClick(1100, 0.05);

  if (query.includes('gpa >= 3.8')) {
    resElem.innerText = JSON.stringify([
      { id: 1042, name: "Sanidhya Sahoo", dept: "CSE", gpa: 3.92, status: "Active" },
      { id: 1043, name: "Elena Rostova", dept: "AI/ML", gpa: 3.88, status: "Active" }
    ], null, 2);
  } else if (query.includes('GROUP BY')) {
    resElem.innerText = JSON.stringify([
      { course_name: "Machine Learning Foundations", total_enrolled: 142 },
      { course_name: "Relational Database Architectures", total_enrolled: 98 },
      { course_name: "Deep Learning & NLP", total_enrolled: 76 }
    ], null, 2);
  } else {
    resElem.innerText = JSON.stringify({
      status: "SUCCESS_200",
      department: "CSE & AI",
      avg_gpa: 3.68,
      placement_rate: "94.2%",
      active_research_labs: 4
    }, null, 2);
  }
}

// ==========================================================================
// 6. CONTACT & SOCIAL ACTIONS
// ==========================================================================
function handleContactClick(channel) {
  playCyberClick(850, 0.04);
  if (channel === 'linkedin') {
    window.open('https://www.linkedin.com/in/sanidhya-sahoo-910312326', '_blank');
    showToast('Opening LinkedIn profile...', 'info');
  } else if (channel === 'github') {
    window.open('https://github.com/Dudul12', '_blank');
    showToast('Opening GitHub: Dudul12...', 'info');
  } else if (channel === 'email') {
    navigator.clipboard.writeText('dudul1267@gmail.com').then(() => {
      showToast('Copied dudul1267@gmail.com to clipboard!', 'copy');
    }).catch(() => {
      window.location.href = 'mailto:dudul1267@gmail.com';
    });
  }
}

function handleCollabSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('input-name')?.value || 'Friend';
  const type = document.getElementById('input-type')?.value;

  closeAllModals();
  showToast(`Thank you, ${name}! Collaboration request transmitted for ${type}.`, 'success');
  
  const form = document.getElementById('collab-form');
  if (form) form.reset();
}

function downloadResumePDF() {
  window.print();
  showToast('Opening print dialog for PDF download...', 'info');
}

// ==========================================================================
// 7. NEURAL GRAPH CANVAS ANIMATION
// ==========================================================================
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const nodeCount = Math.floor((width * height) / 22000);
  const nodes = [];

  for (let i = 0; i < Math.max(28, nodeCount); i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 1.2
    });
  }

  let mouseX = -1000;
  let mouseY = -1000;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const isDark = document.body.classList.contains('theme-dark');
    const nodeColor = isDark ? 'rgba(0, 229, 204, 0.45)' : 'rgba(0, 89, 82, 0.28)';
    const lineColor = isDark ? 'rgba(0, 229, 204, ' : 'rgba(0, 89, 82, ';

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      // Draw node point
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      // Connect near neighbors
      for (let j = i + 1; j < nodes.length; j++) {
        const nodeB = nodes[j];
        const dx = node.x - nodeB.x;
        const dy = node.y - nodeB.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * (isDark ? 0.18 : 0.09);
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(nodeB.x, nodeB.y);
          ctx.strokeStyle = `${lineColor}${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Proximity to mouse
      const mdx = node.x - mouseX;
      const mdy = node.y - mouseY;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < 100) {
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = `${lineColor}${0.18})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

// ==========================================================================
// 8. EVENT LISTENERS & INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize Theme
  if (state.theme === 'dark') {
    document.body.classList.replace('theme-light', 'theme-dark');
  } else {
    document.body.classList.replace('theme-dark', 'theme-light');
  }

  // 2. Viewport View Mode (Phone vs Wide)
  const deviceFrame = document.getElementById('device-frame');
  if (state.viewMode === 'wide' && deviceFrame) {
    deviceFrame.classList.add('wide-mode');
  }

  // 3. Audio FX State
  updateSoundIcon();

  // 4. Tab Navigation Events
  document.querySelectorAll('.dock-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      switchTab(target);
    });
  });

  // Buttons in Bio Tab
  document.getElementById('btn-goto-projects')?.addEventListener('click', () => {
    switchTab('work');
  });

  document.getElementById('btn-open-resume')?.addEventListener('click', () => {
    openModal('modal-resume');
  });

  document.getElementById('btn-open-collab-modal')?.addEventListener('click', () => {
    openModal('modal-collab');
  });

  // Brand Logo Click -> Return to Bio
  document.getElementById('header-brand')?.addEventListener('click', () => {
    switchTab('bio');
  });

  // View Mode Switcher Button
  document.getElementById('btn-view-mode')?.addEventListener('click', () => {
    if (deviceFrame) {
      deviceFrame.classList.toggle('wide-mode');
      const isWide = deviceFrame.classList.contains('wide-mode');
      state.viewMode = isWide ? 'wide' : 'phone';
      localStorage.setItem('ss_view_mode', state.viewMode);
      playCyberClick(900, 0.05);
      showToast(isWide ? 'Wide Desktop Mode Enabled' : 'Phone App Mode Enabled');
    }
  });

  // Theme Switcher Button
  document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
    const isDark = document.body.classList.contains('theme-dark');
    if (isDark) {
      document.body.classList.replace('theme-dark', 'theme-light');
      state.theme = 'light';
    } else {
      document.body.classList.replace('theme-light', 'theme-dark');
      state.theme = 'dark';
    }
    localStorage.setItem('ss_theme', state.theme);
    playCyberClick(1000, 0.05);
    showToast(`Theme: ${state.theme === 'dark' ? 'Cyber-Blueprint Dark' : 'Blueprint Light'}`);
  });

  // Sound FX Toggle Button
  document.getElementById('btn-sound-toggle')?.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    localStorage.setItem('ss_audio', state.audioEnabled.toString());
    updateSoundIcon();
    if (state.audioEnabled) {
      playCyberClick(1200, 0.06);
      showToast('Audio FX Activated 🔊');
    } else {
      showToast('Audio FX Muted 🔇');
    }
  });

  function updateSoundIcon() {
    const onIcon = document.querySelector('.icon-sound-on');
    const offIcon = document.querySelector('.icon-sound-off');
    if (onIcon && offIcon) {
      onIcon.style.display = state.audioEnabled ? 'block' : 'none';
      offIcon.style.display = state.audioEnabled ? 'none' : 'block';
    }
  }

  // Interactive Skill Pills Popup
  document.querySelectorAll('.interactive-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const desc = pill.getAttribute('data-desc') || 'Core competency in production ML and engineering workflows.';
      const title = pill.innerText.trim();
      
      const titleElem = document.getElementById('skill-detail-title');
      const textElem = document.getElementById('skill-detail-text');
      if (titleElem && textElem) {
        titleElem.innerText = title;
        textElem.innerText = desc;
        openModal('modal-skill-detail');
      }
    });
  });

  // Keyboard Navigation (Left/Right Arrow or 1, 2, 3, 4)
  window.addEventListener('keydown', (e) => {
    // Avoid triggering when focused on input
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    const currentIndex = TABS.indexOf(state.currentTab);
    if (e.key === 'ArrowRight') {
      const nextIndex = (currentIndex + 1) % TABS.length;
      switchTab(TABS[nextIndex]);
    } else if (e.key === 'ArrowLeft') {
      const prevIndex = (currentIndex - 1 + TABS.length) % TABS.length;
      switchTab(TABS[prevIndex]);
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      const index = parseInt(e.key, 10) - 1;
      if (TABS[index]) switchTab(TABS[index]);
    }
  });

  // Initial Route Check via URL Hash
  const initialHash = window.location.hash.replace('#', '');
  if (TABS.includes(initialHash)) {
    switchTab(initialHash, false);
  } else {
    switchTab('bio', false);
  }

  // Initialize Canvas
  initNeuralCanvas();
});