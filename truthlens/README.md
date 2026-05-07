# TruthLens Monorepo

Production-oriented starter for TruthLens:
- `apps/mobile`: React Native (Expo + TypeScript)
- `apps/api`: FastAPI backend
- `packages/shared`: shared API contracts/types

## Quick Start

### Prereqs
- Node.js 20+
- npm 10+
- Python 3.11+

### 1) Install mobile deps
```bash
cd apps/mobile
npm install
```

### 2) Create Python venv and install API deps
```bash
cd ../api
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 3) Run API
```bash
cd apps/api
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

### 4) Run mobile app
```bash
cd apps/mobile
npm start
```

Update API URL in `apps/mobile/src/config.ts` if needed.

## Implemented MVP Flow
- Create scan job from mobile home screen
- Backend validates request and returns queued scan object
- Shared Zod schema and TypeScript types for request/response

## Next Build Steps
1. Add upload + presigned URL flow (S3)
2. Add worker queue (Redis + RQ/Celery)
3. Add model inference pipeline
4. Add auth and billing
