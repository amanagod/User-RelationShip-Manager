export function getNodeColor(popularity: number): string {
  const hue = Math.max(220 - popularity * 20, 0);
  return `hsl(${hue}, 75%, 55%)`;
}
