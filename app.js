// ═══════════════════════════════════════════
// BehaviorBridge — Application Logic
// ═══════════════════════════════════════════

const app = {
  currentStep: 1,
  selectedBehavior: null,
  selectedFunction: null,

  // ─── Initialization ───
  init() {
    this.renderBehaviorCards();
    this.renderFunctionCards();
    this.renderQuickPresets();
    this.populateBankFilters();
    this.filterBank();
  },

  // ─── Navigation ───
  showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(`section-${sectionId}`).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-nav="${sectionId}"]`).classList.add('active');

    if (sectionId === 'bank') {
      this.filterBank();
    }
  },

  goToStep(step) {
    // Hide all step panels
    document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`step-${step}`).classList.add('active');

    // Update step indicator
    document.querySelectorAll('.step-indicator .step').forEach(s => {
      const stepNum = parseInt(s.dataset.step);
      s.classList.remove('active', 'completed');
      if (stepNum === step) s.classList.add('active');
      else if (stepNum < step) s.classList.add('completed');
    });

    this.currentStep = step;
  },

  nextStep(fromStep) {
    if (fromStep === 2 && !this.selectedBehavior) return;
    if (fromStep === 3 && !this.selectedFunction) return;

    const nextStep = fromStep + 1;

    if (nextStep === 4) {
      this.generatePlan();
    }

    this.goToStep(nextStep);
  },

  prevStep(fromStep) {
    this.goToStep(fromStep - 1);
  },

  // ─── Behavior Cards ───
  renderBehaviorCards() {
    const container = document.getElementById('behavior-cards');
    container.innerHTML = BEHAVIORS.map(b => `
      <div class="selection-card" data-id="${b.id}" onclick="app.selectBehavior('${b.id}')">
        <div class="card-icon">${b.icon}</div>
        <div class="card-title">${b.label}</div>
        <div class="card-desc">${b.description}</div>
      </div>
    `).join('');
  },

  selectBehavior(id) {
    this.selectedBehavior = BEHAVIORS.find(b => b.id === id);

    document.querySelectorAll('#behavior-cards .selection-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.id === id);
    });

    document.getElementById('btn-step2-next').disabled = false;
  },

  // ─── Function Cards ───
  renderFunctionCards() {
    const container = document.getElementById('function-cards');
    container.innerHTML = FUNCTIONS.map(f => `
      <div class="selection-card" data-id="${f.id}" onclick="app.selectFunction('${f.id}')">
        <div class="card-title">${f.label}</div>
        <div class="card-desc">${f.description}</div>
      </div>
    `).join('');
  },

  selectFunction(id) {
    this.selectedFunction = FUNCTIONS.find(f => f.id === id);

    document.querySelectorAll('#function-cards .selection-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.id === id);
    });

    // Show guide questions
    const questionsContainer = document.getElementById('guide-questions');
    const questionsList = document.getElementById('guide-questions-list');
    questionsContainer.classList.remove('hidden');
    questionsList.innerHTML = '<ul>' +
      this.selectedFunction.guideQuestions.map(q => `<li>${q}</li>`).join('') +
      '</ul>';

    document.getElementById('btn-step3-next').disabled = false;
  },

  // ─── Quick Mode ───
  toggleQuickMode() {
    const panel = document.getElementById('quick-mode-panel');
    panel.classList.toggle('hidden');
  },

  renderQuickPresets() {
    const container = document.getElementById('quick-presets');
    container.innerHTML = QUICK_PRESETS.map(p => `
      <button class="quick-preset-btn" onclick="app.useQuickPreset('${p.id}')">
        ${p.label}
      </button>
    `).join('');
  },

  useQuickPreset(presetId) {
    const preset = QUICK_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    // Set student info
    document.getElementById('student-name').value = 'Student';
    document.getElementById('student-age').value = preset.studentAge;
    document.getElementById('student-setting').value = preset.setting;

    // Set selections
    this.selectedBehavior = BEHAVIORS.find(b => b.id === preset.behavior);
    this.selectedFunction = FUNCTIONS.find(f => f.id === preset.func);

    // Generate and show plan
    this.generatePlan();
    this.goToStep(4);
  },

  // ─── Plan Generation ───
  generatePlan() {
    const studentName = document.getElementById('student-name').value || 'Student';
    const studentAge = document.getElementById('student-age').value || 'Not specified';
    const studentSetting = document.getElementById('student-setting').value || 'Not specified';
    const studentNotes = document.getElementById('student-notes').value || '';

    const key = `${this.selectedBehavior.id}_${this.selectedFunction.id}`;
    const interventions = INTERVENTIONS[key];

    if (!interventions) {
      document.getElementById('plan-output').innerHTML = '<p>No interventions found for this combination. Please go back and try a different selection.</p>';
      return;
    }

    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    // Set print date
    document.getElementById('print-date').textContent = today;

    const html = `
      <!-- Section 1: Student Info -->
      <div class="plan-section">
        <div class="plan-section-header info-header">
          📋 Student Overview
        </div>
        <div class="plan-section-body">
          <div class="plan-info-grid">
            <span class="plan-info-label">Student:</span>
            <span class="plan-info-value">${this.escapeHtml(studentName)}</span>
            <span class="plan-info-label">Grade/Age:</span>
            <span class="plan-info-value">${this.escapeHtml(studentAge)}</span>
            <span class="plan-info-label">Setting:</span>
            <span class="plan-info-value">${this.escapeHtml(studentSetting)}</span>
            <span class="plan-info-label">Target Behavior:</span>
            <span class="plan-info-value">${this.selectedBehavior.icon} ${this.selectedBehavior.label}</span>
            <span class="plan-info-label">Hypothesized Function:</span>
            <span class="plan-info-value">${this.selectedFunction.label}</span>
            <span class="plan-info-label">Date Created:</span>
            <span class="plan-info-value">${today}</span>
            ${studentNotes ? `
            <span class="plan-info-label">Notes:</span>
            <span class="plan-info-value">${this.escapeHtml(studentNotes)}</span>
            ` : ''}
          </div>
        </div>
      </div>

      <!-- Section 2: Tier 1 Interventions -->
      <div class="plan-section">
        <div class="plan-section-header tier1-header">
          🟦 Tier 1 — Universal / Preventive Strategies
        </div>
        <div class="plan-section-body">
          <ul>
            ${interventions.tier1.map(i => `<li>${i}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Section 3: Tier 2 Interventions -->
      <div class="plan-section">
        <div class="plan-section-header tier2-header">
          🟨 Tier 2 — Targeted / Small Group Strategies
        </div>
        <div class="plan-section-body">
          <ul>
            ${interventions.tier2.map(i => `<li>${i}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Section 4: Tier 3 Interventions -->
      <div class="plan-section">
        <div class="plan-section-header tier3-header">
          🟥 Tier 3 — Intensive / Individualized Strategies
        </div>
        <div class="plan-section-body">
          <ul>
            ${interventions.tier3.map(i => `<li>${i}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Section 5: Data Collection -->
      <div class="plan-section">
        <div class="plan-section-header data-header">
          📊 Recommended Data Collection
        </div>
        <div class="plan-section-body">
          <p style="font-size:0.9rem;color:var(--gray-600);margin-bottom:0.75rem;">
            Tracking data is essential for measuring progress and adjusting the plan. Select a data collection method:
          </p>
          <div class="data-type-tabs">
            ${Object.keys(DATA_COLLECTION).map((key, i) => `
              <button class="data-type-tab ${i === 0 ? 'active' : ''}" onclick="app.showDataTemplate('${key}', this)">
                ${DATA_COLLECTION[key].label}
              </button>
            `).join('')}
          </div>
          <p id="data-template-desc" style="font-size:0.85rem;color:var(--gray-500);margin-bottom:0.5rem;">
            ${DATA_COLLECTION.frequency.description}
          </p>
          <div id="data-template" class="plan-data-template">${DATA_COLLECTION.frequency.template}</div>
        </div>
      </div>
    `;

    document.getElementById('plan-output').innerHTML = html;
  },

  showDataTemplate(key, btn) {
    const data = DATA_COLLECTION[key];
    document.getElementById('data-template').textContent = data.template;
    document.getElementById('data-template-desc').textContent = data.description;

    document.querySelectorAll('.data-type-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  },

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  // ─── Print ───
  printPlan() {
    window.print();
  },

  printBank() {
    window.print();
  },

  // ─── Start Over ───
  startOver() {
    this.selectedBehavior = null;
    this.selectedFunction = null;

    // Reset form
    document.getElementById('student-name').value = '';
    document.getElementById('student-age').value = '';
    document.getElementById('student-setting').value = '';
    document.getElementById('student-notes').value = '';

    // Reset card selections
    document.querySelectorAll('.selection-card').forEach(c => c.classList.remove('selected'));

    // Reset buttons
    document.getElementById('btn-step2-next').disabled = true;
    document.getElementById('btn-step3-next').disabled = true;

    // Hide guide questions
    document.getElementById('guide-questions').classList.add('hidden');

    // Hide quick mode panel
    document.getElementById('quick-mode-panel').classList.add('hidden');

    // Go to step 1
    this.goToStep(1);
  },

  // ─── Intervention Bank Browser ───
  populateBankFilters() {
    const behaviorSelect = document.getElementById('bank-behavior');
    BEHAVIORS.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = `${b.icon} ${b.label}`;
      behaviorSelect.appendChild(opt);
    });

    const functionSelect = document.getElementById('bank-function');
    FUNCTIONS.forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.label;
      functionSelect.appendChild(opt);
    });

    const tierSelect = document.getElementById('bank-tier');
    TIERS.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.label;
      tierSelect.appendChild(opt);
    });
  },

  filterBank() {
    const behaviorFilter = document.getElementById('bank-behavior').value;
    const functionFilter = document.getElementById('bank-function').value;
    const tierFilter = document.getElementById('bank-tier').value;

    const container = document.getElementById('bank-results');
    let html = '';
    let totalCount = 0;

    const behaviorsToShow = behaviorFilter === 'all'
      ? BEHAVIORS
      : BEHAVIORS.filter(b => b.id === behaviorFilter);

    const functionsToShow = functionFilter === 'all'
      ? FUNCTIONS
      : FUNCTIONS.filter(f => f.id === functionFilter);

    for (const behavior of behaviorsToShow) {
      for (const func of functionsToShow) {
        const key = `${behavior.id}_${func.id}`;
        const interventions = INTERVENTIONS[key];
        if (!interventions) continue;

        const tiersToShow = tierFilter === 'all'
          ? ['tier1', 'tier2', 'tier3']
          : [tierFilter];

        let tierHtml = '';
        for (const tier of tiersToShow) {
          const items = interventions[tier];
          if (!items || items.length === 0) continue;
          totalCount += items.length;

          const tierLabel = tier === 'tier1' ? 'Tier 1 — Universal'
            : tier === 'tier2' ? 'Tier 2 — Targeted'
            : 'Tier 3 — Intensive';

          const tierClass = tier === 'tier1' ? 't1' : tier === 'tier2' ? 't2' : 't3';

          tierHtml += `
            <div class="bank-tier">
              <div class="bank-tier-label ${tierClass}">${tierLabel}</div>
              <ul>
                ${items.map(i => `<li>${i}</li>`).join('')}
              </ul>
            </div>
          `;
        }

        if (tierHtml) {
          html += `
            <div class="bank-group">
              <div class="bank-group-header">
                ${behavior.icon} ${behavior.label} — ${func.label}
              </div>
              ${tierHtml}
            </div>
          `;
        }
      }
    }

    container.innerHTML = html || '<p style="color:var(--gray-500);text-align:center;padding:2rem;">No interventions match the selected filters.</p>';
    document.getElementById('bank-count').textContent = `${totalCount} intervention${totalCount !== 1 ? 's' : ''} found`;
  }
};

// ─── Initialize on load ───
document.addEventListener('DOMContentLoaded', () => app.init());
