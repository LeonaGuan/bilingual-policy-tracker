// ── State Comparison Tool ──

import { censusF33Data, ncesELLData } from '../data/census_nces.js';
import { titleIIIData } from '../data/titleiii.js';
import { policies, getStatePolicyType, getPoliciesByState, POLICY_TYPE_COLORS } from '../data/policies.js';

// ── Merged state data ──
function getMergedData() {
  const map = {};
  ncesELLData.forEach(s => {
    map[s.stateAbbr] = { ...s };
  });
  censusF33Data.forEach(s => {
    if (map[s.stateAbbr]) Object.assign(map[s.stateAbbr], {
      totalRevenue: s.totalRevenue,
      federalRevenue: s.federalRevenue,
      stateRevenue: s.stateRevenue,
      localRevenue: s.localRevenue,
      perPupilExpenditure: s.perPupilExpenditure,
      enrollment: s.enrollment,
    });
  });
  titleIIIData.forEach(s => {
    if (map[s.stateAbbr]) {
      map[s.stateAbbr].titleIIIAllocation = s.titleIIIAllocation;
      map[s.stateAbbr].titleIIIPerELL = s.titleIIIAllocation / (map[s.stateAbbr].ellCount || 1);
    }
  });
  Object.keys(map).forEach(abbr => {
    map[abbr].policyType = getStatePolicyType(abbr);
    const sp = getPoliciesByState(map[abbr].state);
    map[abbr].policies = sp;
  });
  return map;
}

// ── Formatters ──
function fmtDollars(v) {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `$${(v / 1e3).toFixed(0)}K`;
  return `$${Math.round(v).toLocaleString()}`;
}
function fmtNum(v) {
  if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return v.toLocaleString();
}
function fmtPct(v) { return `${v.toFixed(1)}%`; }

// ── Presets ──
const PRESETS = [
  { label: 'Top ELL %', abbrs: ['TX', 'CA', 'NM', 'NV', 'CO'] },
  { label: 'Mandate States (Top 5)', abbrs: ['TX', 'IL', 'NY', 'FL', 'WA'] },
  { label: 'Highest Growth', abbrs: ['ND', 'SD', 'WV', 'KY', 'TN'] },
  { label: 'Highest Per-Pupil $', abbrs: ['NY', 'VT', 'CT', 'NJ', 'MA'] },
  { label: 'Restrictive vs Permissive', abbrs: ['AZ', 'CA', 'MA', 'CO'] },
];

