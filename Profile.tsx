import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Settings,
  LogOut,
  Heart,
  History,
  MessageSquare,
  Bell,
  Globe,
  ChevronRight,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useLanguage } from "../contexts/LanguageContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

type Language = "English" | "தமிழ்" | "हिंदी";

export default function Profile() {
  const navigate = useNavigate();
  const { language, setLanguage, isChanging, t } = useLanguage();
  const [showLanguageDialog, setShowLanguageDialog] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);

  const languages: Language[] = ["English", "தமிழ்", "हिंदी"];

  const handleLanguageChange = () => {
    setLanguage(selectedLanguage);
    setShowLanguageDialog(false);
    setShowToast(true);

    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Mock user data
  const user = {
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    location: "Thanjavur, Tamil Nadu",
    joinDate: "January 2024",
  };

  return (
    <div className="min-h-screen bg-green-50 pb-20">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">{t("profile")}</h1>
      </div>

      {/* Language Loading Overlay */}
      {isChanging && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-3xl p-8 flex flex-col items-center">
            <Loader2 className="w-12 h-12 text-green-600 animate-spin mb-4" />
            <p className="text-green-800 font-semibold">Updating language...</p>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-green-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>Language updated successfully</span>
          </div>
        </div>
      )}

      <div className="px-4 pt-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-green-100 p-4 rounded-full">
              <User className="w-12 h-12 text-green-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-green-800">{user.name}</h2>
              <p className="text-sm text-green-600">Member since {user.joinDate}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-green-700">
              <Phone className="w-5 h-5" />
              <span>{user.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-green-700">
              <MapPin className="w-5 h-5" />
              <span>{user.location}</span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <button
            onClick={() => navigate("/notifications")}
            className="w-full flex items-center justify-between p-4 border-b border-green-100 hover:bg-green-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-green-600" />
              <span className="text-green-800">{t("notifications")}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-green-400" />
          </button>

          <button className="w-full flex items-center justify-between p-4 border-b border-green-100 hover:bg-green-50 transition-colors">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-green-600" />
              <span className="text-green-800">Saved Farms</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-600 text-white">5</Badge>
              <ChevronRight className="w-5 h-5 text-green-400" />
            </div>
          </button>

          <button className="w-full flex items-center justify-between p-4 border-b border-green-100 hover:bg-green-50 transition-colors">
            <div className="flex items-center gap-3">
              <History className="w-5 h-5 text-green-600" />
              <span className="text-green-800">Visit History</span>
            </div>
            <ChevronRight className="w-5 h-5 text-green-400" />
          </button>

          <button
            onClick={() => navigate("/ai-assistant")}
            className="w-full flex items-center justify-between p-4 border-b border-green-100 hover:bg-green-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-green-600" />
              <span className="text-green-800">AI Chat History</span>
            </div>
            <ChevronRight className="w-5 h-5 text-green-400" />
          </button>

          <button
            onClick={() => setShowLanguageDialog(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-green-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-green-600" />
              <span className="text-green-800">Language</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-sm font-medium">
                {language}
              </span>
              <ChevronRight className="w-5 h-5 text-green-400" />
            </div>
          </button>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <button className="w-full flex items-center justify-between p-4 hover:bg-green-50 transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-green-600" />
              <span className="text-green-800">Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-green-400" />
          </button>
        </div>

        {/* Logout */}
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="w-full py-6 border-red-300 text-red-600 hover:bg-red-50 rounded-2xl"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>
      </div>

      {/* Language Selection Dialog */}
      <Dialog open={showLanguageDialog} onOpenChange={setShowLanguageDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-green-800">Select Language</DialogTitle>
            <DialogDescription>
              Choose your preferred language for the app
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`w-full py-4 px-6 rounded-2xl font-medium text-lg transition-all ${
                  selectedLanguage === lang
                    ? "bg-green-600 text-white shadow-lg"
                    : "bg-green-50 text-green-700 hover:bg-green-100"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowLanguageDialog(false)}
              className="flex-1 rounded-xl"
            >
              {t("cancel")}
            </Button>
            <Button
              onClick={handleLanguageChange}
              className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl"
            >
              {t("confirm")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-100 shadow-lg">
        <div className="flex items-center justify-around py-3 px-4">
          <button
            onClick={() => navigate("/home")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Bell className="w-6 h-6" />
            <span className="text-xs">{t("home")}</span>
          </button>
          <button
            onClick={() => navigate("/ai-assistant")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs">{t("aiHelp")}</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-green-600">
            <User className="w-6 h-6" />
            <span className="text-xs">{t("profile")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
