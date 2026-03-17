// ── Stats Dashboard Component ──

import { getStats, POLICY_TYPES } from '../data/policies.js';
import { policyTypeClass } from '../utils/helpers.js';

/**
 * Render the stats bar at the top of the page
 */
export function renderStatsBar(container) {
  const stats = getStats();

  container.innerHTML = '';
  const bar = document.createElement('div');
  bar.className = 'stats-bar';

  const items = [
    { number: stats.totalStates, label: 'States Covered', cls: 'total' },
    { number: stats.byType[POLICY_TYPES.MANDATE] || 0, label: 'Mandate States', cls: 'mandate' },
    { number: stats.byType[POLICY_TYPES.PERMISSIVE] || 0, label: 'Permissive States', cls: 'permissive' },
    { number: stats.byType[POLICY_TYPES.DUAL_LANGUAGE] || 0, label: 'Dual-Language', cls: 'dual' },
    { number: stats.byType[POLICY_TYPES.RESTRICTIVE] || 0, label: 'Restrictive/English-Only', cls: 'restrictive' },
    { number: stats.byType[POLICY_TYPES.NO_STATUTE] || 0, label: 'No State Statute', cls: 'no-statute' },
  ];

  for (const item of items) {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `
      <div class="stat-number ${item.cls}">${item.number}</div>
      <div class="stat-label">${item.label}</div>
    `;
    bar.appendChild(card);
  }

  container.appendChild(bar);
}

/**
 * Render the ELL population stats section
 */
export function renderELLStats(container, ellStats) {
  const grid = document.createElement('div');
  grid.className = 'ell-stats-grid';
  grid.innerHTML = `
    <div class="ell-stat-item">
      <div class="ell-stat-value">${ellStats.totalELLStudents}</div>
      <div class="ell-stat-label">ELL Students Nationally</div>
    </div>
    <div class="ell-stat-item">
      <div class="ell-stat-value">${ellStats.percentOfPublicSchool}</div>
      <div class="ell-stat-label">of Public School Students</div>
    </div>
    <div class="ell-stat-item">
      <div class="ell-stat-value">${ellStats.totalLanguages}</div>
      <div class="ell-stat-label">Languages Spoken</div>
    </div>
    <div class="ell-stat-item">
      <div class="ell-stat-value">${ellStats.primaryLanguage.split('(')[0].trim()}</div>
      <div class="ell-stat-label">${ellStats.primaryLanguage.match(/\((.+)\)/)?.[1] || 'Primary Language'}</div>
    </div>
  `;
  container.appendChild(grid);
}
