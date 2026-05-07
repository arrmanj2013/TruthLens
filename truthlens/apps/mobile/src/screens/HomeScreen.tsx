import * as DocumentPicker from "expo-document-picker";
import React, { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput } from "react-native";
import { createScan } from "../api/scans";

export function HomeScreen(): React.JSX.Element {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [videoUrl, setVideoUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<{ name: string; uri: string } | null>(null);

  async function onPickVideo(): Promise<void> {
    const res = await DocumentPicker.getDocumentAsync({ type: "video/*", multiple: false, copyToCacheDirectory: true });
    if (res.canceled) return;
    const file = res.assets[0];
    setSelectedFile({ name: file.name, uri: file.uri });
    setResult(`Selected: ${file.name}`);
  }

  async function onStartScan(): Promise<void> {
    setLoading(true);
    setResult("");
    try {
      const usingUrl = videoUrl.trim().length > 0;
      const scan = await createScan({
        sourceType: usingUrl ? "url" : "upload",
        sourceUrl: usingUrl ? videoUrl.trim() : undefined,
        filename: usingUrl ? "shared-link.mp4" : selectedFile?.name ?? "upload.mp4",
        durationSec: 0,
      });

      setResult(
        `Verdict: ${scan.riskLevel?.toUpperCase() ?? "UNKNOWN"}\nAI Probability: ${Math.round((scan.aiProbability ?? 0) * 100)}%\nConfidence: ${Math.round((scan.manipulationConfidence ?? 0) * 100)}%\nScan: ${scan.scanId}`,
      );
    } catch (error) {
      setResult(error instanceof Error ? error.message : "Failed to create scan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      <Text style={{ color: "#FFFFFF", fontSize: 30, fontWeight: "700" }}>TruthLens</Text>
      <Text style={{ color: "#9BA7B7", fontSize: 15 }}>Paste social link or pick a video, then run detection.</Text>

      <TextInput
        value={videoUrl}
        onChangeText={setVideoUrl}
        placeholder="Paste Instagram/Reel/Video URL"
        placeholderTextColor="#6f7d91"
        autoCapitalize="none"
        autoCorrect={false}
        style={{ backgroundColor: "#111822", color: "#fff", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12 }}
      />

      <Pressable onPress={onPickVideo} style={{ backgroundColor: "#1B2533", borderRadius: 14, paddingVertical: 14, paddingHorizontal: 18, alignItems: "center" }}>
        <Text style={{ color: "#FFF", fontWeight: "600", fontSize: 16 }}>Pick Video</Text>
      </Pressable>

      <Pressable
        onPress={onStartScan}
        style={{ backgroundColor: "#2C7CF6", borderRadius: 14, paddingVertical: 14, paddingHorizontal: 18, alignItems: "center", opacity: loading ? 0.7 : 1 }}
        disabled={loading}
      >
        <Text style={{ color: "#FFF", fontWeight: "600", fontSize: 16 }}>Start Scan</Text>
      </Pressable>

      {loading ? <ActivityIndicator color="#2C7CF6" /> : null}
      {result ? <Text style={{ color: "#D0DBEA" }}>{result}</Text> : null}
    </ScrollView>
  );
}
