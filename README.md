# Test Coverage Intelligence

<p align="center">
  <img src="https://img.shields.io/badge/focus-risk%20%2B%20coverage-orange" alt="Focus">
  <img src="https://img.shields.io/badge/TypeScript-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License">
</p>

<p align="center">
  <strong>Stop measuring coverage. Start managing risk.</strong>
</p>

---

Test Coverage Intelligence combines coverage data with risk and change frequency so teams can see where they are actually exposed — not just where the percentage looks good.

![Heatmap](screenshots/heatmap-professional.jpg)

## The Problem

“We have 82% coverage” does not tell you whether the most critical and frequently changing code is tested.

## The Solution

A risk-aware view that answers:

- Which modules are high-risk and under-tested?
- Where should we invest the next automation effort?
- What is the real quality exposure of this release?

## Key Capabilities

- Module-level coverage + risk score
- Change frequency overlay (hotspot detection)
- Priority ranking (P0 / P1 / P2)
- Clear automation recommendations
- TypeScript prioritization engine

## Sample Insight

| Module     | Coverage | Risk | Changes | Priority |
|------------|----------|------|---------|----------|
| Payments   | 62%      | High | High    | **P0**   |
| Reporting  | 45%      | High | Med     | **P0**   |
| Checkout   | 78%      | Med  | High    | P1       |
| Auth       | 91%      | Med  | Low     | P2       |

**Recommendation:** Automate Payments and Reporting first — highest exposure.

## Quick Start

```bash
npm install
npx ts-node src/analyze.ts
```

Sample data in `examples/modules.json`.

## Who It's For

- QA Leads and Engineering Managers who want smarter testing investment
- Teams tired of coverage theater
- Organizations moving toward risk-based quality

## Roadmap

- Direct integration with coverage tools
- Git history hotspot analysis
- AI-generated missing scenario suggestions
- Trend tracking across releases

## License

MIT

---

**Naz Tekinalp**  
Quality engineering that focuses on impact, not vanity metrics.
