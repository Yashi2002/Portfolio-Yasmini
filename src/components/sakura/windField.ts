/**
 * Shared silky slow-wind physics engine synchronizing the 3D cherry blossom
 * bough and ambient falling petals.
 *
 * Strictly low-frequency harmonic waves — zero high-frequency vibration or
 * shaking. Naturally glides between a calm, almost still drift and a deeper,
 * graceful spring breeze.
 */

export interface WindSample {
  /** Smooth signed horizontal breeze force (-0.35 to +1.6) */
  force: number;
  /** 0..1 smooth gust swell intensity */
  gust: number;
  /** Gentle low-frequency secondary drift (never jittery) */
  flutter: number;
}

let manualTarget = 0;
let manualSmooth = 0;
let lastUpdateMs = 0;

/** Stir a smooth, graceful spring breeze (ramps up and decays softly, never jerks). */
export function triggerSpringGust(strength = 0.9) {
  manualTarget = Math.min(1.35, manualTarget + strength);
}

export function sampleWindField(tSec: number): WindSample {
  const now = typeof performance !== "undefined" ? performance.now() : tSec * 1000;
  const dt = lastUpdateMs ? Math.min(0.08, (now - lastUpdateMs) / 1000) : 0.016;
  lastUpdateMs = now;

  // Silky rise + slow peaceful decay for user-triggered breeze
  manualTarget *= Math.exp(-dt * 0.75);
  manualSmooth += (manualTarget - manualSmooth) * (1 - Math.exp(-dt * 2.2));
  if (manualSmooth < 0.001 && manualTarget < 0.001) {
    manualSmooth = 0;
    manualTarget = 0;
  }

  // Long, meditative spring breath (~14-18s cycle)
  const slowBreath =
    Math.sin(tSec * 0.34) * 0.24 +
    Math.cos(tSec * 0.19 + 0.8) * 0.14;

  // Rolling smooth gust envelope (rises gently every ~12-15s, no sudden spikes)
  const rawEnvelope = 0.5 + 0.5 * Math.sin(tSec * 0.28 + Math.sin(tSec * 0.11) * 1.1);
  const naturalGust = Math.pow(rawEnvelope, 2.4);

  const gust = Math.min(1, naturalGust * 0.72 + manualSmooth * 0.55);

  // Smooth sweeping breeze wave during gusts
  const gustWave =
    naturalGust * (0.55 + 0.18 * Math.sin(tSec * 0.85)) + manualSmooth * 0.8;

  // Ultra-gentle secondary sway (kept below 1.1 rad/s so blossoms NEVER shake)
  const flutter = Math.sin(tSec * 0.95) * (0.04 + gust * 0.08);

  return {
    force: slowBreath + gustWave,
    gust,
    flutter,
  };
}
