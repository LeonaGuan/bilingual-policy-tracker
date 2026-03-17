// ── Utility Helpers ──

import { POLICY_TYPES, POLICY_TYPE_COLORS } from '../data/policies.js';

/**
 * Get CSS class suffix for a policy type
 */
export function policyTypeClass(type) {
  const map = {
    [POLICY_TYPES.MANDATE]: 'mandate',
    [POLICY_TYPES.PERMISSIVE]: 'permissive',
    [POLICY_TYPES.RESTRICTIVE]: 'restrictive',
    [POLICY_TYPES.DUAL_LANGUAGE]: 'dual',
    [POLICY_TYPES.NO_STATUTE]: 'no-statute',
  };
  return map[type] || 'permissive';
}

/**
 * Get CSS class suffix for a status
 */
export function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Filter policies based on criteria
 */
export function filterPolicies(policies, { search = '', policyType = '', status = '', decade = '' } = {}) {
  return policies.filter(p => {
    // Search filter
    if (search) {
      const s = search.toLowerCase();
      const matchesSearch =
        p.state.toLowerCase().includes(s) ||
        p.stateAbbr.toLowerCase().includes(s) ||
        p.legislation.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s);
      if (!matchesSearch) return false;
    }

    // Policy type filter
    if (policyType && p.policyType !== policyType) return false;

    // Status filter
    if (status && p.currentStatus !== status) return false;

    // Decade filter
    if (decade) {
      const decadeStart = parseInt(decade);
      if (!p.year || p.year < decadeStart || p.year >= decadeStart + 10) return false;
    }

    return true;
  });
}

/**
 * Get fill color for a state on the map
 */
export function getStateFillColor(policyType) {
  return POLICY_TYPE_COLORS[policyType] || POLICY_TYPE_COLORS[POLICY_TYPES.NO_STATUTE];
}

/**
 * Create an HTML element with attributes
 */
export function createElement(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') {
      el.className = val;
    } else if (key === 'textContent') {
      el.textContent = val;
    } else if (key === 'innerHTML') {
      el.innerHTML = val;
    } else if (key.startsWith('on')) {
      el.addEventListener(key.slice(2).toLowerCase(), val);
    } else {
      el.setAttribute(key, val);
    }
  }
  for (const child of children) {
    if (typeof child === 'string') {
      el.appendChild(document.createTextNode(child));
    } else if (child) {
      el.appendChild(child);
    }
  }
  return el;
}

/**
 * Debounce a function
 */
export function debounce(fn, ms = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/**
 * Get unique decades from policies
 */
export function getDecades(policies) {
  const years = policies.map(p => p.year).filter(Boolean);
  const decades = [...new Set(years.map(y => Math.floor(y / 10) * 10))].sort();
  return decades;
}
