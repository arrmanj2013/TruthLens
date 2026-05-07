export function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function riskLabel(probability) {
  if (probability >= 0.85) return 'Critical';
  if (probability >= 0.65) return 'High';
  if (probability >= 0.4) return 'Medium';
  return 'Low';
}
