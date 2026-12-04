import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '@/config/chapters';
import { SYSTEM_NODES } from '@/content/experience';
import { PROFILE } from '@/content/profile';
import { CASE_STUDIES, SKILLPASSPORT_DOMAIN_NODES } from '@/content/projects';

describe('Engineering Universe content integrity', () => {
  it('defines all 8 continuous narrative chapters from 00 to 07', () => {
    expect(CHAPTERS).toHaveLength(8);
    expect(CHAPTERS.map((c) => c.code)).toEqual(['00', '01', '02', '03', '04', '05', '06', '07']);
  });

  it('includes all 12 verified experience areas for Gokul Raj', () => {
    expect(PROFILE.name).toBe('Gokul Raj');
    expect(PROFILE.experienceAreas).toHaveLength(12);
  });

  it('includes all 9 mandatory fields on every case study', () => {
    expect(CASE_STUDIES.length).toBeGreaterThanOrEqual(4);
    for (const study of CASE_STUDIES) {
      expect(study.problem.length).toBeGreaterThan(0);
      expect(study.context.length).toBeGreaterThan(0);
      expect(study.role.length).toBeGreaterThan(0);
      expect(study.engineeringApproach.length).toBeGreaterThan(0);
      expect(study.architecture.length).toBeGreaterThan(0);
      expect(study.technicalDecisions.length).toBeGreaterThan(0);
      expect(study.challenges.length).toBeGreaterThan(0);
      expect(study.verifiedOutcomes.length).toBeGreaterThan(0);
      expect(study.technologiesUsed.length).toBeGreaterThan(0);
    }
  });

  it('connects all 6 SkillPassport domain nodes and 7 system architecture layers', () => {
    expect(SKILLPASSPORT_DOMAIN_NODES).toHaveLength(6);
    expect(SYSTEM_NODES).toHaveLength(7);
  });
});
