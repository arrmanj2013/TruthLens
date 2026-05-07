from pydantic import BaseModel, HttpUrl
from typing import Optional, Dict


class DetectRequest(BaseModel):
    sourceType: str
    sourceUrl: Optional[HttpUrl] = None
    fileName: Optional[str] = None
    mimeType: Optional[str] = None
    sizeBytes: Optional[int] = None


class DetectResponse(BaseModel):
    verdict: str
    aiProbability: int
    confidence: int
    riskLevel: str
    explanation: str
    indicators: Dict[str, float]
    modelVersion: str
