// ── Census/NCES Data Section Component ──

import { censusF33Data, ncesELLData, dataSourceMetadata } from '../data/census_nces.js';
import { getStatePolicyType, POLICY_TYPE_COLORS } from '../data/policies.js';
import { policyTypeClass } from '../utils/helpers.js';

// ── Formatters ──
function formatDollars(val) {
  if (val >= 1e6) return `$${(val / 1e6).toFixed(1)}B`;
  if (val >= 1e3) return `$${(val / 1e3).toFixed(1)}M`;
  return `$${val.toLocaleString()}`;
}

function formatNumber(val) {
  if (val >= 1e6) return `${(val / 1e6).toFixed(1)}M`;
  if (val >= 1e3) return `${(val / 1e3).toFixed(1)}K`;
  return val.toLocaleString();
}

// ── Sort state ──
let currentSort = { column: 'state', direction: 'asc' };

function sortData(data, column, direction) {
  return [...data].sort((a, b) => {
    let aVal = a[column];
    let bVal = b[column];
    if (typeof aVal === 'string') {
      return direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return direction === 'asc' ? aVal - bVal : bVal - aVal;
  });
}

/**
 * Render the full data section
 */
export function renderDataSection(container) {
  container.innerHTML = '';

  // Header
  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `
    <h2 class="section-title">Education Finance & ELL Enrollment Data</h2>
    <p class="section-subtitle">Census F-33 school finance data and NCES English Language Learner enrollment by state</p>
  `;
  container.appendChild(header);

  // Tab switcher
  const tabBar = document.createElement('div');
  tabBar.className = 'data-tabs';
  tabBar.innerHTML = `
    <button class="data-tab active" data-tab="ell">ELL Enrollment by State</button>
    <button class="data-tab" data-tab="finance">Education Finance by State</button>
    <button class="data-tab" data-tab="sources">Data Sources</button>
  `;
  container.appendChild(tabBar);

  const tabContent = document.createElement('div');
  tabContent.id = 'data-tab-content';
  container.appendChild(tabContent);

  // Tab switching
  tabBar.querySelectorAll('.data-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabBar.querySelectorAll('.data-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderDataTab(tabContent, tab.dataset.tab);
    });
  });

  renderDataTab(tabContent, 'ell');
}

function renderDataTab(container, tab) {
  container.innerHTML = '';
  if (tab === 'ell') renderELLTable(container);
  else if (tab === 'finance') renderFinanceTable(container);
  else if (tab === 'sources') renderSourcesTab(container);
}

// ── ELL Table ──
function renderELLTable(container) {
  // Top stats
  const meta = dataSourceMetadata.ncesELL;
  const statsBar = document.createElement('div');
  statsBar.className = 'stats-bar';
  statsBar.innerHTML = `
    <div class="stat-card"><div class="stat-number total">5.3M</div><div class="stat-label">ELL Students Nationally</div></div>
    <div class="stat-card"><div class="stat-number mandate">10.6%</div><div class="stat-label">of Public School Students</div></div>
    <div class="stat-card"><div class="stat-number dual">300+</div><div class="stat-label">Languages Spoken</div></div>
    <div class="stat-card"><div class="stat-number permissive">76.4%</div><div class="stat-label">Speak Spanish</div></div>
  `;
  container.appendChild(statsBar);

  // Top 10 bar chart
  const chartWrapper = document.createElement('div');
  chartWrapper.className = 'data-chart-wrapper';
  const topStates = [...ncesELLData].sort((a, b) => b.ellPercent - a.ellPercent).slice(0, 15);
  const maxPct = topStates[0]?.ellPercent || 1;

  chartWrapper.innerHTML = `
    <h3 class="data-chart-title">Top 15 States by ELL Percentage</h3>
    <div class="bar-chart">
      ${topStates.map(s => {
        const width = (s.ellPercent / maxPct * 100).toFixed(1);
        const color = POLICY_TYPE_COLORS[getStatePolicyType(s.stateAbbr)] || '#6b7280';
        return `
          <div class="bar-row">
            <span class="bar-label">${s.stateAbbr}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${width}%;background:${color}"></div>
            </div>
            <span class="bar-value">${s.ellPercent}%</span>
          </div>`;
      }).join('')}
    </div>
    <p class="data-chart-note">Bar colors match policy type: blue=Mandate, green=Permissive, red=Restrictive, purple=Dual-Language, gray=No Statute</p>
  `;
  container.appendChild(chartWrapper);

  // Fastest growing bar chart
  const growthWrapper = document.createElement('div');
  growthWrapper.className = 'data-chart-wrapper';
  const topGrowth = [...ncesELLData].sort((a, b) => b.growthPercent - a.growthPercent).slice(0, 10);
  const maxGrowth = topGrowth[0]?.growthPercent || 1;

  growthWrapper.innerHTML = `
    <h3 class="data-chart-title">Top 10 States by 5-Year ELL Growth (2016–2021)</h3>
    <div class="bar-chart">
      ${topGrowth.map(s => {
        const width = (s.growthPercent / maxGrowth * 100).toFixed(1);
        const color = POLICY_TYPE_COLORS[getStatePolicyType(s.stateAbbr)] || '#6b7280';
        return `
          <div class="bar-row">
            <span class="bar-label">${s.stateAbbr}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${width}%;background:${color}"></div>
            </div>
            <span class="bar-value">+${s.growthPercent.toFixed(1)}%</span>
          </div>`;
      }).join('')}
    </div>
  `;
  container.appendChild(growthWrapper);

  // Full table
  renderSortableTable(container, {
    title: 'ELL Enrollment by State (Fall 2021)',
    data: ncesELLData,
    columns: [
      { key: 'state', label: 'State', format: v => v },
      { key: 'totalEnrollment', label: 'Total Students', format: formatNumber },
      { key: 'ellCount', label: 'ELL Students', format: formatNumber },
      { key: 'ellPercent', label: 'ELL %', format: v => `${v}%` },
      { key: 'growthPercent', label: '5yr Growth', format: v => `${v > 0 ? '+' : ''}${v.toFixed(1)}%` },
    ],
    defaultSort: { column: 'ellPercent', direction: 'desc' },
  });
}

