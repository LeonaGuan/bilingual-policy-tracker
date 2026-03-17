// ── Filters Component ──

import { POLICY_TYPES, STATUS } from '../data/policies.js';
import { getDecades, debounce } from '../utils/helpers.js';

/**
 * Render the filter bar
 */
export function renderFilters(container, policies, { onChange }) {
  container.innerHTML = '';

  const bar = document.createElement('div');
  bar.className = 'filters-bar';

  // Search input
  const search = document.createElement('input');
  search.type = 'text';
  search.className = 'search-input';
  search.placeholder = 'Search by state, law name, or keyword...';
  search.addEventListener('input', debounce(() => {
    onChange(getFilterValues());
  }, 200));

  // Policy type dropdown
  const typeSelect = document.createElement('select');
  typeSelect.className = 'filter-select';
  typeSelect.innerHTML = `
    <option value="">All Policy Types</option>
    ${Object.values(POLICY_TYPES).map(t => `<option value="${t}">${t}</option>`).join('')}
  `;
  typeSelect.addEventListener('change', () => onChange(getFilterValues()));

  // Status dropdown
  const statusSelect = document.createElement('select');
  statusSelect.className = 'filter-select';
  statusSelect.innerHTML = `
    <option value="">All Statuses</option>
    ${Object.values(STATUS).map(s => `<option value="${s}">${s}</option>`).join('')}
  `;
  statusSelect.addEventListener('change', () => onChange(getFilterValues()));

  // Decade dropdown
  const decades = getDecades(policies);
  const decadeSelect = document.createElement('select');
  decadeSelect.className = 'filter-select';
  decadeSelect.innerHTML = `
    <option value="">All Decades</option>
    ${decades.map(d => `<option value="${d}">${d}s</option>`).join('')}
  `;
  decadeSelect.addEventListener('change', () => onChange(getFilterValues()));

  // Result count
  const countEl = document.createElement('span');
  countEl.className = 'filter-count';
  countEl.id = 'filter-count';

  function getFilterValues() {
    return {
      search: search.value,
      policyType: typeSelect.value,
      status: statusSelect.value,
      decade: decadeSelect.value,
    };
  }

  bar.appendChild(search);
  bar.appendChild(typeSelect);
  bar.appendChild(statusSelect);
  bar.appendChild(decadeSelect);
  bar.appendChild(countEl);
  container.appendChild(bar);

  return {
    updateCount(count, total) {
      countEl.textContent = `${count} of ${total} policies`;
    },
    reset() {
      search.value = '';
      typeSelect.value = '';
      statusSelect.value = '';
      decadeSelect.value = '';
      onChange(getFilterValues());
    },
  };
}
