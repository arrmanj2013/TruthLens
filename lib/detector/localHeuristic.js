import { clamp01, riskLabel } from './types';

function inferSignals({ sourceUrl, fileName, mimeType, sizeBytes }) {
  const s = String(sourceUrl || '').toLowerCase();
  const n = String(fileName || '').toLowerCase();

  const urlPattern = /(deepfake|faceswap|ai|synthetic|clone|generated)/.test(s) ? 0.8 : 0.18;
  const metadataRisk = sizeBytes && sizeBytes < 200000 ? 0.75 : 0.25;
  const temporalArtifacts = /(reel|short|clip)/.test(s) ? 0.57 : 0.34;
  const faceAnomaly = /(face|portrait|swap)/.test(`${s} ${n}`) ? 0.72 : 0.29;
  const audioMismatch = mimeType && !String(mimeType).startsWith('video/') ? 0.81 : 0.31;

  return { urlPattern, metadataRisk, temporalArtifacts, faceAnomaly, audioMismatch };
}

function scoreFromSignals(signals) {
  const weighted =
    signals.urlPattern * 0.24 +
    signals.metadataRisk * 0.14 +
    signals.temporalArtifacts * 0.22 +
    signals.faceAnomaly * 0.2 +
    signals.audioMismatch * 0.2;
  return clamp01(weighted);
}

export async function runLocalHeuristic(payload) {
  const indicators = inferSignals(payload);
  const probability = scoreFromSignals(indicators);
  const confidence = clamp01(0.62 + Math.abs(probability - 0.5));

  const verdict =
    probability >= 0.65
      ? 'Likely AI-Generated'
      : probability <= 0.35
      ? 'Likely Real'
      : 'Uncertain';

  return {
    provider: 'local-heuristic',
    verdict,
    aiProbability: Math.round(probability * 100),
    confidence: Math.round(confidence * 100),
    riskLevel: riskLabel(probability),
    explanation:
      'Development fallback only. Configure DETECTOR_WEBHOOK_URL for real model inference.',
    indicators
  };
}
