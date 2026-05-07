from datetime import datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel, Field, HttpUrl


class SourceType(str, Enum):
    upload = "upload"
    recording = "recording"
    url = "url"
    cloud = "cloud"


class ScanInput(BaseModel):
    sourceType: SourceType
    sourceUrl: Optional[HttpUrl] = None
    filename: str = Field(min_length=1)
    durationSec: float = Field(ge=0, le=3600)


class ScanStatus(str, Enum):
    queued = "queued"
    processing = "processing"
    complete = "complete"
    failed = "failed"


class RiskLevel(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"


class ScanResponse(BaseModel):
    scanId: str
    status: ScanStatus
    aiProbability: Optional[float] = None
    manipulationConfidence: Optional[float] = None
    riskLevel: Optional[RiskLevel] = None
    createdAt: datetime