// ── Finance Table ──
function renderFinanceTable(container) {
  // Top stats
  const meta = dataSourceMetadata.censusF33;
  const nat = meta.nationalTotals;
  const statsBar = document.createElement('div');
  statsBar.className = 'stats-bar';
  statsBar.innerHTML = `
    <div class="stat-card"><div class="stat-number total">${formatDollars(nat.totalRevenue)}</div><div class="stat-label">Total Revenue (${nat.dataYear})</div></div>
    <div class="stat-card"><div class="stat-number mandate">${formatDollars(nat.federalRevenue)}</div><div class="stat-label">Federal Revenue</div></div>
    <div class="stat-card"><div class="stat-number permissive">${formatDollars(nat.stateRevenue)}</div><div class="stat-label">State Revenue</div></div>
    <div class="stat-card"><div class="stat-number dual">$${nat.averagePerPupilExpenditure.toLocaleString()}</div><div class="stat-label">Avg Per-Pupil (${nat.dataYear})</div></div>
  `;
  container.appendChild(statsBar);

  // Per-pupil chart
  const chartWrapper = document.createElement('div');
  chartWrapper.className = 'data-chart-wrapper';
  const topSpend = [...censusF33Data].sort((a, b) => b.perPupilExpenditure - a.perPupilExpenditure).slice(0, 15);
  const maxSpend = topSpend[0]?.perPupilExpenditure || 1;

  chartWrapper.innerHTML = `
    <h3 class="data-chart-title">Top 15 States by Per-Pupil Spending (${nat.dataYear})</h3>
    <div class="bar-chart">
      ${topSpend.map(s => {
        const width = (s.perPupilExpenditure / maxSpend * 100).toFixed(1);
        const color = POLICY_TYPE_COLORS[getStatePolicyType(s.stateAbbr)] || '#6b7280';
        return `
          <div class="bar-row">
            <span class="bar-label">${s.stateAbbr}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${width}%;background:${color}"></div>
            </div>
            <span class="bar-value">$${s.perPupilExpenditure.toLocaleString()}</span>
          </div>`;
      }).join('')}
    </div>
  `;
  container.appendChild(chartWrapper);

  // Full table
  renderSortableTable(container, {
    title: 'Education Finance by State',
    data: censusF33Data,
    columns: [
      { key: 'state', label: 'State', format: v => v },
      { key: 'enrollment', label: 'Enrollment', format: formatNumber },
      { key: 'perPupilExpenditure', label: 'Per-Pupil $', format: v => `$${v.toLocaleString()}` },
      { key: 'totalRevenue', label: 'Total Revenue', format: v => formatDollars(v) },
      { key: 'federalRevenue', label: 'Federal $', format: v => formatDollars(v) },
      { key: 'stateRevenue', label: 'State $', format: v => formatDollars(v) },
      { key: 'localRevenue', label: 'Local $', format: v => formatDollars(v) },
    ],
    defaultSort: { column: 'perPupilExpenditure', direction: 'desc' },
  });
}

