const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {explainAql} = require('./aql');
test('example reads cover four monitoring panels', () => {
  const report = explainAql(fs.readFileSync(path.join(__dirname, 'example.aql'), 'utf8'));
  assert.equal(report.rows.length, 4);
  assert.equal(report.warnings.length, 0);
  assert.equal(report.rows[0][1], 'Port state');
  assert.match(report.rows[1][2], /15m/);
  assert.match(report.rows[2][2], /5 updates/);
});
test('explicit dataset type and wildcard selector survive', () => {
  const report = explainAql('`device/lab:/interfaces/*_ports/optics`{"rxPower"}');
  assert.match(report.rows[0][2], /device\/lab/);
  assert.match(report.rows[0][2], /Wildcard filter \*_ports/);
});
test('unsupported syntax stays visible', () => {
  assert.equal(explainAql('`leaf:/ports` | foo\nlet x = f()').warnings.length, 2);
  assert.throws(() => explainAql(' '));
});
