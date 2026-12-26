interface Module {
  name: string;
  coverage: number;
  risk: 'High' | 'Medium' | 'Low';
  changes: number;
}

export function prioritize(modules: Module[]) {
  return modules
    .map(m => ({
      ...m,
      score: (m.risk === 'High' ? 40 : m.risk === 'Medium' ? 20 : 5) + (100 - m.coverage) + m.changes * 2,
      priority: m.coverage < 70 && m.risk === 'High' ? 'P0' : 'P1'
    }))
    .sort((a, b) => b.score - a.score);
}

if (require.main === module) {
  const sample = [
    { name: 'Payments', coverage: 62, risk: 'High' as const, changes: 18 },
    { name: 'Auth', coverage: 91, risk: 'Medium' as const, changes: 4 },
    { name: 'Reporting', coverage: 45, risk: 'High' as const, changes: 9 }
  ];
  console.table(prioritize(sample));
}
