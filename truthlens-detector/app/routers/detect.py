from fastapi import APIRouter

from app.models.schemas import DetectRequest, DetectResponse
from app.pipeline.signals import extract_metadata_signals
from app.pipeline.fusion import fuse, risk_label, verdict_label

router = APIRouter(prefix='/analyze', tags=['analyze'])


@router.post('', response_model=DetectResponse)
def analyze(payload: DetectRequest) -> DetectResponse:
    signals = extract_metadata_signals(payload.model_dump())
    prob, conf = fuse(signals)

    return DetectResponse(
        verdict=verdict_label(prob),
        aiProbability=round(prob * 100),
        confidence=round(conf * 100),
        riskLevel=risk_label(prob),
        explanation='Multimodal fusion scaffold active. Plug frame/audio model scores for production accuracy.',
        indicators=signals,
        modelVersion='truthlens-detector-v0.1.0',
    )
