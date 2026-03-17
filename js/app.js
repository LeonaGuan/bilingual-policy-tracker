// ── Main Application ──

import { policies, getStatePolicyType, getPoliciesByState, POLICY_TYPES, POLICY_TYPE_COLORS } from './data/policies.js';
import { filterPolicies, getStateFillColor } from './utils/helpers.js';
import { renderMap, updateMapColors, getStateName } from './components/map.js';
import { renderPolicyList } from './components/policyCard.js';
import { renderFilters } from './components/filters.js';
import { initStatePanel, openStatePanel } from './components/stateDetail.js';
import { renderStatsBar } from './components/stats.js';
import { renderTimeline } from './components/timeline.js';
import { renderFederalSection } from './components/federalSection.js';
import { renderDataSection } from './components/dataSection.js';
import { renderCompareSection } from './components/compareSection.js';
import { renderScatterSection } from './components/scatterSection.js';

// ── State ──
let currentSection = 'map';
let currentFilters = {};
let mapSvg = null;
let filtersCtrl = null;
let tooltip = null;

// ── Initialize ──
function init() {
  initStatePanel();
  setupNavigation();
  setupTooltip();
  renderAllSections();
  showSection('map');
}

// ── Navigation ──
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const section = link.dataset.section;
      showSection(section);
    });
  });
}

function showSection(sectionId) {
  currentSection = sectionId;

  // Update nav
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === sectionId);
  });

  // Update sections
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `section-${sectionId}`);
  });
}

// ── Tooltip ──
function setupTooltip() {
  tooltip = document.getElementById('map-tooltip');
}

function showTooltip(stateAbbr, event) {
  if (!tooltip) return;
  const stateName = getStateName(stateAbbr);
  const policyType = getStatePolicyType(stateAbbr);

  tooltip.querySelector('.map-tooltip-state').textContent = `${stateName} (${stateAbbr})`;
  tooltip.querySelector('.map-tooltip-type').textContent = policyType;
  tooltip.classList.add('visible');

  positionTooltip(event);
}

function positionTooltip(event) {
  if (!tooltip) return;
  const x = event.clientX + 15;
  const y = event.clientY - 10;
  tooltip.style.left = x + 'px';
  tooltip.style.top = y + 'px';
}

function hideTooltip() {
  if (tooltip) tooltip.classList.remove('visible');
}

// ── Render All Sections ──
function renderAllSections() {
  renderMapSection();
  renderPoliciesSection();
  renderTimelineSection();
  renderFederalSectionView();
  renderDataSectionView();
  renderCompareSectionView();
  renderScatterSectionView();
}

// ── Map Section ──
function renderMapSection() {
  const statsContainer = document.getElementById('stats-bar');
  const mapContainer = document.getElementById('map-area');

  // Stats bar
  renderStatsBar(statsContainer);

  // Map
  mapSvg = renderMap(mapContainer, {
    onStateClick: handleStateClick,
    onStateHover: (stateAbbr, event) => showTooltip(stateAbbr, event),
    onStateLeave: hideTooltip,
    getStateColor: (abbr) => getStateFillColor(getStatePolicyType(abbr)),
  });

  // Track mouse movement for tooltip positioning
  if (mapSvg) {
    mapSvg.addEventListener('mousemove', positionTooltip);
  }
}

function handleStateClick(stateAbbr) {
  hideTooltip();
  const stateName = getStateName(stateAbbr);
  const statePolicies = getPoliciesByState(stateName);
  openStatePanel(stateName, statePolicies, stateAbbr);
}

// ── Policies Section ──
function renderPoliciesSection() {
  const filtersContainer = document.getElementById('policies-filters');
  const listContainer = document.getElementById('policies-list');

  filtersCtrl = renderFilters(filtersContainer, policies, {
    onChange: (filters) => {
      currentFilters = filters;
      updatePolicyList(listContainer);
    },
  });

  updatePolicyList(listContainer);
}

function updatePolicyList(container) {
  const filtered = filterPolicies(policies, currentFilters);
  renderPolicyList(container, filtered, {
    onClick: (policy) => {
      const statePolicies = getPoliciesByState(policy.state);
      openStatePanel(policy.state, statePolicies, policy.stateAbbr);
    },
  });
  if (filtersCtrl) {
    filtersCtrl.updateCount(filtered.length, policies.length);
  }
}

// ── Timeline Section ──
function renderTimelineSection() {
  const container = document.getElementById('timeline-content');
  renderTimeline(container);
}

// ── Federal Section ──
function renderFederalSectionView() {
  const container = document.getElementById('federal-content');
  renderFederalSection(container);
}

// ── Data Section ──
function renderDataSectionView() {
  const container = document.getElementById('data-content');
  renderDataSection(container);
}

// ── Compare Section ──
function renderCompareSectionView() {
  const container = document.getElementById('compare-content');
  renderCompareSection(container);
}

// ── Scatter Section ──
function renderScatterSectionView() {
  const container = document.getElementById('scatter-content');
  renderScatterSection(container);
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', init);
