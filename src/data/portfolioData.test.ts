import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  personalInfo,
  projects,
  experience,
  skills,
  achievements,
  certificates,
  engineeringEvidence,
  architectureViews,
  technicalDecisions,
  challengesAndFailures,
} from './portfolioData.ts';

describe('Portfolio Data Integrity & Claim Alignment', () => {
  describe('personalInfo', () => {
    test('contains valid contact details and exact LinkedIn slug', () => {
      assert.ok(personalInfo.name);
      assert.match(personalInfo.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      assert.ok(personalInfo.github.includes('github.com/aadithyagit'));
      assert.ok(personalInfo.linkedin.includes('aadithya-sreekaant-aa70662a7'));
    });
  });

  describe('projects', () => {
    test('all projects have required fields and valid schema', () => {
      assert.ok(projects.length > 0);
      for (const p of projects) {
        assert.ok(p.name);
        assert.ok(p.description && p.description.length > 10);
        assert.ok(Array.isArray(p.tech) && p.tech.length > 0);
        if (p.github) {
          assert.match(p.github, /^https?:\/\//);
        }
      }
    });

    test('includes core repos without duplicate Razorpay card or unmeasured overclaims', () => {
      const names = projects.map((p) => p.name.toLowerCase());
      assert.ok(names.some((n) => n.includes('recoverai')));
      assert.ok(names.some((n) => n.includes('executionops')));
      assert.ok(names.some((n) => n.includes('booking')));
      assert.equal(names.filter((n) => n.includes('razorpay')).length, 0, 'Duplicate Razorpay card must stay consolidated into RecoverAI');

      const serialized = JSON.stringify(projects).toLowerCase();
      assert.equal(serialized.includes('targeting 90%+'), false, 'Do not publish unmeasured target accuracy');
      assert.equal(serialized.includes('sub-2 second'), false, 'Do not publish unmeasured latency targets');
      assert.equal(serialized.includes('production-ready'), false, 'Avoid unsupported production-ready claims');
    });
  });

  describe('engineering evidence, architecture, ADRs & challenges', () => {
    test('structured engineering evidence sections are populated', () => {
      assert.ok(engineeringEvidence.length >= 4);
      assert.ok(architectureViews.length >= 3);
      assert.ok(technicalDecisions.length >= 4);
      assert.ok(challengesAndFailures.length >= 3);
    });
  });

  describe('experience, skills, achievements, certificates', () => {
    test('experience items are complete', () => {
      assert.ok(experience.length >= 3);
      for (const exp of experience) {
        assert.ok(exp.role && exp.company && exp.duration && exp.points.length > 0);
      }
    });

    test('skills are honestly tiered', () => {
      const cats = Object.keys(skills);
      assert.deepEqual(cats, ['Core / Project-Proven', 'Working Knowledge', 'Learning / Roadmap']);
    });

    test('achievements and certificates link PDFs', () => {
      assert.ok(achievements.length > 0);
      for (const c of certificates) {
        assert.ok(c.title && c.org && c.file.endsWith('.pdf'));
      }
    });
  });
});
