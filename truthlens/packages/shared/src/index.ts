import { z } from "zod";

export const ScanInputSchema = z.object({
  sourceType: z.enum(["upload", "recording", "url", "cloud"]),
  sourceUrl: z.string().url().optional(),
  filename: z.string().min(1),
  durationSec: z.number().nonnegative().max(3600),
});

export const ScanResponseSchema = z.object({
  scanId: z.string(),
  status: z.enum(["queued", "processing", "complete", "failed"]),
  aiProbability: z.number().min(0).max(1).nullable(),
  manipulationConfidence: z.number().min(0).max(1).nullable(),
  riskLevel: z.enum(["low", "medium", "high", "critical"]).nullable(),
  createdAt: z.string(),
});

export type ScanInput = z.infer<typeof ScanInputSchema>;
export type ScanResponse = z.infer<typeof ScanResponseSchema>;
