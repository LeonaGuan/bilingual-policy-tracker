// ── State Detail Panel Component ──

import { renderPolicyCard } from './policyCard.js';
import { renderDistrictScatter } from './districtScatter.js';

let overlayEl = null;

/**
 * Initialize the state detail panel (call once)
 */
export function initStatePanel() {
  overlayEl = document.createElement('div');
  overlayEl.className = 'state-panel-overlay';
  overlayEl.innerHTML = `
    <div class="state-panel">
      <div class="state-panel-header">
        <div class="state-panel-title" id="panel-title"></div>
        <button class="state-panel-close" id="panel-close">&times;</button>
      </div>
      <div class="state-panel-body" id="panel-body"></div>
    </div>
  `;
  document.body.appendChild(overlayEl);

  // Close on overlay click
  overlayEl.addEventListener('click', (e) => {
    if (e.target === overlayEl) closeStatePanel();
  });

  // Close button
  overlayEl.querySelector('#panel-close').addEventListener('click', closeStatePanel);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeStatePanel();
  });
}

/**
 * Open the state detail panel with policies for a state
 */
export function openStatePanel(stateName, statePolicies, stateAbbr) {
  if (!overlayEl) initStatePanel();

  const title = overlayEl.querySelector('#panel-title');
  const body = overlayEl.querySelector('#panel-body');

  title.textContent = stateName;
  body.innerHTML = '';

  if (statePolicies.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">&#128196;</div>
        <div class="empty-state-text">No specific bilingual education legislation found for ${stateName}. Federal requirements (Title III, EEOA) still apply.</div>
      </div>
    `;
  } else {
    for (const policy of statePolicies) {
      body.appendChild(renderPolicyCard(policy));
    }
  }

  // District-level scatter plot (ELL% vs Per-Pupil Spending)
  if (stateAbbr) {
    const scatterContainer = document.createElement('div');
    scatterContainer.className = 'district-scatter-section';
    body.appendChild(scatterContainer);
    renderDistrictScatter(scatterContainer, stateAbbr);
  }

  overlayEl.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/**
 * Close the state detail panel
 */
export function closeStatePanel() {
  if (overlayEl) {
    overlayEl.classList.remove('open');
    document.body.style.overflow = '';
  }
}
