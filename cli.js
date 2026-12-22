const fs = require('node:fs');
const {explainAql} = require('./aql');
try {
  const path = process.argv[2];
  if (!path) throw Error('Usage: node cli.js <file|->');
  const source = fs.readFileSync(path === '-' ? 0 : path, 'utf8');
  if (source.length > 250000) throw Error('Input exceeds 250,000 characters');
  const report = explainAql(source);
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.warnings.length ? 1 : 0;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
