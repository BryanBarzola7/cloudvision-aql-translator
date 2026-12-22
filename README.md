# CloudVision AQL Translator

[Try the browser demo](https://bryanbarzola7.github.io/ops/#aql)

Review a monitoring panel without a live connection to your switches. The translator extracts the dataset, path, fields, wildcard selectors and range from simple Arista CloudVision reads, then adds follow-up checks based on the signal names.

## Run locally

Node.js 20+ is sufficient. No packages or credentials.

```sh
node cli.js example.aql
node cli.js - < example.aql > review.json
node --test test.js
```

Exit 0 indicates no warnings, 1 indicates unsupported lines, and 2 indicates invalid input. Reports are JSON. Review reports before sharing them because they can include identifiers from the input.

## Scope

One backtick-delimited dataset read or let binding per line. Simple paths, wildcard filters, selected fields and a single integer or duration range are supported. Functions, pipelines, complex keys and multiline expressions are flagged as unsupported. This is a limited offline explainer, not an AQL runtime or a live schema validator. All included examples are fictional or based on the public language reference.

- [Language specification](https://aql.arista.com/index_doc.html)
- [Network Field Kit](https://github.com/BryanBarzola7/network-field-kit) integrates this reader with snapshot comparison, redundancy, utilization and SLO checks.
