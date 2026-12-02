const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const scripts = [];

function collectScripts(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (['node_modules', '.git', 'tests'].includes(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) collectScripts(file);
    else if (entry.isFile() && entry.name.endsWith('.js')) scripts.push(file);
  }
}

collectScripts(root);
assert.ok(scripts.length >= 20, 'expected backend, Firebase, and frontend JavaScript to be checked');
for (const file of scripts) {
  const source = fs.readFileSync(file, 'utf8');
  assert.doesNotThrow(() => new vm.Script(source, { filename: file }), `${path.relative(root, file)} has a syntax error`);
}

const backendEnv = fs.readFileSync(path.join(root, 'backend/.env.example'), 'utf8');
const functionsEnv = fs.readFileSync(path.join(root, 'functions/.env.example'), 'utf8');
const paymentFunction = fs.readFileSync(path.join(root, 'functions/index.js'), 'utf8');

for (const line of [...backendEnv, ...functionsEnv].join('').split(/\r?\n/)) {
  if (!line || line.startsWith('#')) continue;
  assert.match(line, /^[A-Z0-9_]+=$/, 'environment examples must not contain credential values');
}
assert.match(paymentFunction, /process\.env\.PAYSTACK_SECRET_KEY/);
assert.match(paymentFunction, /encodeURIComponent\(reference\)/);
assert.doesNotMatch(paymentFunction, /sk_live_[A-Za-z0-9]{20,}/);

console.log(`Elora Tech Institute smoke checks passed (${scripts.length} JavaScript files checked).`);
