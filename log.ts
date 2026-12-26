// Small formatting helpers shared by the entry writer and the self-test.

export function formatLength(count: number): string {
  return `length: ${count}`;
}

export function formatCase(name: string, passed: boolean): string {
  return `${passed ? "ok" : "FAIL"} ${name}`;
}

export function formatSummary(allPassed: boolean): string {
  return allPassed ? "PASS" : "FAIL";
}