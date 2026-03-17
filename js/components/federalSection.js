// ── Federal Laws Section Component ──

import { federalLaws, ellPopulationStats } from '../data/federal.js';
import { renderELLStats } from './stats.js';

/**
 * Render the federal laws and court decisions section
 */
export function renderFederalSection(container) {
  container.innerHTML = '';

  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `
    <h2 class="section-title">Federal Laws & Court Decisions</h2>
    <p class="section-subtitle">The legal foundation that governs bilingual education policy across all states</p>
  `;
  container.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'federal-grid';

  for (const law of federalLaws) {
    const card = document.createElement('div');
    card.className = 'federal-card';

    const statusBadge = law.currentStatus === 'Repealed' || law.currentStatus === 'Replaced'
      ? `<span class="badge badge-repealed">${law.currentStatus}</span>`
      : `<span class="badge badge-active">${law.currentStatus}</span>`;

    const repealNote = law.repealedBy
      ? `<div style="margin-top:0.5rem;font-size:0.82rem;color:var(--color-text-muted);">Replaced by: ${law.repealedBy}</div>`
      : '';

    const typeLabel = law.type === 'court_decision' ? 'Court Decision'
      : law.type === 'executive_order' ? 'Executive Order'
      : 'Federal Legislation';

    card.innerHTML = `
      <div class="federal-card-icon">${law.icon}</div>
      <div class="federal-card-year">${law.year} &middot; ${typeLabel} ${statusBadge}</div>
      <div class="federal-card-title">${law.name}</div>
      <div class="federal-card-description">${law.description}</div>
      <div class="federal-card-impact"><strong>Impact:</strong> ${law.impact}</div>
      ${repealNote}
    `;

    grid.appendChild(card);
  }

  container.appendChild(grid);

  // ELL population stats
  const statsHeader = document.createElement('div');
  statsHeader.className = 'section-header';
  statsHeader.style.marginTop = '2rem';
  statsHeader.innerHTML = `
    <h2 class="section-title">ELL Population Overview</h2>
    <p class="section-subtitle">English Language Learner enrollment across the United States (${ellPopulationStats.dataYear})</p>
  `;
  container.appendChild(statsHeader);

  renderELLStats(container, ellPopulationStats);
}
