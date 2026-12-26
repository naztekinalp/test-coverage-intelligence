export function hotspots(modules: { name: string; changes: number; coverage: number }[]) {
  return modules
    .filter(m => m.changes > 10 && m.coverage < 80)
    .sort((a, b) => b.changes - a.changes);
}
