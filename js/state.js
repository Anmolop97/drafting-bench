// ==========================================================================
// UNIVERSAL DRAFTING WORKBENCH - GLOBAL STATE & MATHEMATICAL HELPERS
// ==========================================================================

const MM_TO_PX = 2.7;
const TOTAL_VIDEO_DURATION_MS = 12000;

let currentMethod = "ellipse_concentric";
let isPlaying = false;
let progress = 0.0;
let playbackSpeed = 1.0;
let lastTimestamp = null;
let animFrameId = null;

let panX = 0;
let panY = 0;
let zoomLevel = 1.0;
let isPanning = false;
let startX = 0;
let startY = 0;

// Universal Parameters Store
const state = {
  // Method 1 & 2: Ellipse
  major: 130,
  minor: 80,
  sectors: 12,
  scale: 1.0,

  // Method 3: Tangent Parabola
  base: 100,
  height: 40,

  // Method 4: Projectile Motion (Rectangle Parabola)
  spanMeters: 150,
  heightMeters: 100,

  // Method 5: Rectangular Hyperbola
  distX: 50, // x0 (from Y-axis)
  distY: 35, // y0 (from X-axis)

  // Method 6: Focus-Directrix Conic
  distCF: 50,
  eccNumerator: 2,
  eccDenominator: 3,

  // Dynamic Sheet 1 Scale (parsed from custom/uploaded problems)
  dynScale: null
};

// Deterministic Mathematical Spring Pop for SVG Measurement Badges
// Eliminates CSS animation restarts and timing conflicts during video playback
function getPopStyle(p, startP, duration = 0.025) {
  if (p < startP) return 'display: none;';
  const t = Math.min(1.0, (p - startP) / duration);
  // Overshoot spring: 0.35 -> 1.12 -> 1.0
  const scale = t < 1.0 ? (0.35 + 0.65 * t + 0.12 * Math.sin(t * Math.PI)) : 1.0;
  const opacity = Math.min(1.0, t * 1.5);
  return `opacity: ${opacity.toFixed(3)}; transform: scale(${scale.toFixed(3)}); transform-origin: 0px 0px;`;
}

// Stroke drawing helper for progressive line/arc tracing
function setStrokeDraw(element, length, fraction) {
  fraction = Math.max(0, Math.min(1, fraction));
  element.style.strokeDasharray = length;
  element.style.strokeDashoffset = length * (1 - fraction);
}
