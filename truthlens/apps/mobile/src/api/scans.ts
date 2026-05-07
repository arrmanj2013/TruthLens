import { ScanInputSchema, ScanResponseSchema, type ScanInput, type ScanResponse } from "../contracts/scan";
import { API_BASE_URL } from "../config";

export async function createScan(input: ScanInput): Promise<ScanResponse> {
  const payload = ScanInputSchema.parse(input);

  const response = await fetch(`${API_BASE_URL}/scans`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const json = await response.json();
  return ScanResponseSchema.parse(json);
}
