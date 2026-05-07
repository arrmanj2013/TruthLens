# TruthLens Detector Backend

## Run

```bash
cd /Users/armanjain/Documents/truthlens-detector
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 9000
```

Health: `http://127.0.0.1:9000/health`
Analyze: `POST http://127.0.0.1:9000/analyze`
