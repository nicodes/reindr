import { readFile } from 'node:fs/promises';

const target = process.env.TARGET ?? 'all';
const core = JSON.parse(await readFile('packages/core/package.json', 'utf8'));
const opencode = JSON.parse(await readFile('packages/opencode/package.json', 'utf8'));

if (!['all', 'core', 'opencode'].includes(target)) {
  throw new Error(`Unsupported target: ${target}`);
}
if (opencode.dependencies[core.name] !== `^${core.version}`) {
  throw new Error(`${opencode.name} must depend on ${core.name} at ^${core.version}`);
}
