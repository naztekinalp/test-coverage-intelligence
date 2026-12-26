export function rank(modules: { name: string; coverage: number; risk: string; changes: number }[]) {
  return modules
    .map(m => ({
      ...m,
      priority: m.coverage < 70 && m.risk === 'High' ? 'P0' : m.coverage < 80 ? 'P1' : 'P2'
    }))
    .sort((a, b) => a.priority.localeCompare(b.priority));
}
