/**
 * Motion timing tokens mirrored from `src/app/globals.css`.
 * Keep these values synchronized with `--duration-*` and `--ease-out`.
 */
export const MOTION_DURATION_MS = {
  fast: 150,
  base: 200,
  slow: 250,
} as const;

export const MOTION_DURATION = {
  fast: MOTION_DURATION_MS.fast / 1000,
  base: MOTION_DURATION_MS.base / 1000,
  slow: MOTION_DURATION_MS.slow / 1000,
} as const;

export const MOTION_EASE_OUT = [0, 0, 0.2, 1] as const;

export const MOTION_TRANSITION = {
  fast: { duration: MOTION_DURATION.fast, ease: MOTION_EASE_OUT },
  base: { duration: MOTION_DURATION.base, ease: MOTION_EASE_OUT },
  slow: { duration: MOTION_DURATION.slow, ease: MOTION_EASE_OUT },
} as const;
