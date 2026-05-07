from datetime import datetime, timezone
from uuid import uuid4

from fastapi import APIRouter

from app.models.scan import RiskLevel, ScanInput, ScanResponse, ScanStatus

router = APIRouter(prefix="/scans", tags=["scans"])


def _risk_from_probability(p: float) -> RiskLevel:
    if p >= 0.85:
        return RiskLevel.critical
    if p >= 0.65:
        return RiskLevel.high
    if p >= 0.4:
        return RiskLevel.medium
    return RiskLevel.low


def _estimate_probability(payload: ScanInput) -> float:
    if payload.sourceType == "url" and payload.sourceUrl:
        s = str(payload.sourceUrl).lower()
        suspicious = ["deepfake", "ai", "synthetic", "faceswap", "clone", "generated"]
        hits = sum(1 for k in suspicious if k in s)
        if hits >= 2:
            return 0.89
        if hits == 1:
            return 0.68
        return 0.23
    return 0.35


@router.post("", response_model=ScanResponse)
def create_scan(payload: ScanInput) -> ScanResponse:
    probability = _estimate_probability(payload)
    confidence = 0.78 if payload.sourceType == "url" else 0.61
    return ScanResponse(
        scanId=str(uuid4()),
        status=ScanStatus.complete,
        aiProbability=probability,
        manipulationConfidence=confidence,
        riskLevel=_risk_from_probability(probability),
        createdAt=datetime.now(timezone.utc),
    )
