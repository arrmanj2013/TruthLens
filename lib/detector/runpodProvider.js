const DEFAULT_TIMEOUT_MS = 90_000;
const DEFAULT_POLL_MS = 1500;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeResult(data) {
  const out = data?.output || data;
  return {
    provider: 'runpod',
    verdict: out.verdict,
    aiProbability: out.aiProbability,
    confidence: out.confidence,
    riskLevel: out.riskLevel,
    explanation: out.explanation,
    indicators: out.indicators || {},
    modelVersion: out.modelVersion || 'runpod-model',
    runId: data?.id || null,
  };
}

async function runSync(baseUrl, payload, apiKey) {
  const response = await fetch(`${baseUrl}/runsync`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ input: payload }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`RunPod runsync failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  return normalizeResult(data);
}

async function runAsync(baseUrl, payload, apiKey) {
  const timeoutMs = Number(process.env.RUNPOD_TIMEOUT_MS || DEFAULT_TIMEOUT_MS);
  const pollMs = Number(process.env.RUNPOD_POLL_INTERVAL_MS || DEFAULT_POLL_MS);

  const createRes = await fetch(`${baseUrl}/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ input: payload }),
  });

  if (!createRes.ok) {
    const text = await createRes.text();
    throw new Error(`RunPod run failed: ${createRes.status} ${text}`);
  }

  const created = await createRes.json();
  const id = created?.id;
  if (!id) {
    throw new Error('RunPod run did not return job id');
  }

  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    const statusRes = await fetch(`${baseUrl}/status/${id}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    if (!statusRes.ok) {
      const text = await statusRes.text();
      throw new Error(`RunPod status failed: ${statusRes.status} ${text}`);
    }

    const statusData = await statusRes.json();
    const status = String(statusData?.status || '').toUpperCase();

    if (status === 'COMPLETED') {
      return normalizeResult(statusData);
    }

    if (status === 'FAILED' || status === 'CANCELLED') {
      throw new Error(`RunPod job ${id} ${status.toLowerCase()}`);
    }

    await sleep(pollMs);
  }

  throw new Error('RunPod polling timed out');
}

export async function runRunPodDetector(payload) {
  const baseUrl = process.env.RUNPOD_ENDPOINT_URL;
  const apiKey = process.env.RUNPOD_API_KEY;
  if (!baseUrl || !apiKey) return null;

  const mode = (process.env.RUNPOD_MODE || 'async').toLowerCase();
  if (mode === 'sync') {
    return runSync(baseUrl, payload, apiKey);
  }

  return runAsync(baseUrl, payload, apiKey);
}
