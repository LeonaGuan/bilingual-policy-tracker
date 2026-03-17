/**
 * US Map Component
 * Renders an interactive SVG map of the United States with all 50 states.
 * Each state is a clickable path element with data-state attributes.
 * Uses simplified Albers USA projection-style paths with viewBox 0 0 960 600.
 */

// SVG path data for all 50 US states (simplified Albers USA projection)
const STATE_PATHS = {
  AL: {
    name: "Alabama",
    path: "M628,425 L629,390 L630,372 L632,355 L610,352 L593,350 L593,355 L590,380 L589,400 L588,420 L588,432 L598,433 L600,441 L606,441 L607,436 L614,436 L614,432 L628,425Z"
  },
  AK: {
    name: "Alaska",
    path: "M161,485 L183,485 L183,493 L193,493 L193,485 L231,485 L231,493 L237,493 L237,502 L257,502 L257,510 L237,510 L235,519 L225,519 L217,525 L207,525 L199,519 L193,519 L183,525 L173,525 L161,519 L151,525 L141,519 L131,525 L119,519 L113,519 L106,525 L96,519 L86,525 L76,519 L68,525 L57,519 L47,521 L38,515 L28,510 L20,502 L28,497 L38,497 L48,491 L56,485 L68,485 L78,491 L88,491 L98,485 L108,485 L118,491 L128,491 L138,485 L148,485 L161,485Z"
  },
  AZ: {
    name: "Arizona",
    path: "M205,410 L215,410 L215,370 L220,340 L265,348 L275,395 L278,420 L275,440 L260,445 L245,442 L230,445 L225,438 L218,438 L213,432 L206,432 L205,425 L205,410Z"
  },
  AR: {
    name: "Arkansas",
    path: "M564,388 L564,370 L560,355 L525,355 L523,358 L520,355 L520,370 L522,388 L522,410 L560,410 L564,405 L564,388Z"
  },
  CA: {
    name: "California",
    path: "M122,340 L130,310 L135,290 L142,270 L150,255 L155,245 L165,240 L175,248 L178,260 L183,275 L188,300 L192,320 L198,340 L205,365 L210,380 L215,410 L205,410 L205,425 L195,435 L185,440 L170,435 L155,425 L140,415 L130,400 L122,380 L118,360 L122,340Z"
  },
  CO: {
    name: "Colorado",
    path: "M300,285 L370,290 L370,335 L300,330 L300,285Z"
  },
  CT: {
    name: "Connecticut",
    path: "M852,195 L870,188 L877,200 L872,210 L860,215 L852,210 L852,195Z"
  },
  DE: {
    name: "Delaware",
    path: "M833,270 L840,262 L845,270 L843,282 L838,290 L833,282 L833,270Z"
  },
  FL: {
    name: "Florida",
    path: "M640,445 L660,442 L685,440 L710,438 L730,435 L740,438 L745,445 L740,455 L730,465 L718,478 L705,490 L690,498 L678,505 L665,510 L655,512 L645,508 L640,498 L635,485 L628,470 L620,460 L610,452 L600,445 L600,441 L606,441 L607,436 L614,436 L614,432 L628,425 L640,430 L640,445Z"
  },
  GA: {
    name: "Georgia",
    path: "M640,445 L640,430 L628,425 L630,390 L632,370 L632,355 L660,358 L680,360 L680,375 L678,395 L675,415 L670,430 L660,442 L640,445Z"
  },
  HI: {
    name: "Hawaii",
    path: "M260,525 L268,520 L275,525 L278,532 L275,540 L268,542 L260,538 L258,532 L260,525Z M280,518 L288,515 L295,518 L295,525 L288,528 L280,525 L280,518Z M300,510 L310,507 L318,510 L318,518 L310,522 L300,518 L300,510Z"
  },
  ID: {
    name: "Idaho",
    path: "M210,155 L218,150 L228,155 L235,170 L238,185 L240,200 L242,220 L248,240 L250,255 L220,250 L200,248 L195,235 L198,215 L200,195 L202,175 L210,155Z"
  },
  IL: {
    name: "Illinois",
    path: "M590,255 L590,270 L588,290 L585,310 L582,325 L578,340 L572,350 L568,345 L565,335 L560,325 L558,315 L555,300 L558,285 L560,270 L565,255 L572,248 L580,248 L590,255Z"
  },
  IN: {
    name: "Indiana",
    path: "M620,260 L620,280 L618,300 L615,320 L612,340 L605,345 L598,340 L592,330 L588,315 L588,295 L590,275 L590,260 L600,255 L610,255 L620,260Z"
  },
  IA: {
    name: "Iowa",
    path: "M510,240 L555,242 L560,248 L558,265 L555,280 L550,290 L540,295 L525,298 L510,295 L498,290 L492,280 L492,265 L495,250 L502,242 L510,240Z"
  },
  KS: {
    name: "Kansas",
    path: "M410,330 L475,332 L510,335 L510,360 L508,370 L410,368 L410,330Z"
  },
  KY: {
    name: "Kentucky",
    path: "M615,340 L632,338 L650,332 L670,328 L685,325 L695,330 L690,340 L680,345 L665,348 L645,350 L630,352 L615,350 L605,348 L600,345 L605,340 L615,340Z"
  },
  LA: {
    name: "Louisiana",
    path: "M540,430 L560,428 L575,425 L588,420 L588,432 L585,445 L575,455 L565,462 L555,465 L548,460 L540,455 L530,448 L525,442 L530,435 L540,430Z"
  },
  ME: {
    name: "Maine",
    path: "M880,105 L888,95 L895,100 L900,110 L898,125 L895,140 L890,150 L882,158 L875,155 L870,148 L865,140 L862,130 L862,118 L868,108 L880,105Z"
  },
  MD: {
    name: "Maryland",
    path: "M790,275 L810,268 L825,262 L833,270 L833,278 L828,285 L818,290 L808,288 L798,285 L790,282 L790,275Z"
  },
  MA: {
    name: "Massachusetts",
    path: "M855,188 L870,182 L882,180 L892,185 L895,192 L888,198 L878,200 L870,198 L860,200 L852,198 L855,188Z"
  },
  MI: {
    name: "Michigan",
    path: "M610,175 L620,170 L632,175 L640,185 L642,200 L640,215 L635,228 L628,235 L620,240 L618,250 L625,255 L622,260 L615,255 L605,250 L598,245 L592,248 L588,255 L582,250 L585,240 L590,230 L598,222 L605,215 L608,205 L608,190 L610,175Z M575,175 L585,178 L590,185 L590,198 L585,210 L578,218 L570,215 L565,208 L562,198 L565,188 L570,180 L575,175Z"
  },
  MN: {
    name: "Minnesota",
    path: "M478,125 L500,122 L530,125 L540,130 L545,145 L542,165 L538,185 L532,200 L525,215 L518,228 L510,238 L500,240 L490,238 L482,230 L478,220 L475,205 L475,185 L475,165 L475,145 L478,125Z"
  },
  MS: {
    name: "Mississippi",
    path: "M588,420 L590,400 L590,380 L593,355 L593,350 L578,348 L572,352 L565,355 L560,355 L560,370 L564,388 L564,405 L560,412 L558,420 L555,430 L548,435 L540,430 L540,438 L540,455 L548,460 L555,465 L565,462 L575,455 L585,445 L588,432 L588,420Z"
  },
  MO: {
    name: "Missouri",
    path: "M525,298 L540,295 L555,290 L560,300 L560,315 L565,330 L565,340 L560,350 L560,355 L525,355 L510,355 L510,340 L510,335 L525,332 L530,318 L528,308 L525,298Z"
  },
  MT: {
    name: "Montana",
    path: "M280,120 L350,128 L368,130 L368,175 L350,175 L300,172 L280,170 L265,168 L260,155 L265,140 L272,128 L280,120Z"
  },
  NE: {
    name: "Nebraska",
    path: "M380,270 L410,272 L450,275 L480,278 L492,280 L490,295 L482,305 L475,315 L465,322 L450,328 L430,330 L410,330 L410,310 L405,295 L395,285 L385,278 L380,270Z"
  },
  NV: {
    name: "Nevada",
    path: "M185,245 L195,240 L200,248 L210,255 L218,275 L222,300 L225,330 L220,340 L215,370 L200,365 L190,355 L178,340 L172,320 L168,300 L170,280 L175,260 L185,245Z"
  },
  NH: {
    name: "New Hampshire",
    path: "M862,130 L868,125 L875,130 L878,142 L878,155 L875,168 L868,175 L862,172 L858,162 L855,150 L855,140 L858,135 L862,130Z"
  },
  NJ: {
    name: "New Jersey",
    path: "M838,230 L845,225 L850,235 L848,248 L845,260 L840,270 L835,275 L830,268 L832,255 L835,242 L838,230Z"
  },
  NM: {
    name: "New Mexico",
    path: "M265,348 L300,352 L310,355 L310,410 L308,430 L305,445 L260,440 L245,442 L260,445 L275,440 L278,420 L275,395 L265,348Z"
  },
  NY: {
    name: "New York",
    path: "M788,175 L800,172 L815,175 L830,180 L840,185 L848,192 L852,200 L852,210 L845,218 L838,225 L830,228 L820,230 L808,228 L798,225 L790,218 L785,210 L782,200 L785,188 L788,175Z"
  },
  NC: {
    name: "North Carolina",
    path: "M680,345 L700,338 L720,332 L745,328 L770,325 L790,325 L800,330 L798,340 L785,348 L770,352 L750,355 L730,358 L710,360 L690,362 L680,360 L672,358 L665,355 L660,358 L655,355 L655,350 L665,348 L680,345Z"
  },
  ND: {
    name: "North Dakota",
    path: "M398,125 L435,128 L470,128 L478,130 L478,170 L470,172 L435,170 L398,168 L398,125Z"
  },
  OH: {
    name: "Ohio",
    path: "M660,255 L672,250 L685,252 L695,260 L698,275 L695,290 L690,305 L685,318 L685,325 L678,330 L668,332 L655,332 L645,330 L635,325 L628,318 L625,308 L625,295 L628,280 L632,268 L640,258 L650,255 L660,255Z"
  },
  OK: {
    name: "Oklahoma",
    path: "M375,365 L410,368 L450,370 L475,372 L508,375 L510,360 L508,370 L510,395 L505,400 L495,400 L485,395 L475,395 L465,398 L455,395 L445,395 L435,392 L425,395 L415,395 L405,392 L395,395 L385,392 L375,395 L375,365Z"
  },
  OR: {
    name: "Oregon",
    path: "M135,150 L155,148 L175,150 L195,155 L210,158 L210,155 L202,175 L198,195 L195,215 L190,230 L180,240 L168,235 L155,228 L142,218 L132,208 L125,195 L122,182 L125,168 L130,155 L135,150Z"
  },
  PA: {
    name: "Pennsylvania",
    path: "M752,228 L770,225 L790,222 L808,228 L820,230 L830,232 L835,238 L835,250 L830,260 L822,265 L810,268 L795,270 L780,268 L765,265 L755,260 L750,250 L750,238 L752,228Z"
  },
  RI: {
    name: "Rhode Island",
    path: "M870,200 L878,198 L882,205 L878,212 L872,215 L868,210 L870,200Z"
  },
  SC: {
    name: "South Carolina",
    path: "M680,360 L695,358 L710,360 L725,362 L735,368 L730,378 L720,388 L708,395 L695,398 L682,395 L672,388 L665,378 L660,370 L660,358 L665,355 L670,358 L680,360Z"
  },
  SD: {
    name: "South Dakota",
    path: "M398,168 L435,170 L470,172 L478,175 L478,220 L475,230 L465,238 L455,240 L440,240 L425,238 L410,235 L400,230 L395,220 L392,208 L395,192 L398,178 L398,168Z"
  },
  TN: {
    name: "Tennessee",
    path: "M605,348 L615,350 L630,352 L650,350 L665,348 L680,345 L690,340 L695,330 L700,338 L720,332 L730,335 L730,348 L725,358 L715,362 L700,365 L680,368 L660,368 L640,368 L620,365 L605,362 L598,358 L598,350 L605,348Z"
  },
  TX: {
    name: "Texas",
    path: "M375,395 L385,392 L395,395 L405,392 L415,395 L425,395 L435,392 L445,395 L455,395 L465,398 L475,395 L485,395 L495,400 L505,400 L510,395 L510,410 L512,430 L510,448 L505,465 L498,480 L488,492 L475,500 L460,505 L445,508 L430,505 L418,498 L408,488 L400,475 L392,460 L385,445 L380,430 L375,418 L372,408 L375,395Z"
  },
  UT: {
    name: "Utah",
    path: "M250,255 L265,258 L280,260 L300,265 L300,285 L300,330 L280,328 L265,325 L255,320 L248,310 L245,295 L248,275 L250,255Z"
  },
  VT: {
    name: "Vermont",
    path: "M848,142 L855,138 L860,145 L862,160 L860,172 L855,180 L848,178 L842,170 L840,160 L842,150 L848,142Z"
  },
  VA: {
    name: "Virginia",
    path: "M695,295 L720,290 L745,288 L770,285 L790,282 L798,288 L800,298 L798,310 L795,320 L790,325 L780,328 L770,325 L755,328 L740,332 L720,335 L700,338 L695,330 L695,315 L695,295Z"
  },
  WA: {
    name: "Washington",
    path: "M150,80 L170,78 L190,82 L210,88 L225,95 L230,108 L228,122 L222,135 L215,145 L210,155 L195,155 L175,150 L155,148 L140,148 L130,142 L128,130 L132,118 L138,105 L145,92 L150,80Z"
  },
  WV: {
    name: "West Virginia",
    path: "M720,290 L730,285 L740,288 L748,295 L750,305 L748,318 L742,328 L735,332 L730,335 L720,332 L710,335 L705,330 L698,322 L695,310 L698,298 L705,292 L720,290Z"
  },
  WI: {
    name: "Wisconsin",
    path: "M545,145 L555,148 L568,155 L578,165 L585,175 L585,190 L582,205 L578,218 L572,228 L565,238 L558,245 L548,248 L540,245 L532,240 L525,232 L518,225 L515,215 L518,200 L525,188 L532,178 L538,165 L542,155 L545,145Z"
  },
  WY: {
    name: "Wyoming",
    path: "M280,175 L350,180 L368,182 L368,230 L365,250 L350,252 L310,250 L290,248 L278,245 L275,230 L275,210 L278,192 L280,175Z"
  }
};

