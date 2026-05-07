export async function runWebhookDetector(payload) {
  const endpoint = process.env.DETECTOR_WEBHOOK_URL;
  if (!endpoint) {
    return null;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(process.env.DETECTOR_WEBHOOK_BEARER
        ? { Authorization: `Bearer ${process.env.DETECTOR_WEBHOOK_BEARER}` }
        : {})
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Detector provider failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  return {
    provider: 'external-webhook',
    verdict: data.verdict,
    aiProbability: data.aiProbability,
    confidence: data.confidence,
    riskLevel: data.riskLevel,
    explanation: data.explanation,
    indicators: data.indicators || {}
  };
}
