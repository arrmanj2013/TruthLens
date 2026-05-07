'use client';

import { useState } from 'react';

export default function HomePage() {
  const [videoUrl, setVideoUrl] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  async function runScan() {
    setLoading(true);
    setError('');
    setResult(null);
    setStatus('queued');

    try {
      const body = {
        sourceType: videoUrl.trim() ? 'url' : 'upload',
        sourceUrl: videoUrl.trim() || undefined,
        fileName: file?.name || null,
        mimeType: file?.type || null,
        sizeBytes: file?.size || null,
      };

      setStatus('processing');
      const response = await fetch('/api/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Detection request failed');
      }

      const data = await response.json();
      setResult(data);
      setStatus('complete');
    } catch (e) {
      setError(e.message || 'Something went wrong.');
      setStatus('failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="pageWrap">
      <section className="heroCard heroGlow">
        <p className="eyebrow">TruthLens</p>
        <h1>AI vs Real Video Detector</h1>
        <p className="subText">Paste a public social video URL or upload a video to run forensic AI detection.</p>
      </section>

      <section className="card cardElevated">
        <h2>Scan Input</h2>
        <label>Video URL (Instagram, X, YouTube, etc.)</label>
        <input placeholder="https://..." value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />

        <div style={{ height: 12 }} />
        <label>Or upload video</label>
        <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />

        <div className="buttonRow">
          <button className="primaryBtn" onClick={runScan} disabled={loading}>
            {loading ? 'Analyzing...' : 'Start Detection'}
          </button>
        </div>

        <p className="subText">Status: <strong>{status}</strong></p>
        {error && <p className="errorText">{error}</p>}
      </section>

      {result && (
        <section className="card cardElevated">
          <h2>Detection Result</h2>
          <p className="subText">Mode: <strong>{result.mode}</strong></p>
          <p className="subText">Provider: <strong>{result.provider || 'n/a'}</strong></p>
          <p className="subText">Verdict: <strong>{result.verdict}</strong></p>
          <p className="subText">AI Probability: <strong>{result.aiProbability}%</strong></p>
          <p className="subText">Confidence: <strong>{result.confidence}%</strong></p>
          <p className="subText">Risk Level: <strong>{result.riskLevel}</strong></p>
          <p className="subText">Explanation: {result.explanation}</p>
          {result.warning ? <p className="errorText">Warning: {result.warning}</p> : null}
        </section>
      )}
    </main>
  );
}
