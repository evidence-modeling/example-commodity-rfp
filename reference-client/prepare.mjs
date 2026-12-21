import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fixtureProfiles } from './server.mjs';

if (process.argv.length !== 3) {
  throw new Error('Usage: node prepare.mjs <empty-directory>');
}

const workspace = resolve(process.argv[2]);
const source = fileURLToPath(new URL('../.evidence/', import.meta.url));
const destination = join(workspace, '.evidence');
await mkdir(workspace).catch((error) => {
  if (error.code !== 'EEXIST') throw error;
});
if ((await readdir(workspace)).length) {
  throw new Error('The fixture workspace must be empty.');
}
await mkdir(destination);
await Promise.all([
  cp(join(source, 'model'), join(destination, 'model'), { recursive: true }),
  cp(join(source, 'config.json'), join(destination, 'config.json')),
]);

const storyPath = join(destination, 'model/stories/story--direct-order.json');
const story = JSON.parse(await readFile(storyPath, 'utf8'));
const sign = story.steps.find(({ id }) => id === 'sign');
const bill = story.steps.find(({ id }) => id === 'bill');
if (!sign || !bill || sign.actorRef === bill.actorRef) {
  throw new Error(
    'Expected distinct buyer and supplier roles in direct-order.',
  );
}
sign.observations = [
  {
    id: 'buyer-sees-total',
    observerRef: sign.actorRef,
    trigger: 'after-action',
    requirement: 'visible',
    field: 'total_amount_minor',
  },
  {
    id: 'buyer-can-sign',
    observerRef: sign.actorRef,
    trigger: 'entry',
    requirement: 'available',
  },
  {
    id: 'buyer-cannot-repeat-signing',
    observerRef: sign.actorRef,
    trigger: 'after-action',
    requirement: 'unavailable',
  },
  {
    id: 'supplier-cannot-sign-in-purchase-client',
    observerRef: bill.actorRef,
    trigger: 'entry',
    requirement: 'unavailable',
  },
];
await writeFile(storyPath, `${JSON.stringify(story, null, 2)}\n`);

const cli = fileURLToPath(
  new URL('../../../apps/cli/dist/cli.js', import.meta.url),
);
execFileSync(
  process.execPath,
  [cli, 'export', '--workspace', workspace, '--no-agents-md', '--no-github'],
  { stdio: 'inherit' },
);
await writeFile(
  join(workspace, 'fixture-profiles.json'),
  `${JSON.stringify(fixtureProfiles(), null, 2)}\n`,
  { mode: 0o600 },
);
