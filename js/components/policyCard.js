// ── Policy Card Component ──

import { policyTypeClass, statusClass } from '../utils/helpers.js';

/**
 * Render a single policy card
 */
export function renderPolicyCard(policy, { onClick } = {}) {
  const card = document.createElement('div');
  card.className = `policy-card type-${policyTypeClass(policy.policyType)}`;
  if (onClick) {
    card.addEventListener('click', (e) => {
      // Don't trigger card click when clicking the source link
      if (e.target.closest('.policy-source-link')) return;
      onClick(policy);
    });
  }

  const yearText = policy.year ? `Enacted ${policy.year}` : 'No specific year';
  const repealNote = policy.repealedBy
    ? `<div class="policy-detail-row"><span class="policy-detail-label">Repealed by:</span><span class="policy-detail-value">${policy.repealedBy} (${policy.repealYear})</span></div>`
    : '';
  const amendNote = policy.amendedYear
    ? `<div class="policy-detail-row"><span class="policy-detail-label">Amended:</span><span class="policy-detail-value">${policy.amendedYear}</span></div>`
    : '';
  const triggerNote = policy.ellTrigger
    ? `<div class="policy-detail-row"><span class="policy-detail-label">ELL Trigger:</span><span class="policy-detail-value">${policy.ellTrigger}</span></div>`
    : '';
  const notesNote = policy.notes
    ? `<div class="policy-detail-row"><span class="policy-detail-label">Notes:</span><span class="policy-detail-value">${policy.notes}</span></div>`
    : '';

  const sourceLink = policy.sourceUrl
    ? `<div class="policy-source">
        <a href="${policy.sourceUrl}" target="_blank" rel="noopener noreferrer" class="policy-source-link" title="View original legislation">
          <span class="source-icon">&#128279;</span>
          ${policy.sourceLabel || 'View Original Source'}
          <span class="source-external">&#8599;</span>
        </a>
       </div>`
    : '';

  card.innerHTML = `
    <div class="policy-card-header">
      <div>
        <div class="policy-state">${policy.state}<span class="policy-state-abbr">${policy.stateAbbr}</span></div>
      </div>
      <div class="policy-badges">
        <span class="badge badge-${policyTypeClass(policy.policyType)}">${policy.policyType}</span>
        <span class="badge badge-${statusClass(policy.currentStatus)}">${policy.currentStatus}</span>
      </div>
    </div>
    <div class="policy-legislation">${policy.legislation}</div>
    <div class="policy-year">${yearText}</div>
    <div class="policy-description">${policy.description}</div>
    <div class="policy-details">
      ${triggerNote}
      ${repealNote}
      ${amendNote}
      ${notesNote}
    </div>
    ${sourceLink}
  `;

  return card;
}

/**
 * Render a list of policy cards into a container
 */
export function renderPolicyList(container, policies, options = {}) {
  container.innerHTML = '';

  if (policies.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">&#128269;</div>
        <div class="empty-state-text">No policies match your filters</div>
      </div>
    `;
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'policy-grid';

  for (const policy of policies) {
    grid.appendChild(renderPolicyCard(policy, options));
  }

  container.appendChild(grid);
}
