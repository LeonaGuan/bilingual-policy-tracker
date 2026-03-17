// ── Timeline Component ──

import { getTimeline } from '../data/policies.js';
import { federalLaws } from '../data/federal.js';
import { policyTypeClass } from '../utils/helpers.js';

/**
 * Render the timeline view combining state and federal milestones
 */
export function renderTimeline(container) {
  container.innerHTML = '';

  // Combine state policies with year + federal laws
  const stateItems = getTimeline().map(p => ({
    year: p.year,
    title: `${p.state}: ${p.legislation}`,
    subtitle: p.description,
    type: policyTypeClass(p.policyType),
    status: p.currentStatus,
    isFederal: false,
  }));

  const federalItems = federalLaws.map(f => ({
    year: f.year,
    title: f.name,
    subtitle: f.description,
    type: 'federal',
    status: f.currentStatus,
    isFederal: true,
  }));

  const allItems = [...stateItems, ...federalItems]
    .sort((a, b) => a.year - b.year);

  const wrapper = document.createElement('div');
  wrapper.className = 'timeline-container';

  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `
    <h2 class="section-title">Legislative Timeline</h2>
    <p class="section-subtitle">Key bilingual education milestones from 1968 to present</p>
  `;
  wrapper.appendChild(header);

  const timeline = document.createElement('div');
  timeline.className = 'timeline';

  for (const item of allItems) {
    const el = document.createElement('div');
    el.className = 'timeline-item';

    const statusBadgeCls = item.status === 'Repealed' ? 'badge-repealed'
      : item.status === 'Amended' ? 'badge-amended'
      : item.status === 'Replaced' ? 'badge-repealed'
      : 'badge-active';

    el.innerHTML = `
      <div class="timeline-dot ${item.type}"></div>
      <div class="timeline-year">${item.year}</div>
      <div class="timeline-title">${item.isFederal ? '&#127963;&#65039; ' : ''}${item.title}</div>
      <div class="timeline-subtitle">${item.subtitle}</div>
      <div class="timeline-badge">
        <span class="badge ${statusBadgeCls}">${item.status}</span>
        ${item.isFederal ? '<span class="badge badge-mandate">Federal</span>' : ''}
      </div>
    `;

    timeline.appendChild(el);
  }

  wrapper.appendChild(timeline);
  container.appendChild(wrapper);
}
