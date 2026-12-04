import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '@/config/chapters';
import { buildCameraSpline, interpolateFov } from '@/lib/three/splines';

describe('Camera spline choreography', () => {
  it('builds finite position and target splines for desktop, tablet, and mobile', () => {
    for (const tier of ['desktop', 'tablet', 'mobile'] as const) {
      const { positionCurve, targetCurve } = buildCameraSpline(CHAPTERS, tier);
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        const pos = positionCurve.getPointAt(t);
        const tgt = targetCurve.getPointAt(t);
        expect(Number.isFinite(pos.x) && Number.isFinite(pos.y) && Number.isFinite(pos.z)).toBe(true);
        expect(Number.isFinite(tgt.x) && Number.isFinite(tgt.y) && Number.isFinite(tgt.z)).toBe(true);
      }
      const fov = interpolateFov(CHAPTERS, tier, 0.5);
      expect(fov).toBeGreaterThan(25);
      expect(fov).toBeLessThan(80);
    }
  });
});
