from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.detect import router as detect_router

app = FastAPI(title='TruthLens Detector API', version='0.1.0')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.get('/health')
def health() -> dict[str, str]:
    return {'status': 'ok'}


app.include_router(detect_router)
