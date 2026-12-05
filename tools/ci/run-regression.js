const { spawnSync } = require('node:child_process');
const path = require('node:path');
const suites = require('./regression-suites.json');

const root = path.resolve(__dirname, '../..');
const failed = [];

if (!Array.isArray(suites) || suites.length === 0) {
  throw new Error('The release regression list is empty.');
}

for (const suite of suites) {
  console.log('\n' + suite);
  const result = spawnSync(process.execPath, [suite], {
    cwd: root,
    stdio: 'inherit',
    timeout: 60_000,
  });
  if (result.status !== 0) {
    if (result.error) console.error(result.error.message);
    failed.push(suite);
  }
}

console.log('\n' + (suites.length - failed.length) + '/' + suites.length + ' regression suites passed.');
if (failed.length) {
  console.error('Failed suites:\n' + failed.join('\n'));
  process.exitCode = 1;
}
