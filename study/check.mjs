import { spawnSync } from 'node:child_process';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const negative = process.argv.includes('--negative');
const explore = process.argv.includes('--explore') || process.argv.includes('--round');
const dir = mkdtempSync(join(tmpdir(), 'study-'));
const start = performance.now();
let passed = 0;
function run(command, args) {
  const child = spawnSync(command, args, { cwd: dir, encoding: 'utf8', timeout: 30000 });
  if (child.error) throw child.error;
  return { code: child.status, log: child.stdout + child.stderr };
}

const cases = {
  clamp: ['output() >= bound1 && output() <= bound2', 'bound2 !== undefined && bound1 <= bound2'],
  inRange: ['output() === (minimum <= value && value < maximum)', 'maximum !== undefined && minimum < maximum'],
  lerp: ['output() === start + (stop - start) * fraction'],
  inverseLerp: ['output() === (start === stop ? 0 : (value - start) / (stop - start))'],
  sum: ['nums.length !== 0 || output() === 0'],
  sumBy: ['items.length !== 0 || output() === 0'],
  mean: ['output() === nums[0]', 'nums.length === 1'],
  meanBy: ['output() === getValue(items[0])', 'items.length === 1'],
  median: ['output() === nums[0]', 'nums.length === 1'],
  medianBy: ['output() === getValue(items[0])', 'items.length === 1'],
  percentile: ['output() === arr[0]', 'arr.length === 1 && percentile === 50'],
  random: ['output() >= minimum && output() < maximum', 'maximum !== undefined && minimum < maximum'],
  randomInt: ['output() >= 0 && output() < 10', 'minimum === 0 && maximum === 10'],
  round: ['output() === 0', 'value === 0 && precision === 0'],
  range: ['output().length === 0', 'start === 0 && end === 0 && step === 1'],
  rangeRight: ['output().length === 0', 'start === 0 && end === 0 && step === 1'],
};
const accepted = ['clamp', 'inRange', 'lerp', 'inverseLerp', 'sum', 'sumBy'];
const verified = /✓ .*output\(\)/;
const rejected = /✗ +false[\s\S]*counterexample:/;
function check(name, post, pre) {
  const source = readFileSync('src/math/' + name + '.ts', 'utf8');
  let fn = source.match(/^export function [^\n]+\{[\s\S]*?^\}/m)?.[0];
  if (!fn) throw Error(name);
  if (name === 'round' && process.argv.includes('--rename')) {
    fn = fn.replace('function round(', 'function toolkitRound(');
  }
  const helper = { mean: 'sum', meanBy: 'sumBy', medianBy: 'median', randomInt: 'random' }[name];
  const dependency = helper
    ? readFileSync('src/math/' + helper + '.ts', 'utf8').match(/^export function [^\n]+\{[\s\S]*?^\}/m)[0] + '\n'
    : '';
  const specs = (pre ? 'requires(' + pre + ');\n' : '') + 'ensures(' + post + ');';
  writeFileSync(
    join(dir, name + '.ts'),
    "import { requires, ensures, output } from 'theoremts';\n" + dependency + fn.replace('{', '{\n' + specs + '\n')
  );
  return run('theorem', ['verify', '--strict', name + '.ts']);
}

try {
  for (const [name, [post, pre]] of Object.entries(cases)) {
    if (process.argv.includes('--round') && name !== 'round') continue;
    if (!explore && !accepted.includes(name)) continue;
    const { code, log } = check(name, negative ? 'false' : post, pre);
    const ok = negative ? code === 1 && rejected.test(log) : code === 0 && verified.test(log);
    if (name === 'round' && !process.argv.includes('--rename') && ok) {
      console.log('round excluded because the false control also passed');
      continue;
    }
    console.log(name, ok ? (negative ? 'rejected' : 'verified') : 'unconfirmed');
    if (ok) passed++;
    if (!ok || process.env.VERBOSE) console.log(log);
  }
  console.log(passed, 'confirmed in', ((performance.now() - start) / 1000).toFixed(3), 's');
  if (!explore && (!passed || passed !== accepted.length)) process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
