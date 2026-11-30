import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeUrl } from './phishguard';
import { buildMailtoLink, generateResumeHtml, validateContactForm } from './contact';
import { PROFILE, TECH_STACK, PROJECTS, EXPERIENCES } from '../data/portfolio';
import { stepTechSpherePhysics, type SphereBody } from './spherePhysics';

test('PhishGuard flags lookalike brand spoofing with suspicious TLD as high-risk', () => {
  const result = analyzeUrl('http://paypa1-secure-login.verify-account.xyz/auth/confirm');
  assert.ok(!('error' in result));
  assert.equal(result.level, 'high-risk');
  assert.ok(result.score >= 55);
  assert.ok(result.signals.some((s) => s.label.includes('Brand Impersonation')));
  assert.ok(result.signals.some((s) => s.label.includes('High-Abuse TLD')));
});

test('PhishGuard flags literal IPv4 credential lure as elevated or high risk', () => {
  const result = analyzeUrl('http://192.168.44.12/banking/update-password');
  assert.ok(!('error' in result));
  assert.ok(result.score >= 55);
  assert.equal(result.level, 'high-risk');
  assert.ok(result.signals.some((s) => s.label === 'Raw IP Hostname'));
});

test('PhishGuard scores trusted GitHub repository as safe', () => {
  const result = analyzeUrl('https://github.com/heyyyadarxh/Plant-Disease-Prediction');
  assert.ok(!('error' in result));
  assert.equal(result.level, 'safe');
  assert.equal(result.score, 0);
});

test('PhishGuard returns validation error for empty or invalid input', () => {
  const empty = analyzeUrl('   ');
  assert.ok('error' in empty);
  const bad = analyzeUrl('not-a-domain');
  assert.ok('error' in bad);
});

test('Contact validation rejects empty fields and accepts valid submissions', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad-email', message: 'short' });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Recruiter Name',
    email: 'hiring@example.com',
    message: 'Would love to connect about a software development internship.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('Mailto builder targets Adarsh verified resume email', () => {
  const link = buildMailtoLink({
    name: 'Priya',
    email: 'priya@company.com',
    message: 'Interested in collaborating on a Python project.',
  });
  assert.ok(link.startsWith(`mailto:${PROFILE.email}?subject=`));
  assert.ok(link.includes('Priya'));
});

test('Resume HTML export includes verified credentials and omits private phone number', () => {
  const html = generateResumeHtml();
  assert.ok(html.includes('ADARSH KUMAR RAY'));
  assert.ok(html.includes('PhytoScope AI'));
  assert.ok(html.includes('Lumax Auto Technologies Limited'));
  assert.ok(html.includes('DAV University'));
  assert.ok(!html.includes('9798694627'), 'Private phone number must not be exposed');
});

test('Portfolio data includes all 12 requested technologies, 3 projects, and 3 experiences', () => {
  assert.equal(TECH_STACK.length, 12);
  assert.equal(PROJECTS.length, 3);
  assert.equal(EXPERIENCES.length, 3);
});

test('Magnetic sphere physics strongly repels spheres far from pointer and returns smoothly on leave', () => {
  const bodies: SphereBody[] = [
    { x: 1.1, y: 0.2, z: 0, vx: 0, vy: 0, vz: 0, homeX: 1.1, homeY: 0.2, homeZ: 0, radius: 0.74 },
    { x: -1.1, y: -0.2, z: 0, vx: 0, vy: 0, vz: 0, homeX: -1.1, homeY: -0.2, homeZ: 0, radius: 0.74 },
  ];

  // Hover magnet at origin for 0.6 seconds
  for (let i = 0; i < 36; i++) {
    stepTechSpherePhysics(bodies, {
      dt: 1 / 60,
      pointer: { active: true, x: 0, y: 0 },
    });
  }

  const distA = Math.hypot(bodies[0].x, bodies[0].y);
  const distB = Math.hypot(bodies[1].x, bodies[1].y);
  assert.ok(distA > 2.5, `Expected sphere A to repel strongly away from cursor, got dist=${distA}`);
  assert.ok(distB > 2.5, `Expected sphere B to repel strongly away from cursor, got dist=${distB}`);

  // Pointer leaves: spheres glide back toward home
  for (let i = 0; i < 140; i++) {
    stepTechSpherePhysics(bodies, {
      dt: 1 / 60,
      pointer: { active: false, x: 0, y: 0 },
    });
  }

  assert.ok(Math.hypot(bodies[0].x - 1.1, bodies[0].y - 0.2) < 0.25);
  assert.ok(Math.hypot(bodies[1].x + 1.1, bodies[1].y + 0.2) < 0.25);
});