// ── Sortable Table ──
function renderSortableTable(container, { title, data, columns, defaultSort }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'data-table-wrapper';

  const titleEl = document.createElement('h3');
  titleEl.className = 'data-chart-title';
  titleEl.textContent = title;
  wrapper.appendChild(titleEl);

  const tableContainer = document.createElement('div');
  tableContainer.className = 'data-table-scroll';
  wrapper.appendChild(tableContainer);

  let sort = { ...defaultSort };

  function render() {
    const sorted = sortData(data, sort.column, sort.direction);
    const arrow = sort.direction === 'asc' ? ' \u25B2' : ' \u25BC';

    tableContainer.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            ${columns.map(c => {
              const active = sort.column === c.key;
              return `<th class="data-th ${active ? 'sorted' : ''}" data-col="${c.key}">
                ${c.label}${active ? arrow : ''}
              </th>`;
            }).join('')}
          </tr>
        </thead>
        <tbody>
          ${sorted.map(row => `
            <tr>
              ${columns.map(c => {
                const val = row[c.key];
                const cellClass = c.key === 'growthPercent' ? (val > 0 ? 'positive' : val < 0 ? 'negative' : '') : '';
                return `<td class="data-td ${cellClass}">${c.format(val)}</td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    tableContainer.querySelectorAll('.data-th').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.dataset.col;
        if (sort.column === col) {
          sort.direction = sort.direction === 'asc' ? 'desc' : 'asc';
        } else {
          sort.column = col;
          sort.direction = 'desc';
        }
        render();
      });
    });
  }

  render();
  container.appendChild(wrapper);
}

// ── Sources Tab ──
function renderSourcesTab(container) {
  const meta = dataSourceMetadata;

  const wrapper = document.createElement('div');
  wrapper.className = 'data-sources-wrapper';
  wrapper.innerHTML = `
    <div class="federal-grid">
      <div class="federal-card">
        <div class="federal-card-icon">&#128202;</div>
        <div class="federal-card-title">Census F-33: School System Finances</div>
        <div class="federal-card-description">
          <strong>Revenue data:</strong> ${meta.censusF33.revenueSource}<br>
          <strong>Year:</strong> ${meta.censusF33.revenueYear}<br>
          <strong>Units:</strong> ${meta.censusF33.revenueUnits}<br><br>
          <strong>Per-pupil expenditure:</strong> ${meta.censusF33.expenditureSource}<br>
          <strong>Year:</strong> ${meta.censusF33.expenditureYear}<br>
          <strong>Units:</strong> ${meta.censusF33.perPupilUnits}
        </div>
        <div class="federal-card-impact">
          <strong>Note:</strong> ${meta.censusF33.bilingualNote}
        </div>
        <div class="data-source-links">
          ${meta.censusF33.urls.map(u => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="policy-source-link"><span class="source-icon">&#128279;</span>${new URL(u).hostname}<span class="source-external">&#8599;</span></a>`).join('')}
        </div>
      </div>

      <div class="federal-card">
        <div class="federal-card-icon">&#127891;</div>
        <div class="federal-card-title">NCES: English Language Learner Data</div>
        <div class="federal-card-description">
          <strong>Table:</strong> ${meta.ncesELL.table}<br>
          <strong>Source:</strong> ${meta.ncesELL.dataSource}<br>
          <strong>Current year:</strong> ${meta.ncesELL.currentYear}<br>
          <strong>Prior year:</strong> ${meta.ncesELL.priorYear}
        </div>
        <div class="federal-card-impact">
          <strong>Key findings:</strong>
          <ul style="margin:0.5rem 0 0 1rem;font-size:0.82rem;">
            ${meta.ncesELL.keyFindings.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <div class="data-source-links">
          ${meta.ncesELL.urls.map(u => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="policy-source-link"><span class="source-icon">&#128279;</span>${new URL(u).hostname}<span class="source-external">&#8599;</span></a>`).join('')}
        </div>
      </div>
    </div>
  `;
  container.appendChild(wrapper);
}
