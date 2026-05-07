import Constants from "expo-constants";

function getLanApiBaseUrl(): string {
  const hostUri = Constants.expoConfig?.hostUri;
  if (!hostUri) return "http://127.0.0.1:8000";
  const host = hostUri.split(":")[0];
  return `http://${host}:8000`;
}

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? getLanApiBaseUrl();
