// ── Scatter Plot Explorer ──

import { censusF33Data, ncesELLData } from '../data/census_nces.js';
import { titleIIIData } from '../data/titleiii.js';
import { getStatePolicyType, getPoliciesByState, POLICY_TYPE_COLORS } from '../data/policies.js';

// ── Merge all data by state ──
function getMergedData() {
  const map = {};
  ncesELLData.forEach(s => { map[s.stateAbbr] = { ...s }; });
  censusF33Data.forEach(s => {
    if (map[s.stateAbbr]) Object.assign(map[s.stateAbbr], {
      totalRevenue: s.totalRevenue,
      federalRevenue: s.federalRevenue,
      stateRevenue: s.stateRevenue,
      localRevenue: s.localRevenue,
      perPupilExpenditure: s.perPupilExpenditure,
      financeEnrollment: s.enrollment,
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
  });
  return Object.values(map);
}

// ── Axis definitions ──
const AXES = [
  { key: 'ellPercent', label: 'ELL %', fmt: v => `${v.toFixed(1)}%` },
  { key: 'ellCount', label: 'ELL Student Count', fmt: v => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : v >= 1e3 ? `${(v/1e3).toFixed(0)}K` : v.toString() },
  { key: 'growthPercent', label: 'ELL Growth % (2016-2021)', fmt: v => `${v > 0 ? '+' : ''}${v.toFixed(1)}%` },
  { key: 'perPupilExpenditure', label: 'Per-Pupil Spending ($)', fmt: v => `$${v.toLocaleString()}` },
  { key: 'titleIIIAllocation', label: 'Title III Allocation ($)', fmt: v => v >= 1e6 ? `$${(v/1e6).toFixed(1)}M` : `$${(v/1e3).toFixed(0)}K` },
  { key: 'titleIIIPerELL', label: 'Title III per ELL Student ($)', fmt: v => `$${Math.round(v).toLocaleString()}` },
  { key: 'totalEnrollment', label: 'Total Enrollment', fmt: v => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${(v/1e3).toFixed(0)}K` },
  { key: 'totalRevenue', label: 'Total Revenue ($K)', fmt: v => v >= 1e6 ? `$${(v/1e6).toFixed(1)}B` : `$${(v/1e3).toFixed(1)}M` },
  { key: 'federalRevenue', label: 'Federal Revenue ($K)', fmt: v => v >= 1e6 ? `$${(v/1e6).toFixed(1)}B` : `$${(v/1e3).toFixed(1)}M` },
  { key: 'stateRevenue', label: 'State Revenue ($K)', fmt: v => v >= 1e6 ? `$${(v/1e6).toFixed(1)}B` : `$${(v/1e3).toFixed(1)}M` },
];

// ── SVG Constants ──
const W = 700, H = 480;
const PAD = { top: 30, right: 30, bottom: 60, left: 80 };
const PW = W - PAD.left - PAD.right;
const PH = H - PAD.top - PAD.bottom;

export function renderScatterSection(container) {
  container.innerHTML = '';
  const data = getMergedData();

  let xAxis = 'ellPercent';
  let yAxis = 'perPupilExpenditure';
  let sizeBy = 'ellCount';
  let highlightType = 'all';

  // Header
  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `
    <h2 class="section-title">Scatter Plot Explorer</h2>
    <p class="section-subtitle">Explore relationships between ELL demographics, funding, and policy across all 50 states</p>
  `;
  container.appendChild(header);

  // Controls
  const controls = document.createElement('div');
  controls.className = 'scatter-controls';
  controls.innerHTML = `
    <div class="scatter-axis-group">
      <label class="scatter-label">X Axis</label>
      <select id="scatter-x" class="compare-select">
        ${AXES.map(a => `<option value="${a.key}" ${a.key === xAxis ? 'selected' : ''}>${a.label}</option>`).join('')}
      </select>
    </div>
    <div class="scatter-axis-group">
      <label class="scatter-label">Y Axis</label>
      <select id="scatter-y" class="compare-select">
        ${AXES.map(a => `<option value="${a.key}" ${a.key === yAxis ? 'selected' : ''}>${a.label}</option>`).join('')}
      </select>
    </div>
    <div class="scatter-axis-group">
      <label class="scatter-label">Dot Size</label>
      <select id="scatter-size" class="compare-select">
        <option value="fixed">Same Size</option>
        ${AXES.slice(0, 6).map(a => `<option value="${a.key}" ${a.key === sizeBy ? 'selected' : ''}>${a.label}</option>`).join('')}
      </select>
    </div>
    <div class="scatter-axis-group">
      <label class="scatter-label">Highlight</label>
      <select id="scatter-highlight" class="compare-select">
        <option value="all">All Policy Types</option>
        <option value="Mandate">Mandate</option>
        <option value="Permissive">Permissive</option>
        <option value="Restrictive">Restrictive</option>
        <option value="Dual-Language">Dual-Language</option>
        <option value="No Specific Statute">No Statute</option>
      </select>
    </div>
  `;
  container.appendChild(controls);

  // Chart container
  const chartWrap = document.createElement('div');
  chartWrap.className = 'scatter-chart-wrap';
  chartWrap.innerHTML = `<div id="scatter-svg-container" class="scatter-svg-container"></div>`;
  container.appendChild(chartWrap);

  // Tooltip
  const tooltip = document.createElement('div');
  tooltip.className = 'scatter-tooltip';
  tooltip.style.display = 'none';
  chartWrap.appendChild(tooltip);

  // Legend
  const legend = document.createElement('div');
  legend.className = 'scatter-legend';
  legend.innerHTML = Object.entries(POLICY_TYPE_COLORS).map(([type, color]) =>
    `<span class="legend-item"><span class="legend-dot" style="background:${color}"></span>${type}</span>`
  ).join('');
  container.appendChild(legend);

  // Insights area
  const insights = document.createElement('div');
  insights.id = 'scatter-insights';
  insights.className = 'scatter-insights';
  container.appendChild(insights);

  // ── Events ──
  controls.querySelector('#scatter-x').addEventListener('change', e => { xAxis = e.target.value; render(); });
  controls.querySelector('#scatter-y').addEventListener('change', e => { yAxis = e.target.value; render(); });
  controls.querySelector('#scatter-size').addEventListener('change', e => { sizeBy = e.target.value; render(); });
  controls.querySelector('#scatter-highlight').addEventListener('change', e => { highlightType = e.target.value; render(); });

  function render() {
    const svgContainer = document.getElementById('scatter-svg-container');
    svgContainer.innerHTML = '';

    const xDef = AXES.find(a => a.key === xAxis);
    const yDef = AXES.find(a => a.key === yAxis);
    const sizeDef = sizeBy !== 'fixed' ? AXES.find(a => a.key === sizeBy) : null;

    // Get valid data points
    const points = data.filter(d => d[xAxis] != null && d[yAxis] != null && !isNaN(d[xAxis]) && !isNaN(d[yAxis]));

    const xVals = points.map(d => d[xAxis]);
    const yVals = points.map(d => d[yAxis]);
    const xMin = Math.min(...xVals);
    const xMax = Math.max(...xVals);
    const yMin = Math.min(...yVals);
    const yMax = Math.max(...yVals);
    const xRange = xMax - xMin || 1;
    const yRange = yMax - yMin || 1;
    const xPad = xRange * 0.05;
    const yPad = yRange * 0.05;

    // Size scale
    let sizeVals, sizeMin, sizeMax;
    if (sizeDef) {
      sizeVals = points.map(d => d[sizeBy] || 0);
      sizeMin = Math.min(...sizeVals);
      sizeMax = Math.max(...sizeVals);
    }
    function getRadius(d) {
      if (!sizeDef) return 8;
      const v = d[sizeBy] || 0;
      const norm = (v - sizeMin) / ((sizeMax - sizeMin) || 1);
      return 5 + norm * 18;
    }

    // Scales
    function scaleX(v) { return PAD.left + ((v - (xMin - xPad)) / (xRange + 2 * xPad)) * PW; }
    function scaleY(v) { return PAD.top + PH - ((v - (yMin - yPad)) / (yRange + 2 * yPad)) * PH; }

    // Build SVG
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('class', 'scatter-svg');

    // Grid lines
    const gridCount = 5;
    for (let i = 0; i <= gridCount; i++) {
      const xv = xMin - xPad + (xRange + 2 * xPad) * i / gridCount;
      const yv = yMin - yPad + (yRange + 2 * yPad) * i / gridCount;
      // Horizontal grid
      const hLine = document.createElementNS(ns, 'line');
      Object.entries({ x1: PAD.left, x2: W - PAD.right, y1: scaleY(yv), y2: scaleY(yv), stroke: '#e2e8f0', 'stroke-width': 1 }).forEach(([k, v]) => hLine.setAttribute(k, v));
      svg.appendChild(hLine);
      // Vertical grid
      const vLine = document.createElementNS(ns, 'line');
      Object.entries({ x1: scaleX(xv), x2: scaleX(xv), y1: PAD.top, y2: H - PAD.bottom, stroke: '#e2e8f0', 'stroke-width': 1 }).forEach(([k, v]) => vLine.setAttribute(k, v));
      svg.appendChild(vLine);
      // Y labels
      const yLabel = document.createElementNS(ns, 'text');
      yLabel.setAttribute('x', PAD.left - 8);
      yLabel.setAttribute('y', scaleY(yv) + 4);
      yLabel.setAttribute('text-anchor', 'end');
      yLabel.setAttribute('class', 'scatter-axis-tick');
      yLabel.textContent = yDef.fmt(yv);
      svg.appendChild(yLabel);
      // X labels
      const xLabel = document.createElementNS(ns, 'text');
      xLabel.setAttribute('x', scaleX(xv));
      xLabel.setAttribute('y', H - PAD.bottom + 18);
      xLabel.setAttribute('text-anchor', 'middle');
      xLabel.setAttribute('class', 'scatter-axis-tick');
      xLabel.textContent = xDef.fmt(xv);
      svg.appendChild(xLabel);
    }

    // Axis labels
    const xAxisLabel = document.createElementNS(ns, 'text');
    xAxisLabel.setAttribute('x', W / 2);
    xAxisLabel.setAttribute('y', H - 8);
    xAxisLabel.setAttribute('text-anchor', 'middle');
    xAxisLabel.setAttribute('class', 'scatter-axis-label');
    xAxisLabel.textContent = xDef.label;
    svg.appendChild(xAxisLabel);

    const yAxisLabel = document.createElementNS(ns, 'text');
    yAxisLabel.setAttribute('x', 16);
    yAxisLabel.setAttribute('y', H / 2);
    yAxisLabel.setAttribute('text-anchor', 'middle');
    yAxisLabel.setAttribute('class', 'scatter-axis-label');
    yAxisLabel.setAttribute('transform', `rotate(-90, 16, ${H / 2})`);
    yAxisLabel.textContent = yDef.label;
    svg.appendChild(yAxisLabel);

    // Data points - sort smaller on top (larger dots first)
    const sorted = [...points].sort((a, b) => getRadius(b) - getRadius(a));
    sorted.forEach(d => {
      const cx = scaleX(d[xAxis]);
      const cy = scaleY(d[yAxis]);
      const r = getRadius(d);
      const color = POLICY_TYPE_COLORS[d.policyType] || '#6b7280';
      const isHighlighted = highlightType === 'all' || d.policyType === highlightType;

      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', r);
      circle.setAttribute('fill', color);
      circle.setAttribute('fill-opacity', isHighlighted ? 0.75 : 0.15);
      circle.setAttribute('stroke', isHighlighted ? color : '#ccc');
      circle.setAttribute('stroke-width', isHighlighted ? 2 : 1);
      circle.setAttribute('class', 'scatter-dot');
      circle.setAttribute('data-state', d.stateAbbr);
      svg.appendChild(circle);

      // State label
      if (isHighlighted) {
        const label = document.createElementNS(ns, 'text');
        label.setAttribute('x', cx);
        label.setAttribute('y', cy - r - 3);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('class', 'scatter-state-label');
        label.textContent = d.stateAbbr;
        svg.appendChild(label);
      }
    });

    svgContainer.appendChild(svg);

    // ── Hover events ──
    svg.querySelectorAll('.scatter-dot').forEach(dot => {
      dot.addEventListener('mouseenter', (e) => {
        const abbr = dot.getAttribute('data-state');
        const d = points.find(p => p.stateAbbr === abbr);
        if (!d) return;
        tooltip.style.display = 'block';
        tooltip.innerHTML = `
          <strong>${d.state}</strong> (${d.policyType})<br>
          ${xDef.label}: <strong>${xDef.fmt(d[xAxis])}</strong><br>
          ${yDef.label}: <strong>${yDef.fmt(d[yAxis])}</strong>
          ${sizeDef ? `<br>${sizeDef.label}: <strong>${sizeDef.fmt(d[sizeBy] || 0)}</strong>` : ''}
        `;
        dot.setAttribute('stroke-width', 3);
        dot.setAttribute('fill-opacity', 1);
      });
      dot.addEventListener('mousemove', (e) => {
        const rect = chartWrap.getBoundingClientRect();
        tooltip.style.left = (e.clientX - rect.left + 12) + 'px';
        tooltip.style.top = (e.clientY - rect.top - 10) + 'px';
      });
      dot.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
        const abbr = dot.getAttribute('data-state');
        const d = points.find(p => p.stateAbbr === abbr);
        const isH = highlightType === 'all' || (d && d.policyType === highlightType);
        dot.setAttribute('stroke-width', isH ? 2 : 1);
        dot.setAttribute('fill-opacity', isH ? 0.75 : 0.15);
      });
    });

    // ── Insights ──
    renderInsights(points, xAxis, yAxis, xDef, yDef);
  }

  function renderInsights(points, xKey, yKey, xDef, yDef) {
    const el = document.getElementById('scatter-insights');
    // Compute correlation
    const n = points.length;
    const xVals = points.map(d => d[xKey]);
    const yVals = points.map(d => d[yKey]);
    const xMean = xVals.reduce((a, b) => a + b, 0) / n;
    const yMean = yVals.reduce((a, b) => a + b, 0) / n;
    let num = 0, denX = 0, denY = 0;
    for (let i = 0; i < n; i++) {
      const dx = xVals[i] - xMean;
      const dy = yVals[i] - yMean;
      num += dx * dy;
      denX += dx * dx;
      denY += dy * dy;
    }
    const r = num / (Math.sqrt(denX * denY) || 1);
    const r2 = r * r;

    const strength = Math.abs(r) > 0.7 ? 'strong' : Math.abs(r) > 0.4 ? 'moderate' : Math.abs(r) > 0.2 ? 'weak' : 'very weak';
    const direction = r > 0 ? 'positive' : 'negative';

    // Find outliers (furthest from trend)
    const slope = num / (denX || 1);
    const intercept = yMean - slope * xMean;
    const residuals = points.map(d => ({
      state: d.state,
      stateAbbr: d.stateAbbr,
      residual: d[yKey] - (slope * d[xKey] + intercept),
      x: d[xKey],
      y: d[yKey],
    }));
    residuals.sort((a, b) => Math.abs(b.residual) - Math.abs(a.residual));
    const topOutliers = residuals.slice(0, 3);

    el.innerHTML = `
      <div class="insight-card">
        <div class="insight-title">Statistical Relationship</div>
        <div class="insight-body">
          <strong>Correlation (r):</strong> ${r.toFixed(3)} &mdash;
          <span class="insight-tag ${strength}">${strength} ${direction}</span><br>
          <strong>R-squared:</strong> ${r2.toFixed(3)} (${(r2 * 100).toFixed(1)}% of variance explained)
        </div>
      </div>
      <div class="insight-card">
        <div class="insight-title">Notable Outliers</div>
        <div class="insight-body">
          ${topOutliers.map(o => `
            <strong>${o.state}</strong>: ${xDef.fmt(o.x)} / ${yDef.fmt(o.y)}
            (${o.residual > 0 ? 'above' : 'below'} trend)<br>
          `).join('')}
        </div>
      </div>
    `;
  }

  render();
}
