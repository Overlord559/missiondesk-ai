/**
 * One-off local smoke test — not part of npm scripts.
 * Run: node scripts/smoke-test.mjs
 */
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
import { writeFileSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

// Build first so TS modules are available via dynamic import from dist is not ideal.
// Use npx tsx for direct TS import.
const runner = `
import { parseRawTicket } from '../src/utils/ticketParser.ts';
import { generateResolutionNotes, generateKBArticle, formatKBArticleText } from '../src/utils/resolutionGenerator.ts';
import { defaultSample, getSampleById } from '../src/data/copilotSamples.ts';

const genericTicket = \`Customer: Alex Rivera
Department: Operations
Topic: Teams audio device not detected
Priority: P3
Business Impact: User cannot join client calls with headset audio.
Work Hindered: Partially
Details: Teams does not detect the user's USB headset. Windows sound settings show the device. Browser audio works. User already restarted Teams.\`;

// --- Shared mailbox sample ---
const sample = getSampleById('sample-shared-mailbox') ?? defaultSample;
const sharedResult = parseRawTicket(sample.rawTicketText);

console.log('=== SHARED MAILBOX SMOKE ===');
console.log('sampleId:', sharedResult.sampleId);
console.log('category:', sharedResult.parsed.likelyCategory);
console.log('system:', sharedResult.parsed.affectedSystem);
console.log('steps:', sharedResult.steps.length);

const log = [
  { id: '1', timestamp: new Date().toISOString(), stepNumber: 1, action: sharedResult.steps[0].action, outcome: 'worked', notes: 'OWA shows current messages' },
  { id: '2', timestamp: new Date().toISOString(), stepNumber: 2, action: sharedResult.steps[1].action, outcome: 'worked', notes: 'Cached mode enabled' },
  { id: '3', timestamp: new Date().toISOString(), stepNumber: 3, action: sharedResult.steps[2].action, outcome: 'failed', notes: 'Permissions verified OK' },
  { id: '4', timestamp: new Date().toISOString(), stepNumber: 4, action: sharedResult.steps[3].action, outcome: 'new_info', notes: 'Re-added mailbox', notes2: 'Sync resumed after remove/re-add' },
];

const activeSample = getSampleById(sharedResult.sampleId ?? '') ?? null;
const resolution = generateResolutionNotes(sharedResult.parsed, log.map((e, i) => ({
  ...e,
  notes: i === 3 ? 'Re-added mailbox — Sync resumed after remove/re-add' : e.notes,
  outcome: i === 3 ? 'worked' : e.outcome,
})), activeSample, true, ['OWA confirmed current; desktop stale']);

console.log('serviceNowNote:', resolution.serviceNowNote);
console.log('kbTitle:', generateKBArticle(sharedResult.parsed, log, activeSample).title);

const badGrammar = /Resolved by Launch|\\.\\./.test(resolution.serviceNowNote);
console.log('grammarOk:', !badGrammar);

// --- Generic fallback ---
const genericResult = parseRawTicket(genericTicket);
console.log('\\n=== GENERIC FALLBACK SMOKE ===');
console.log('sampleId:', genericResult.sampleId);
console.log('requester:', genericResult.parsed.requester);
console.log('category:', genericResult.parsed.likelyCategory);
console.log('system:', genericResult.parsed.affectedSystem);
console.log('steps:', genericResult.steps.length);
console.log('stepActions:', genericResult.steps.map((s) => s.stepNumber + '. ' + s.action.slice(0, 60) + '...'));

const genResolution = generateResolutionNotes(genericResult.parsed, [], null, false, []);
const kbText = formatKBArticleText(generateKBArticle(genericResult.parsed, [], null));
console.log('draftServiceNow:', genResolution.serviceNowNote.slice(0, 120));
console.log('kbHasTitle:', kbText.includes('Title:'));
console.log('fallbackOk:', genericResult.steps.length === 5 && genericResult.sampleId === null);
`;

const tmp = join(root, 'scripts', '_smoke-runner.ts');
writeFileSync(tmp, runner);
try {
  execSync(`npx --yes tsx "${tmp}"`, { cwd: root, stdio: 'inherit', encoding: 'utf8' });
} finally {
  try {
    unlinkSync(tmp);
  } catch {
    /* ignore */
  }
}
