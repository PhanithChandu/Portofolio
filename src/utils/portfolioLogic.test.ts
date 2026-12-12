import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_CROPS, PROJECTS } from '../data/portfolioData';
import {
  buildMailtoHref,
  buildRawGmailMessage,
  crosscheckSenderEmail,
  filterProjects,
  solveKnapsackDP,
  solveKnapsackGreedy,
  validateInquiryForm,
} from './portfolioLogic';

test('filterProjects returns all projects when category is all', () => {
  const result = filterProjects(PROJECTS, 'all');
  assert.equal(result.length, 3);
});

test('filterProjects narrows down to machine-learning and fullstack-algorithms correctly', () => {
  const ml = filterProjects(PROJECTS, 'machine-learning');
  assert.equal(ml.length, 2);
  assert.deepEqual(
    ml.map((p) => p.id),
    ['healthcare', 'sonar']
  );

  const algo = filterProjects(PROJECTS, 'fullstack-algorithms');
  assert.equal(algo.length, 1);
  assert.equal(algo[0].id, 'agriculture');
});

test('0/1 Knapsack DP outperforms Greedy ratio heuristic at capacity 10', () => {
  const greedy = solveKnapsackGreedy(DEMO_CROPS, 10);
  const dp = solveKnapsackDP(DEMO_CROPS, 10);

  assert.equal(greedy.totalCost, 9);
  assert.equal(greedy.totalYield, 53);

  assert.equal(dp.totalCost, 10);
  assert.equal(dp.totalYield, 59);
  assert.ok(dp.totalYield > greedy.totalYield);
});

test('0/1 Knapsack solvers handle zero and small capacities gracefully', () => {
  assert.equal(solveKnapsackDP(DEMO_CROPS, 0).totalYield, 0);
  assert.equal(solveKnapsackGreedy(DEMO_CROPS, 0).totalYield, 0);

  const dpSmall = solveKnapsackDP(DEMO_CROPS, 8);
  const greedySmall = solveKnapsackGreedy(DEMO_CROPS, 8);
  assert.ok(dpSmall.totalYield >= greedySmall.totalYield);
  assert.ok(dpSmall.totalCost <= 8);
});

test('validateInquiryForm rejects empty and malformed inputs without silent fallbacks', () => {
  const invalid = validateInquiryForm({
    name: '',
    email: 'not-an-email',
    topic: 'AI/ML Internship',
    message: 'Hi',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('validateInquiryForm accepts valid inputs and builds encoded mailto href', () => {
  const validInput = {
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    topic: 'AI/ML Internship',
    message: 'We would love to discuss a summer ML engineering internship with our team.',
  };

  const validation = validateInquiryForm(validInput);
  assert.equal(validation.isValid, true);
  assert.deepEqual(validation.errors, {});

  const href = buildMailtoHref(validInput, 'mittapalli.phanithchandu86@gmail.com');
  assert.ok(href.startsWith('mailto:mittapalli.phanithchandu86@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Ananya Rao')));
});

test('crosscheckSenderEmail verifies case-insensitive matches and catches mismatches', () => {
  const match = crosscheckSenderEmail('  Ananya@Gmail.com ', 'ananya@gmail.com');
  assert.equal(match.matches, true);

  const mismatch = crosscheckSenderEmail('spoofed@company.com', 'realuser@gmail.com');
  assert.equal(mismatch.matches, false);
  assert.equal(mismatch.verifiedEmail, 'realuser@gmail.com');
});

test('buildRawGmailMessage produces valid base64url RFC 2822 email and strips header CRLF injection', () => {
  const raw = buildRawGmailMessage({
    to: 'mittapalli.phanithchandu86@gmail.com',
    senderName: 'Priya\r\nBcc: attacker@evil.com',
    senderEmail: 'priya@gmail.com',
    topic: 'AI/ML Internship',
    message: 'Hello Phanith — we loved your SHAP pipeline!',
  });

  assert.equal(/[+/=]/.test(raw), false);

  const normalizedBase64 = raw.replace(/-/g, '+').replace(/_/g, '/');
  const decoded = Buffer.from(normalizedBase64, 'base64').toString('utf8');

  assert.ok(decoded.includes('To: mittapalli.phanithchandu86@gmail.com\r\n'));
  assert.ok(decoded.includes('Reply-To: priya@gmail.com\r\n'));
  assert.ok(decoded.includes('Subject: [Portfolio] AI/ML Internship — Priya Bcc: attacker@evil.com\r\n'));
  assert.equal(decoded.includes('\r\nBcc:'), false);
  assert.ok(decoded.includes('Hello Phanith — we loved your SHAP pipeline!'));
  assert.ok(decoded.includes('Verified Email: priya@gmail.com'));
});
