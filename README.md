# Test Coverage Intelligence

> Stop chasing percentages. Start covering what actually matters.

![Coverage Intelligence](https://img.shields.io/badge/focus-risk%20%2B%20coverage-orange)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue)
![License](https://img.shields.io/badge/license-MIT-blue)

**Test Coverage Intelligence** helps teams understand *where* their coverage is weak and *why* it matters — by combining coverage data with risk and change frequency.

---

## Screenshots

![Priority Heatmap](screenshots/priority-heatmap.svg)

![Heatmap](screenshots/heatmap.svg)

---

## The Problem

"We have 82% coverage" doesn't tell you if the most critical and frequently changing code is tested.

## The Solution

A risk-aware view of coverage that answers:

- Which modules are high-risk and under-tested?
- Where should we invest automation next?
- What is the real quality exposure of this release?

## Key Features

- Module-level coverage + risk score
- Change frequency overlay (hotspot detection)
- Priority ranking (P0 / P1 / P2)
- Gap detection
- Clear automation recommendations
- TypeScript engine for prioritization

## Sample Insight

| Module     | Coverage | Risk | Changes | Priority |
|------------|----------|------|---------|----------|
| Payments   | 62%      | High | High    | **P0**   |
| Auth       | 91%      | Med  | Low     | P2       |
| Reporting  | 45%      | High | Med     | **P0**   |
| Checkout   | 78%      | Med  | High    | P1       |

**Recommendation:** Automate Payments and Reporting first — highest exposure.

## Quick Start

```bash
npm install
npx ts-node src/analyze.ts
```

Sample data is in `examples/modules.json`.

## How it works

1. Ingest coverage reports (Playwright / Istanbul, etc.)
2. Overlay risk and git change data
3. Rank modules by real exposure
4. Recommend the next best automation investments

## Project Structure

```
src/
  analyze.ts    # Main prioritization
  priority.ts   # P0 / P1 / P2 ranking
  hotspots.ts   # Change + coverage hotspots
  index.ts      # Exports
examples/       # Sample data and output
docs/           # Guides
screenshots/    # Product visuals
```

## Roadmap

- [ ] Direct integration with coverage tools
- [ ] Git history hotspot analysis
- [ ] AI-generated missing scenario suggestions
- [ ] Weekly Slack/Teams report
- [ ] Trend tracking over releases

## Who it's for

- QA Leads and Engineering Managers who want smarter testing
- Teams that are tired of coverage theater
- Organizations moving toward risk-based quality

---

**By Naz Tekinalp** — Quality Engineering that focuses on impact, not vanity metrics.
