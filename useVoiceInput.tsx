import { useState, useCallback } from "react";

type VoiceState = "idle" | "listening" | "processing" | "error";

interface UseVoiceInputReturn {
  isListening: boolean;
  voiceState: VoiceState;
  transcript: string;
  error: string;
  startListening: () => void;
  stopListening: () => void;
  resetVoice: () => void;
}

export const useVoiceInput = (
  onTranscriptComplete?: (text: string) => void
): UseVoiceInputReturn => {
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");

  const startListening = useCallback(() => {
    setError("");
    setVoiceState("listening");

    // Simulate listening for 2 seconds
    setTimeout(() => {
      setVoiceState("processing");

      // Simulate speech-to-text conversion
      setTimeout(() => {
        const mockTranscripts = [
          "Show me organic vegetable farms near me",
          "I need fresh milk delivery",
          "Tell me about government schemes for farmers",
          "Find farms with tomatoes",
          "Bulk supply for school",
        ];

        const randomTranscript =
          mockTranscripts[Math.floor(Math.random() * mockTranscripts.length)];

        setTranscript(randomTranscript);
        setVoiceState("idle");

        if (onTranscriptComplete) {
          onTranscriptComplete(randomTranscript);
        }
      }, 1500);
    }, 2000);
  }, [onTranscriptComplete]);

  const stopListening = useCallback(() => {
    setVoiceState("idle");
    setError("");
  }, []);

  const resetVoice = useCallback(() => {
    setVoiceState("idle");
    setTranscript("");
    setError("");
  }, []);

  return {
    isListening: voiceState === "listening",
    voiceState,
    transcript,
    error,
    startListening,
    stopListening,
    resetVoice,
  };
};
