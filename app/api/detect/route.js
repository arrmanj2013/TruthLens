import { NextResponse } from 'next/server';
import { runDetector } from '@/lib/detector';

function sanitizePayload(body) {
  return {
    sourceType: body?.sourceType,
    sourceUrl: body?.sourceUrl || null,
    fileName: body?.fileName || null,
    mimeType: body?.mimeType || null,
    sizeBytes: body?.sizeBytes || null,
  };
}

function detectionMode() {
  if (process.env.RUNPOD_ENDPOINT_URL && process.env.RUNPOD_API_KEY) return 'runpod';
  if (process.env.DETECTOR_WEBHOOK_URL) return 'provider';
  return 'local-fallback';
}

export async function POST(req) {
  try {
    const body = await req.json();
    const payload = sanitizePayload(body);

    if (!payload.sourceType || !['url', 'upload'].includes(payload.sourceType)) {
      return NextResponse.json({ error: 'Invalid sourceType' }, { status: 400 });
    }

    const detection = await runDetector(payload);

    return NextResponse.json({
      ...detection,
      mode: detectionMode(),
    });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Detection failed' }, { status: 500 });
  }
}
