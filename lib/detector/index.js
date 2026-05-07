import { runLocalHeuristic } from './localHeuristic';
import { runWebhookDetector } from './webhookProvider';
import { runRunPodDetector } from './runpodProvider';

export async function runDetector(payload) {
  try {
    const runpod = await runRunPodDetector(payload);
    if (runpod) return runpod;
  } catch (error) {
    return {
      ...(await runLocalHeuristic(payload)),
      warning: `RunPod detector unavailable: ${error.message}`,
    };
  }

  try {
    const external = await runWebhookDetector(payload);
    if (external) return external;
  } catch (error) {
    return {
      ...(await runLocalHeuristic(payload)),
      warning: `External detector unavailable: ${error.message}`,
    };
  }

  return runLocalHeuristic(payload);
}
