import { useState } from "react";
import { useNavigate } from "react-router";
import { Sprout, Volume2, Mic, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { useLanguage } from "../contexts/LanguageContext";
import { useVoiceInput } from "../hooks/useVoiceInput";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

export default function Splash() {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const { voiceState, startListening, stopListening } = useVoiceInput(
    (transcript) => {
      // Voice intro complete
      console.log("Voice intro:", transcript);
    }
  );

  const languages = ["தமிழ்", "English", "हिंदी"] as const;

  const handleLanguageSelect = (lang: (typeof languages)[number]) => {
    setLanguage(lang);
  };

  const handleVoiceIntro = () => {
    // Simulate permission request
    setShowPermissionDialog(true);
  };

  const handlePermissionGrant = () => {
    setShowPermissionDialog(false);
    setPermissionDenied(false);
    startListening();
  };

  const handlePermissionDeny = () => {
    setShowPermissionDialog(false);
    setPermissionDenied(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 flex flex-col items-center justify-center px-6">
      {/* Logo and App Name */}
      <div className="flex flex-col items-center mb-8">
        <div className="bg-green-600 p-6 rounded-full mb-4 shadow-lg">
          <Sprout className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-5xl font-bold text-green-800 mb-2">AGRI</h1>
        <p className="text-xl text-green-700 text-center max-w-sm">
          Connecting Organic Farms to People
        </p>
      </div>

      {/* Voice Intro Option */}
      <button
        onClick={handleVoiceIntro}
        disabled={voiceState === "listening" || voiceState === "processing"}
        className={`mb-12 bg-white p-4 rounded-full shadow-md hover:shadow-lg transition-all ${
          voiceState === "listening"
            ? "animate-pulse ring-4 ring-green-400"
            : ""
        } disabled:opacity-50`}
      >
        {voiceState === "processing" ? (
          <Loader2 className="w-6 h-6 text-green-600 animate-spin" />
        ) : voiceState === "listening" ? (
          <div className="relative">
            <Mic className="w-6 h-6 text-green-600" />
            <div className="absolute inset-0 animate-ping">
              <div className="w-6 h-6 rounded-full bg-green-400 opacity-75"></div>
            </div>
          </div>
        ) : (
          <Volume2 className="w-6 h-6 text-green-600" />
        )}
      </button>

      {voiceState === "listening" && (
        <div className="mb-6 text-center">
          <p className="text-green-700 font-medium mb-2">Listening...</p>
          <button
            onClick={stopListening}
            className="text-sm text-green-600 hover:underline"
          >
            Stop listening
          </button>
        </div>
      )}

      {permissionDenied && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4 max-w-md">
          <p className="text-red-800 text-sm text-center">
            Microphone permission denied. You can enable it in settings.
          </p>
          <button
            onClick={handleVoiceIntro}
            className="text-sm text-red-600 hover:underline mt-2 w-full"
          >
            Retry
          </button>
        </div>
      )}

      {/* Language Selection */}
      <div className="w-full max-w-md">
        <h2 className="text-lg text-green-800 mb-4 text-center font-semibold">
          Select Language / மொழியைத் தேர்ந்தெடுக்கவும் / भाषा चुनें
        </h2>
        <div className="flex flex-col gap-3 mb-8">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageSelect(lang)}
              className={`py-4 px-6 rounded-2xl font-medium text-lg transition-all ${
                language === lang
                  ? "bg-green-600 text-white shadow-lg scale-105"
                  : "bg-white text-green-700 shadow-md hover:shadow-lg"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Role Selection */}
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => navigate("/farmer-registration")}
            className="w-full py-6 bg-green-600 hover:bg-green-700 text-white rounded-2xl text-lg shadow-lg"
          >
            I'm a Farmer
          </Button>
          <Button
            onClick={() => navigate("/home")}
            className="w-full py-6 bg-green-700 hover:bg-green-800 text-white rounded-2xl text-lg shadow-lg"
          >
            I'm a Customer
          </Button>
        </div>
      </div>

      {/* Microphone Permission Dialog */}
      <Dialog open={showPermissionDialog} onOpenChange={setShowPermissionDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Microphone Permission Required</DialogTitle>
            <DialogDescription>
              AGRI needs access to your microphone for voice input. Your voice
              data is processed securely and not stored.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={handlePermissionDeny}
              className="flex-1 rounded-xl"
            >
              Deny
            </Button>
            <Button
              onClick={handlePermissionGrant}
              className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl"
            >
              Allow
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
