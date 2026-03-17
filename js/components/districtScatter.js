// ── District-Level Scatter Plot Component ──
// Shows per-district ELL% vs Per-Pupil Spending for a selected state.
// Source: LEApanel1.24.dta (CCD + Census F-33), SY 2020-21.
// ELL: CCD pctell_ccdlea (Fall 2020); Finance: Census F-33 FY 2021.

import { districtData } from '../data/districts.js';
import { getStatePolicyType, POLICY_TYPE_COLORS } from '../data/policies.js';

/**
 * Renders a district-level scatter plot for a given state abbreviation.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {string} stateAbbr - Two-letter state abbreviation (e.g., 'CA').
 */
export function renderDistrictScatter(container, stateAbbr) {
  const districts = districtData[stateAbbr];
  if (!districts || districts.length === 0) {
    container.innerHTML = '<p class="no-data-msg">No district-level data available for this state.</p>';
    return;
  }

  const policyColor = POLICY_TYPE_COLORS[getStatePolicyType(stateAbbr)] || '#3b82f6';

  // Compute stats
  const ellValues = districts.map(d => d.el);
  const ppValues = districts.map(d => d.pp);
  const enrollValues = districts.map(d => d.e);

  const maxEll = Math.ceil(Math.max(...ellValues) / 5) * 5 || 50;
  const minPP = Math.floor(Math.min(...ppValues) / 2000) * 2000;
  const maxPP = Math.ceil(Math.max(...ppValues) / 2000) * 2000;
  const maxEnroll = Math.max(...enrollValues);

  // SVG dimensions
  const width = 700;
  const height = 450;
  const margin = { top: 30, right: 30, bottom: 55, left: 75 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;

  // Scale functions
  const xScale = (v) => margin.left + (v / maxEll) * plotW;
  const yScale = (v) => margin.top + plotH - ((v - minPP) / (maxPP - minPP)) * plotH;
  const rScale = (v) => Math.max(3, Math.min(20, Math.sqrt(v / maxEnroll) * 25));

  // Build dots
  const dots = districts.map((d, i) => {
    const cx = xScale(d.el);
    const cy = yScale(d.pp);
    const r = rScale(d.e);
    const opacity = 0.6;
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}"
      fill="${policyColor}" opacity="${opacity}" stroke="#fff" stroke-width="0.5"
      data-idx="${i}" class="scatter-dot"/>`;
  }).join('\n');

  // X axis ticks
  const xTicks = [];
  const xStep = maxEll <= 10 ? 2 : maxEll <= 30 ? 5 : 10;
  for (let v = 0; v <= maxEll; v += xStep) {
    const x = xScale(v);
    xTicks.push(`<line x1="${x}" y1="${margin.top + plotH}" x2="${x}" y2="${margin.top + plotH + 5}" stroke="#9ca3af"/>`);
    xTicks.push(`<text x="${x}" y="${margin.top + plotH + 20}" text-anchor="middle" fill="#6b7280" font-size="11">${v}%</text>`);
    xTicks.push(`<line x1="${x}" y1="${margin.top}" x2="${x}" y2="${margin.top + plotH}" stroke="#e5e7eb" stroke-dasharray="3"/>`);
  }

  // Y axis ticks
  const yTicks = [];
  const ppRange = maxPP - minPP;
  const yStep = ppRange <= 20000 ? 5000 : ppRange <= 40000 ? 10000 : 20000;
  for (let v = minPP; v <= maxPP; v += yStep) {
    const y = yScale(v);
    yTicks.push(`<line x1="${margin.left - 5}" y1="${y}" x2="${margin.left}" y2="${y}" stroke="#9ca3af"/>`);
    yTicks.push(`<text x="${margin.left - 10}" y="${y + 4}" text-anchor="end" fill="#6b7280" font-size="11">$${(v/1000).toFixed(0)}K</text>`);
    yTicks.push(`<line x1="${margin.left}" y1="${y}" x2="${margin.left + plotW}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="3"/>`);
  }

  // Tooltip div
  const tooltipId = `scatter-tooltip-${stateAbbr}`;

  // Summary stats
  const avgEll = (ellValues.reduce((a, b) => a + b, 0) / ellValues.length).toFixed(1);
  const avgPP = Math.round(ppValues.reduce((a, b) => a + b, 0) / ppValues.length).toLocaleString();
  const totalEnroll = enrollValues.reduce((a, b) => a + b, 0);
  const totalEnrollFmt = totalEnroll >= 1e6 ? `${(totalEnroll/1e6).toFixed(1)}M` : `${(totalEnroll/1e3).toFixed(0)}K`;

  container.innerHTML = `
    <div class="district-scatter-container">
      <div class="district-scatter-header">
        <h4 class="district-scatter-title">District-Level: ELL% vs Per-Pupil Spending</h4>
        <div class="district-scatter-meta">
          ${districts.length} districts · ${totalEnrollFmt} students · Avg ELL: ${avgEll}% · Avg Per-Pupil: $${avgPP}
          <span class="district-scatter-source">Source: CCD + Census F-33, SY 2020-21 (no imputation)</span>
        </div>
      </div>
      <div class="district-scatter-chart" style="position:relative;">
        <svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;">
          <!-- Grid lines -->
          ${xTicks.join('\n')}
          ${yTicks.join('\n')}
          <!-- Axes -->
          <line x1="${margin.left}" y1="${margin.top + plotH}" x2="${margin.left + plotW}" y2="${margin.top + plotH}" stroke="#374151" stroke-width="1"/>
          <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + plotH}" stroke="#374151" stroke-width="1"/>
          <!-- Axis labels -->
          <text x="${margin.left + plotW / 2}" y="${height - 5}" text-anchor="middle" fill="#374151" font-size="13" font-weight="600">ELL % of Students</text>
          <text x="15" y="${margin.top + plotH / 2}" text-anchor="middle" fill="#374151" font-size="13" font-weight="600" transform="rotate(-90,15,${margin.top + plotH / 2})">Per-Pupil Spending ($)</text>
          <!-- Data points -->
          ${dots}
        </svg>
        <div id="${tooltipId}" class="scatter-tooltip" style="display:none;position:absolute;pointer-events:none;"></div>
      </div>
      <div class="district-scatter-legend">
        <span style="display:inline-flex;align-items:center;gap:4px;margin-right:16px;">
          <svg width="12" height="12"><circle cx="6" cy="6" r="4" fill="${policyColor}" opacity="0.6"/></svg>
          Each dot = 1 district
        </span>
        <span style="color:#6b7280;">Dot size = enrollment</span>
      </div>
    </div>
  `;

  // Add tooltip interactivity
  const svg = container.querySelector('svg');
  const tooltip = document.getElementById(tooltipId);
  if (svg && tooltip) {
    svg.addEventListener('mouseover', (e) => {
      const dot = e.target.closest('.scatter-dot');
      if (!dot) { tooltip.style.display = 'none'; return; }
      const idx = parseInt(dot.dataset.idx);
      const d = districts[idx];
      if (!d) return;
      const totalRev = ((d.fr || 0) + (d.sr || 0) + (d.lr || 0));
      const revLine = totalRev > 0
        ? `<div style="margin-top:4px;font-size:11px;color:#6b7280;">Revenue: Fed ${((d.fr||0)/totalRev*100).toFixed(0)}% · State ${((d.sr||0)/totalRev*100).toFixed(0)}% · Local ${((d.lr||0)/totalRev*100).toFixed(0)}%</div>`
        : '';
      tooltip.innerHTML = `
        <strong>${d.n}</strong><br>
        Enrollment: ${d.e.toLocaleString()}<br>
        ELL: ${d.el}% · Per-Pupil: $${d.pp.toLocaleString()}
        ${revLine}
      `;
      tooltip.style.display = 'block';
      const rect = svg.getBoundingClientRect();
      const dotRect = dot.getBoundingClientRect();
      tooltip.style.left = `${dotRect.left - rect.left + 10}px`;
      tooltip.style.top = `${dotRect.top - rect.top - 60}px`;
    });
    svg.addEventListener('mouseout', (e) => {
      if (!e.target.closest('.scatter-dot')) tooltip.style.display = 'none';
    });
  }
}
