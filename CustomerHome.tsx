import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Search,
  MapPin,
  Leaf,
  Apple,
  Phone,
  Truck,
  Star,
  Home as HomeIcon,
  MessageSquare,
  User,
  Bell,
  Map,
  List,
  Loader2,
  X,
  Mic,
} from "lucide-react";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { useVoiceInput } from "../hooks/useVoiceInput";
import { MapView } from "../components/MapView";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

export default function CustomerHome() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [isLoading, setIsLoading] = useState(true);
  const [notificationCount] = useState(3);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [showNetworkError, setShowNetworkError] = useState(false);

  const {
    voiceState,
    transcript,
    error: voiceError,
    startListening,
    stopListening,
    resetVoice,
  } = useVoiceInput((text) => {
    setSearchQuery(text);
  });

  const handleVoiceInput = () => {
    if (voiceState === "listening") {
      stopListening();
    } else {
      setShowPermissionDialog(true);
    }
  };

  const handlePermissionGrant = () => {
    setShowPermissionDialog(false);
    startListening();
  };

  // Mock data for farms and products
  const nearbyFarms = [
    {
      id: "1",
      name: "Green Valley Organic Farm",
      distance: "2.3 km",
      rating: 4.8,
      verified: true,
      image:
        "https://images.unsplash.com/photo-1623211269755-569fec0536d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBhZ3JpY3VsdHVyZSUyMGZpZWxkfGVufDF8fHx8MTc3MjI2NTU5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Tomatoes", "Cucumbers", "Rice"],
    },
    {
      id: "2",
      name: "Sunrise Dairy Farm",
      distance: "4.1 km",
      rating: 4.9,
      verified: true,
      image:
        "https://images.unsplash.com/photo-1719532520242-a809140b313d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1pbGslMjBkYWlyeSUyMGZhcm18ZW58MXx8fHwxNzcyMzM5NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Fresh Milk", "Eggs", "Ghee"],
    },
    {
      id: "3",
      name: "Golden Rice Fields",
      distance: "5.7 km",
      rating: 4.7,
      verified: true,
      image:
        "https://images.unsplash.com/photo-1651981350249-6173caeeb660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwcGFkZHklMjBmaWVsZCUyMGZhcm1pbmd8ZW58MXx8fHwxNzcyMzM5NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      products: ["Basmati Rice", "Brown Rice"],
    },
  ];

  const popularProducts = [
    {
      id: "1",
      name: "Organic Tomatoes",
      farm: "Green Valley",
      price: "₹40/kg",
      image:
        "https://images.unsplash.com/photo-1767978529638-ff1faefa00c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdG9tYXRvZXMlMjBoYXJ2ZXN0fGVufDF8fHx8MTc3MjI5OTUzOXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "2",
      name: "Fresh Milk",
      farm: "Sunrise Dairy",
      price: "₹60/L",
      image:
        "https://images.unsplash.com/photo-1719532520242-a809140b313d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1pbGslMjBkYWlyeSUyMGZhcm18ZW58MXx8fHwxNzcyMzM5NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "3",
      name: "Organic Eggs",
      farm: "Sunrise Dairy",
      price: "₹80/dozen",
      image:
        "https://images.unsplash.com/photo-1669669420238-7a4be2e3eac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwZWdncyUyMGNoaWNrZW58ZW58MXx8fHwxNzcyMzM5NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  // Simulate loading
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  // Filter farms based on search
  const filteredFarms = nearbyFarms.filter(
    (farm) =>
      farm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      farm.products.some((p) =>
        p.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const retryLoad = () => {
    setShowNetworkError(false);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  if (showNetworkError) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-lg p-8 text-center max-w-sm">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-800 mb-2">
            Network Error
          </h3>
          <p className="text-green-600 mb-4">
            Unable to connect. Please check your internet connection and try
            again.
          </p>
          <Button
            onClick={retryLoad}
            className="bg-green-600 hover:bg-green-700 rounded-xl"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 pb-20">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">AGRI</h1>
            <p className="text-sm text-green-100">{t("findFresh")}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/notifications")}
              className="bg-white/20 p-2 rounded-full relative"
            >
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </button>
            <button className="bg-white/20 p-2 rounded-full">
              <MapPin className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar with Voice */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600 z-10" />
          <Input
            value={voiceState === "listening" ? "Listening..." : searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("search") + " fruits, vegetables..."}
            className="pl-10 pr-20 rounded-full bg-white border-0 text-green-800"
            disabled={voiceState !== "idle"}
          />
          {searchQuery && voiceState === "idle" && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-12 top-1/2 -translate-y-1/2"
            >
              <X className="w-5 h-5 text-green-600" />
            </button>
          )}
          <button
            onClick={handleVoiceInput}
            disabled={voiceState === "processing"}
            className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all ${
              voiceState === "listening"
                ? "bg-red-500 animate-pulse"
                : voiceState === "processing"
                ? "bg-green-500"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {voiceState === "processing" ? (
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            ) : (
              <Mic className="w-5 h-5 text-white" />
            )}
          </button>
        </div>

        {/* Voice Status */}
        {voiceState === "listening" && (
          <div className="mt-2 text-center">
            <p className="text-sm text-white">🎤 Listening... Tap mic to stop</p>
          </div>
        )}

        {voiceError && (
          <div className="mt-2 bg-red-500/20 border border-red-300 rounded-xl p-2">
            <p className="text-sm text-white text-center">{voiceError}</p>
            <button
              onClick={resetVoice}
              className="text-xs text-white hover:underline mt-1 w-full"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="px-4 py-6 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 animate-pulse"
            >
              <div className="flex gap-3">
                <div className="w-24 h-24 bg-green-200 rounded-xl"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-green-200 rounded w-3/4"></div>
                  <div className="h-3 bg-green-200 rounded w-1/2"></div>
                  <div className="h-3 bg-green-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-4 py-6 space-y-6">
          {/* AI Match Recommendations */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex items-start gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{t("aiAssistant")}</h3>
                <p className="text-sm text-green-50 mb-3">
                  Get personalized farm recommendations & government schemes
                </p>
                <Button
                  onClick={() => navigate("/ai-assistant")}
                  className="bg-white text-green-600 hover:bg-green-50 rounded-full"
                >
                  Chat Now
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate("/pick-your-own")}
              className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col items-center gap-2"
            >
              <div className="bg-green-100 p-3 rounded-full">
                <Apple className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm text-green-800">{t("pickYourOwn")}</span>
            </button>
            <button
              onClick={() => navigate("/home-delivery")}
              className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col items-center gap-2"
            >
              <div className="bg-green-100 p-3 rounded-full">
                <Truck className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm text-green-800">{t("homeDelivery")}</span>
            </button>
          </div>

          {/* Nearby Organic Farms */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-green-800">
                {t("nearbyFarms")}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-green-600 text-white"
                      : "bg-white text-green-600"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("map")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "map"
                      ? "bg-green-600 text-white"
                      : "bg-white text-green-600"
                  }`}
                >
                  <Map className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* No Results State */}
            {searchQuery && filteredFarms.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  No Results Found
                </h3>
                <p className="text-green-600 mb-4">
                  We couldn't find any farms matching "{searchQuery}"
                </p>
                <Button
                  onClick={() => setSearchQuery("")}
                  className="bg-green-600 hover:bg-green-700 rounded-xl"
                >
                  Clear Search
                </Button>
              </div>
            ) : viewMode === "map" ? (
              /* Map View */
              <MapView farms={filteredFarms} onFarmClick={(id) => navigate(`/farm/${id}`)} />
            ) : (
              /* List View */
              <div className="space-y-3">
                {filteredFarms.map((farm) => (
                  <div
                    key={farm.id}
                    onClick={() => navigate(`/farm/${farm.id}`)}
                    className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer overflow-hidden"
                  >
                    <div className="flex gap-3">
                      <ImageWithFallback
                        src={farm.image}
                        alt={farm.name}
                        className="w-24 h-24 object-cover"
                      />
                      <div className="flex-1 p-3">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-semibold text-green-800">
                            {farm.name}
                          </h3>
                          {farm.verified && (
                            <Badge className="bg-green-600 text-white">
                              <Leaf className="w-3 h-3 mr-1" />
                              {t("verified")}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-green-600 mb-2">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {farm.distance}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            {farm.rating}
                          </span>
                        </div>
                        <div className="flex gap-1 flex-wrap">
                          {farm.products.slice(0, 2).map((product) => (
                            <span
                              key={product}
                              className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full"
                            >
                              {product}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Popular Products */}
          {!searchQuery && (
            <div>
              <h2 className="text-xl font-semibold text-green-800 mb-4">
                Fresh & Available
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {popularProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all overflow-hidden"
                  >
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3">
                      <h3 className="font-semibold text-green-800 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-green-600 mb-2">
                        {product.farm}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-green-700">
                          {product.price}
                        </span>
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 rounded-full h-7 px-3"
                        >
                          <Phone className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Microphone Permission Dialog */}
      <Dialog open={showPermissionDialog} onOpenChange={setShowPermissionDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Microphone Permission Required</DialogTitle>
            <DialogDescription>
              AGRI needs access to your microphone for voice search. Your voice
              data is processed securely and not stored.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowPermissionDialog(false)}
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

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-100 shadow-lg">
        <div className="flex items-center justify-around py-3 px-4">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center gap-1 ${
              activeTab === "home" ? "text-green-600" : "text-gray-400"
            }`}
          >
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs">{t("home")}</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("ai");
              navigate("/ai-assistant");
            }}
            className={`flex flex-col items-center gap-1 ${
              activeTab === "ai" ? "text-green-600" : "text-gray-400"
            }`}
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs">{t("aiHelp")}</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("profile");
              navigate("/profile");
            }}
            className={`flex flex-col items-center gap-1 ${
              activeTab === "profile" ? "text-green-600" : "text-gray-400"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">{t("profile")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}