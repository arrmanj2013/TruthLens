from typing import Dict


def extract_metadata_signals(payload: dict) -> Dict[str, float]:
    src = str(payload.get('sourceUrl') or '').lower()
    name = str(payload.get('fileName') or '').lower()
    mime = str(payload.get('mimeType') or '')
    size = payload.get('sizeBytes') or 0

    return {
        'face_inconsistency': 0.72 if any(k in src + name for k in ['deepfake', 'faceswap', 'swap']) else 0.28,
        'temporal_artifacts': 0.58 if any(k in src for k in ['reel', 'short', 'clip']) else 0.33,
        'audio_clone_risk': 0.65 if 'voice' in src else 0.27,
        'metadata_tamper_risk': 0.67 if size and size < 180_000 else 0.26,
        'mime_mismatch': 0.82 if mime and not mime.startswith('video/') else 0.19,
    }
