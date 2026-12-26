# How to Use

1. Export coverage from Playwright / Istanbul
2. Map modules and assign risk levels
3. Feed the data into the analyzer
4. Review the prioritized list
5. Automate the top P0 gaps first

Sample data is in `examples/modules.json`.
Run with:
```bash
npm install
npx ts-node src/analyze.ts
```