/**
 * Renders an interactive SVG map of the United States.
 *
 * @param {HTMLElement} container - The DOM element to append the map into.
 * @param {Object} callbacks
 * @param {Function} callbacks.onStateClick - Called with (stateAbbr) when a state is clicked.
 * @param {Function} callbacks.onStateHover - Called with (stateAbbr, event) on mouse enter.
 * @param {Function} callbacks.onStateLeave - Called on mouse leave.
 * @param {Function} callbacks.getStateColor - Called with (stateAbbr), should return a CSS color string.
 * @returns {SVGElement} The created SVG element.
 */
export function renderMap(container, { onStateClick, onStateHover, onStateLeave, getStateColor }) {
  const svgNS = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 960 600");
  svg.setAttribute("xmlns", svgNS);
  svg.setAttribute("class", "us-map");
  svg.style.width = "100%";
  svg.style.height = "auto";
  svg.style.display = "block";

  // Background
  const bg = document.createElementNS(svgNS, "rect");
  bg.setAttribute("width", "960");
  bg.setAttribute("height", "600");
  bg.setAttribute("fill", "transparent");
  svg.appendChild(bg);

  // Create a group for all state paths
  const statesGroup = document.createElementNS(svgNS, "g");
  statesGroup.setAttribute("class", "states");
  svg.appendChild(statesGroup);

  // Render each state
  for (const [abbr, stateData] of Object.entries(STATE_PATHS)) {
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", stateData.path);
    path.setAttribute("data-state", abbr);
    path.setAttribute("class", "state");

    // Apply fill color from callback
    const color = getStateColor ? getStateColor(abbr) : "#ccc";
    path.setAttribute("fill", color);

    // Default stroke styling
    path.setAttribute("stroke", "#ffffff");
    path.setAttribute("stroke-width", "1.5");
    path.setAttribute("stroke-linejoin", "round");

    // Cursor style
    path.style.cursor = "pointer";
    path.style.transition = "opacity 0.15s ease";

    // Title element for accessibility and native tooltip
    const title = document.createElementNS(svgNS, "title");
    title.textContent = `${stateData.name} (${abbr})`;
    path.appendChild(title);

    // Event listeners
    if (onStateClick) {
      path.addEventListener("click", (e) => {
        e.stopPropagation();
        onStateClick(abbr);
      });
    }

    if (onStateHover) {
      path.addEventListener("mouseenter", (e) => {
        path.style.opacity = "0.8";
        onStateHover(abbr, e);
      });
    }

    if (onStateLeave) {
      path.addEventListener("mouseleave", (e) => {
        path.style.opacity = "1";
        onStateLeave();
      });
    }

    statesGroup.appendChild(path);
  }

  // Append the SVG to the container
  if (container) {
    container.appendChild(svg);
  }

  return svg;
}

/**
 * Updates the fill color of all states in an existing SVG map.
 *
 * @param {SVGElement} svgElement - The SVG element returned by renderMap.
 * @param {Function} getStateColor - Called with (stateAbbr), should return a CSS color string.
 */
export function updateMapColors(svgElement, getStateColor) {
  if (!svgElement || !getStateColor) return;

  const paths = svgElement.querySelectorAll("path[data-state]");
  paths.forEach((path) => {
    const abbr = path.getAttribute("data-state");
    const color = getStateColor(abbr);
    if (color) {
      path.setAttribute("fill", color);
    }
  });
}

/**
 * Returns the list of all state abbreviations available in the map.
 * @returns {string[]}
 */
export function getStateAbbreviations() {
  return Object.keys(STATE_PATHS);
}

/**
 * Returns the full state name for a given abbreviation.
 * @param {string} abbr - Two-letter state abbreviation.
 * @returns {string|null}
 */
export function getStateName(abbr) {
  const state = STATE_PATHS[abbr];
  return state ? state.name : null;
}
