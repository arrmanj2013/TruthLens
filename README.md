# TruthLens Web (Local First)

TruthLens is now a web app focused on AI-vs-real video detection.

## Run locally

```bash
cd /Users/armanjain/Documents
npm install
npm run dev
```

Open: `http://localhost:3000`

## Detection modes

- `local-fallback`: built-in heuristic signals (development baseline)
- `provider`: calls a real external detector endpoint for production-grade inference

## Configure real detector

Set these env vars in `.env.local`:

```env
DETECTOR_WEBHOOK_URL=https://your-detector-api/analyze
DETECTOR_WEBHOOK_BEARER=your_token_optional
```

Expected JSON response from your detector provider:

```json
{
  "verdict": "Likely AI-Generated",
  "aiProbability": 87,
  "confidence": 81,
  "riskLevel": "High",
  "explanation": "Temporal and lip-sync inconsistencies detected",
  "indicators": {
    "faceAnomaly": 0.74,
    "audioMismatch": 0.62
  }
}
```

## API endpoint

`POST /api/detect`

Request body:

```json
{
  "sourceType": "url",
  "sourceUrl": "https://example.com/video.mp4",
  "fileName": "video.mp4",
  "mimeType": "video/mp4",
  "sizeBytes": 1234567
}
```

Response includes `mode` so you know whether you are using real provider or local fallback.
