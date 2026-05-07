from typing import Dict


def clamp01(v: float) -> float:
    return max(0.0, min(1.0, v))


def fuse(signals: Dict[str, float]) -> tuple[float, float]:
    p = (
        signals['face_inconsistency'] * 0.24
        + signals['temporal_artifacts'] * 0.22
        + signals['audio_clone_risk'] * 0.2
        + signals['metadata_tamper_risk'] * 0.18
        + signals['mime_mismatch'] * 0.16
    )
    probability = clamp01(p)
    confidence = clamp01(0.6 + abs(probability - 0.5))
    return probability, confidence


def risk_label(probability: float) -> str:
    if probability >= 0.85:
        return 'Critical'
    if probability >= 0.65:
        return 'High'
    if probability >= 0.4:
        return 'Medium'
    return 'Low'


def verdict_label(probability: float) -> str:
    if probability >= 0.65:
        return 'Likely AI-Generated'
    if probability <= 0.35:
        return 'Likely Real'
    return 'Uncertain'