// ── Main render ──
export function renderCompareSection(container) {
  container.innerHTML = '';
  const merged = getMergedData();
  const allAbbrs = Object.keys(merged).sort((a, b) => merged[a].state.localeCompare(merged[b].state));

  let selected = ['CA', 'TX', 'NY', 'FL'];

  // Header
  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `
    <h2 class="section-title">State Comparison Tool</h2>
    <p class="section-subtitle">Select up to 5 states to compare ELL demographics, funding, and policy side by side</p>
  `;
  container.appendChild(header);

  // Controls row
  const controls = document.createElement('div');
  controls.className = 'compare-controls';
  controls.innerHTML = `
    <div class="compare-selector-row">
      <div class="compare-add-group">
        <select id="compare-add-state" class="compare-select">
          <option value="">+ Add a state...</option>
          ${allAbbrs.map(a => `<option value="${a}">${merged[a].state} (${a})</option>`).join('')}
        </select>
      </div>
      <div class="compare-presets">
        <span class="compare-presets-label">Quick select:</span>
        ${PRESETS.map((p, i) => `<button class="compare-preset-btn" data-preset="${i}">${p.label}</button>`).join('')}
      </div>
    </div>
    <div id="compare-chips" class="compare-chips"></div>
  `;
  container.appendChild(controls);

  // Results container
  const results = document.createElement('div');
  results.id = 'compare-results';
  container.appendChild(results);

  // ── Event handlers ──
  const addSelect = controls.querySelector('#compare-add-state');
  addSelect.addEventListener('change', () => {
    if (addSelect.value && !selected.includes(addSelect.value) && selected.length < 5) {
      selected.push(addSelect.value);
      render();
    }
    addSelect.value = '';
  });

  controls.querySelectorAll('.compare-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selected = [...PRESETS[parseInt(btn.dataset.preset)].abbrs];
      render();
    });
  });

  function render() {
    renderChips();
    renderResults();
  }

  function renderChips() {
    const chipsEl = document.getElementById('compare-chips');
    chipsEl.innerHTML = selected.map(abbr => {
      const color = POLICY_TYPE_COLORS[merged[abbr].policyType] || '#6b7280';
      return `<span class="compare-chip" style="border-color:${color}">
        ${merged[abbr].state}
        <button class="compare-chip-remove" data-abbr="${abbr}">&times;</button>
      </span>`;
    }).join('');
    chipsEl.querySelectorAll('.compare-chip-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        selected = selected.filter(a => a !== btn.dataset.abbr);
        render();
      });
    });
  }

  function renderResults() {
    const el = document.getElementById('compare-results');
    if (selected.length < 2) {
      el.innerHTML = `<div class="compare-empty">Select at least 2 states to compare.</div>`;
      return;
    }
    const states = selected.map(a => merged[a]).filter(Boolean);
    el.innerHTML = '';

    // 1. Policy overview cards
    el.appendChild(makeGroupedSection('Policy Overview', renderPolicyOverview(states)));

    // 2. ELL metrics comparison bars
    el.appendChild(makeGroupedSection('ELL Enrollment & Growth (NCES, Fall 2021)', renderMetricBars(states, [
      { key: 'ellPercent', label: 'ELL % of Students', fmt: fmtPct, suffix: '%' },
      { key: 'ellCount', label: 'ELL Student Count', fmt: fmtNum },
      { key: 'growthPercent', label: '5-Year ELL Growth (2016–2021)', fmt: v => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`, suffix: '%' },
    ])));

    // 3. Funding comparison bars
    el.appendChild(makeGroupedSection('Funding & Resources', renderMetricBars(states, [
      { key: 'perPupilExpenditure', label: 'Per-Pupil Spending (FY 2023)', fmt: v => `$${v.toLocaleString()}` },
      { key: 'titleIIIAllocation', label: 'Title III Allocation (FY 2023–24)', fmt: fmtDollars },
      { key: 'titleIIIPerELL', label: 'Title III per ELL Student', fmt: v => `$${Math.round(v).toLocaleString()}` },
    ])));

    // 4. Revenue breakdown stacked comparison
    el.appendChild(makeGroupedSection('Revenue Sources (Census F-33, FY 2023)', renderRevenueBreakdown(states)));

    // 5. Summary table
    el.appendChild(makeGroupedSection('Full Data Table', renderSummaryTable(states)));
  }

  function makeGroupedSection(title, content) {
    const section = document.createElement('div');
    section.className = 'compare-group';
    const heading = document.createElement('h3');
    heading.className = 'compare-group-title';
    heading.textContent = title;
    section.appendChild(heading);
    section.appendChild(content);
    return section;
  }

  // ── Policy Overview Cards ──
  function renderPolicyOverview(states) {
    const grid = document.createElement('div');
    grid.className = 'compare-card-grid';
    states.forEach(s => {
      const color = POLICY_TYPE_COLORS[s.policyType] || '#6b7280';
      const pols = s.policies || [];
      const activePol = pols.find(p => p.currentStatus === 'Active') || pols[0];
      grid.innerHTML += `
        <div class="compare-state-card" style="border-top: 4px solid ${color}">
          <div class="compare-state-name">${s.state}</div>
          <div class="compare-policy-badge" style="background:${color};color:white">${s.policyType}</div>
          ${activePol ? `
            <div class="compare-legislation">${activePol.legislation} (${activePol.year || 'N/A'})</div>
            <div class="compare-description">${activePol.description?.substring(0, 150)}${activePol.description?.length > 150 ? '...' : ''}</div>
          ` : '<div class="compare-description">No specific legislation</div>'}
        </div>
      `;
    });
    return grid;
  }

  // ── Metric Bar Groups ──
  function renderMetricBars(states, metrics) {
    const wrap = document.createElement('div');
    wrap.className = 'compare-metrics';
    metrics.forEach(m => {
      const values = states.map(s => s[m.key] || 0);
      const maxVal = Math.max(...values.map(Math.abs)) || 1;
      const group = document.createElement('div');
      group.className = 'compare-metric-group';
      group.innerHTML = `<div class="compare-metric-label">${m.label}</div>`;
      states.forEach((s, i) => {
        const val = values[i];
        const color = POLICY_TYPE_COLORS[s.policyType] || '#6b7280';
        const width = Math.abs(val) / maxVal * 100;
        group.innerHTML += `
          <div class="bar-row">
            <span class="bar-label">${s.stateAbbr}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${width.toFixed(1)}%;background:${color}"></div>
            </div>
            <span class="bar-value">${m.fmt(val)}</span>
          </div>
        `;
      });
      wrap.appendChild(group);
    });
    return wrap;
  }

  // ── Revenue Breakdown ──
  function renderRevenueBreakdown(states) {
    const wrap = document.createElement('div');
    wrap.className = 'compare-revenue';
    states.forEach(s => {
      const total = (s.federalRevenue || 0) + (s.stateRevenue || 0) + (s.localRevenue || 0);
      if (!total) return;
      const fedPct = ((s.federalRevenue || 0) / total * 100).toFixed(1);
      const stPct = ((s.stateRevenue || 0) / total * 100).toFixed(1);
      const locPct = ((s.localRevenue || 0) / total * 100).toFixed(1);
      wrap.innerHTML += `
        <div class="compare-revenue-row">
          <span class="compare-revenue-label">${s.stateAbbr}</span>
          <div class="compare-stacked-bar">
            <div class="stacked-seg federal" style="width:${fedPct}%" title="Federal: ${fedPct}%"></div>
            <div class="stacked-seg state" style="width:${stPct}%" title="State: ${stPct}%"></div>
            <div class="stacked-seg local" style="width:${locPct}%" title="Local: ${locPct}%"></div>
          </div>
          <span class="compare-revenue-total">${fmtDollars(total * 1000)}</span>
        </div>
      `;
    });
    // Legend
    wrap.innerHTML += `
      <div class="compare-revenue-legend">
        <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Federal</span>
        <span class="legend-item"><span class="legend-dot" style="background:#16a34a"></span>State</span>
        <span class="legend-item"><span class="legend-dot" style="background:#d97706"></span>Local</span>
      </div>
    `;
    return wrap;
  }

  // ── Summary Table ──
  function renderSummaryTable(states) {
    const wrap = document.createElement('div');
    wrap.className = 'data-table-scroll';
    const rows = [
      { label: 'Policy Type', fmt: s => s.policyType },
      { label: 'Total Enrollment', fmt: s => fmtNum(s.totalEnrollment || s.enrollment || 0) },
      { label: 'ELL Students (Fall 2021)', fmt: s => fmtNum(s.ellCount || 0) },
      { label: 'ELL % (Fall 2021)', fmt: s => fmtPct(s.ellPercent || 0) },
      { label: '5yr ELL Growth (2016–2021)', fmt: s => `${(s.growthPercent || 0) > 0 ? '+' : ''}${(s.growthPercent || 0).toFixed(1)}%` },
      { label: 'Per-Pupil Spending (FY 2023)', fmt: s => `$${(s.perPupilExpenditure || 0).toLocaleString()}` },
      { label: 'Title III (FY 2023–24)', fmt: s => fmtDollars(s.titleIIIAllocation || 0) },
      { label: 'Title III / ELL Student', fmt: s => `$${Math.round(s.titleIIIPerELL || 0).toLocaleString()}` },
      { label: 'Total Revenue (FY 2023)', fmt: s => fmtDollars((s.totalRevenue || 0) * 1000) },
      { label: 'Federal Revenue (FY 2023)', fmt: s => fmtDollars((s.federalRevenue || 0) * 1000) },
      { label: 'State Revenue (FY 2023)', fmt: s => fmtDollars((s.stateRevenue || 0) * 1000) },
      { label: 'Local Revenue (FY 2023)', fmt: s => fmtDollars((s.localRevenue || 0) * 1000) },
    ];
    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th class="data-th">Metric</th>
            ${states.map(s => {
              const color = POLICY_TYPE_COLORS[s.policyType] || '#6b7280';
              return `<th class="data-th" style="border-top:3px solid ${color}">${s.state}</th>`;
            }).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td class="data-td" style="font-weight:600">${r.label}</td>
              ${states.map(s => `<td class="data-td">${r.fmt(s)}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    return wrap;
  }

  // Initial render
  render();
}
