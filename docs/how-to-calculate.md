# How to Calculate Priority

```
Priority Score = (Risk Weight × Change Frequency) / Coverage %
```

Risk Weights:
- High = 3
- Medium = 2
- Low = 1

Higher score = higher priority for testing/automation.

## How `src/analyze.ts` scores modules

The TypeScript engine uses an additive version of the same idea, so a module with zero changes still gets ranked:

```
score = riskPoints + (100 - coverage) + (changes × 2)
```

- `riskPoints`: High = 40, Medium = 20, Low = 5
- `priority`: **P0** when coverage < 70% and risk is High, otherwise P1

## Worked Example

Using `examples/modules.json`:

| Module        | Risk pts | Gap (100 − cov) | Changes × 2 | Score | Priority |
|---------------|----------|-----------------|-------------|-------|----------|
| Payments      | 40       | 38              | 36          | 114   | **P0**   |
| Reporting     | 40       | 55              | 18          | 113   | **P0**   |
| Notifications | 5        | 22              | 24          | 51    | P1       |
| Auth          | 20       | 9               | 8           | 37    | P1       |

Payments edges out Reporting despite higher coverage because it changes twice as often — exactly the kind of exposure a raw coverage % hides.
