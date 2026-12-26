# Methodology

Coverage percentage alone is not enough. This product combines three signals:

1. **Coverage** — How much of the code is tested
2. **Risk** — Business impact + historical defect density
3. **Change Frequency** — How often the code changes (hotspots)

## Priority Formula

```
Priority = (Risk × Change Frequency) / Coverage
```

High result = automate or test first.
