export type UnitSummary = { id: string; name: string; count: number };
export type UnitCounts = Record<string, number>;
export function completedUnit(u: UnitSummary, counts: UnitCounts | null): boolean {
  return u.count > 0 && typeof counts?.[u.id] === "number" && counts[u.id] >= u.count;
}
export function unitOption(u: UnitSummary, counts: UnitCounts | null): string {
  if (u.count === 0) return u.name + " · 暂无题目";
  const n = counts?.[u.id];
  if (typeof n !== "number" || !Number.isFinite(n)) return u.name + " · " + u.count + " 题";
  const done = Math.min(u.count, Math.max(0,n));
  return u.name + " · " + (done === u.count ? "✓ 已做完" : done === 0 ? "未做" : "已做") + " " + done + "/" + u.count;
}
export function selectableUnits<T extends UnitSummary>(units: T[], counts: UnitCounts | null, onlyIncomplete: boolean): T[] {
  return onlyIncomplete && counts ? units.filter(u => u.count > 0 && !completedUnit(u,counts)) : units;
}
export function selectedUnitId(units: UnitSummary[], requested: string): string {
  return units.some(u => u.id === requested) ? requested : units[0]?.id || "";
}
