// ============================================================
// status-colors.js — Shared status-light color tokens
// Fargo Fire Department station display system
//
// SOURCE OF TRUTH: ffd-station-display-utils repo
// Do not edit the copy in any Worker's src/shared/ directory —
// it will be overwritten on the next sync.
//
// Colors for health/status indicators: status lights, banners and
// per-check dots on internal status pages such as status-dashboard.
//
// States:
//   OK       — healthy
//   DEGRADED — running, but a dependency check is failing
//   DOWN     — unreachable, unreadable, or not reporting healthy
//   SKIPPED  — a check intentionally not run (gray, informational)
//
// Every state has up to three tokens:
//   COLOR — the status light and the left border stripe
//   BG    — the panel background behind the light and its message
//   TEXT  — the message text on that panel
//
// These values are deliberately independent of alert-colors.js (NWS
// weather alerts): a change to weather-alert colors must never change
// the meaning of a status light, and the reverse. Status is always
// also shown as a text label, so color is never the only signal.
//
// Usage:
//   import {
//     STATUS_OK_COLOR, STATUS_OK_BG, STATUS_OK_TEXT,
//     STATUS_DEGRADED_COLOR, STATUS_DEGRADED_BG, STATUS_DEGRADED_TEXT,
//     STATUS_DOWN_COLOR, STATUS_DOWN_BG, STATUS_DOWN_TEXT,
//     STATUS_SKIPPED_COLOR,
//   } from './shared/status-colors.js';
// ============================================================

// OK — healthy. Green light on a neutral recessed panel.
export const STATUS_OK_COLOR = '#3dbb6b';
export const STATUS_OK_BG    = 'rgba(255,255,255,0.04)';
export const STATUS_OK_TEXT  = 'rgba(255,255,255,0.92)';

// DEGRADED — partially working. Gold light on a dark yellow panel.
export const STATUS_DEGRADED_COLOR = '#b7950b';
export const STATUS_DEGRADED_BG    = 'rgba(40,40,0,0.55)';
export const STATUS_DEGRADED_TEXT  = '#e0d890';

// DOWN — not working. Red light on a dark red panel.
export const STATUS_DOWN_COLOR = '#C8102E';
export const STATUS_DOWN_BG    = 'rgba(50,0,0,0.55)';
export const STATUS_DOWN_TEXT  = '#ffaaaa';

// SKIPPED — a check that was intentionally not run. Neutral gray dot.
export const STATUS_SKIPPED_COLOR = 'rgba(255,255,255,0.50)';
