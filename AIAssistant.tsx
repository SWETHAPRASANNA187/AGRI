import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Mic,
  Send,
  Bot,
  User as UserIcon,
  Loader2,
  ExternalLink,
  Phone,
  MapPin,
  Volume2,
  X,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { useVoiceInput } from "../hooks/useVoiceInput";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

interface Message {
  id: string;
  text?: string;
  sender: "user" | "ai";
  timestamp: Date;
  structuredData?: StructuredResponse;
}

interface StructuredResponse {
  type: "farms" | "schemes" | "info";
  title: string;
  items?: Array<{
    name: string;
    description: string;
    action?: {
      label: string;
      value: string;
    };
  }>;
}

type VoicePhase = "idle" | "preparing" | "reading" | "ready-to-listen" | "listening" | "processing";

export default function AIAssistant() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voicePhase, setVoicePhase] = useState<VoicePhase>("idle");
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { startListening, stopListening } = useVoiceInput((transcript) => {
    setMessage(transcript);
    setVoicePhase("idle");
    // Auto-send after transcription
    setTimeout(() => {
      handleSendMessage(null, transcript);
    }, 500);
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AGRI AI Assistant. I can help you with:\n\n• Finding farms matching your requirements\n• Government schemes for farmers\n• Connecting schools with suppliers\n• Product recommendations\n\nHow can I help you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSpeakerClick = () => {
    if (messages.length === 0) return;

    // Start dual-phase flow
    setVoicePhase("preparing");

    // Phase 1: Preparing audio
    setTimeout(() => {
      setVoicePhase("reading");
      
      // Simulate reading for 3 seconds
      setTimeout(() => {
        // Auto-transition to Phase 2
        setVoicePhase("ready-to-listen");
        
        // Show permission dialog
        setShowPermissionDialog(true);
      }, 3000);
    }, 500);
  };

  const handlePermissionGrant = () => {
    setShowPermissionDialog(false);
    setVoicePhase("listening");
    startListening();
  };

  const handlePermissionDeny = () => {
    setShowPermissionDialog(false);
    setVoicePhase("idle");
  };

  const stopVoiceInput = () => {
    stopListening();
    setVoicePhase("idle");
  };

  const handleSendMessage = (e: React.FormEvent | null, transcriptText?: string) => {
    if (e) e.preventDefault();
    const messageText = transcriptText || message;
    if (!messageText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiResponse: Message;

      if (
        messageText.toLowerCase().includes("scheme") ||
        messageText.toLowerCase().includes("government")
      ) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          timestamp: new Date(),
          structuredData: {
            type: "schemes",
            title: "Government Schemes for Farmers",
            items: [
              {
                name: "PM-KISAN",
                description: "Direct income support of ₹6000/year to all farmer families",
                action: {
                  label: "Learn More",
                  value: "https://pmkisan.gov.in",
                },
              },
              {
                name: "Kisan Credit Card",
                description: "Easy farm loans with low interest rates for agriculture needs",
                action: {
                  label: "Apply Now",
                  value: "https://kcc.gov.in",
                },
              },
              {
                name: "PM Krishi Sinchayee Yojana",
                description: "Irrigation support and water conservation assistance",
                action: {
                  label: "Learn More",
                  value: "https://pmksy.gov.in",
                },
              },
            ],
          },
        };
      } else if (
        messageText.toLowerCase().includes("milk") ||
        messageText.toLowerCase().includes("dairy")
      ) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          timestamp: new Date(),
          structuredData: {
            type: "farms",
            title: "Dairy Farms Near You",
            items: [
              {
                name: "Sunrise Dairy Farm (4.1 km)",
                description: "Fresh Milk: ₹60/L • Rating: 4.9 ⭐ • Verified Organic",
                action: {
                  label: "View Farm",
                  value: "/farm/2",
                },
              },
              {
                name: "Green Valley Dairy (5.8 km)",
                description: "Organic Milk: ₹75/L • Rating: 4.7 ⭐ • Home Delivery",
                action: {
                  label: "View Farm",
                  value: "/farm/3",
                },
              },
            ],
          },
        };
      } else if (
        messageText.toLowerCase().includes("vegetables") ||
        messageText.toLowerCase().includes("veggie") ||
        messageText.toLowerCase().includes("tomato")
      ) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          timestamp: new Date(),
          structuredData: {
            type: "farms",
            title: "Fresh Organic Vegetables",
            items: [
              {
                name: "Green Valley Farm (2.3 km)",
                description: "Tomatoes, Cucumbers, Peppers • All organic certified",
                action: {
                  label: "View Farm",
                  value: "/farm/1",
                },
              },
              {
                name: "Nature's Best Farm (3.2 km)",
                description: "Leafy vegetables, Root vegetables • Pick your own option",
                action: {
                  label: "Call Farm",
                  value: "tel:+919876543210",
                },
              },
            ],
          },
        };
      } else if (
        messageText.toLowerCase().includes("school") ||
        messageText.toLowerCase().includes("bulk")
      ) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: "For school/bulk requirements, I can connect you with:\n\n• Farmers ready for bulk supply\n• Special pricing for institutions\n• Regular delivery schedules\n\nPlease share:\n- Type of products needed\n- Quantity required\n- Delivery location\n\nI'll match you with the best farmers!",
          sender: "ai",
          timestamp: new Date(),
        };
      } else if (
        messageText.toLowerCase().includes("organic") ||
        messageText.toLowerCase().includes("certificate")
      ) {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: "Organic certification ensures:\n\n✓ No chemical pesticides\n✓ No synthetic fertilizers\n✓ Natural farming methods\n✓ Government verified\n\nAll verified farms on AGRI have government-issued organic certificates. Look for the green 'Verified' badge when browsing farms!",
          sender: "ai",
          timestamp: new Date(),
        };
      } else {
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: "I understand you're looking for assistance. Could you please tell me more about:\n\n• Are you a farmer or customer?\n• What products are you interested in?\n• Do you need information about government schemes?\n\nI'm here to help! 🌱",
          sender: "ai",
          timestamp: new Date(),
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickMessage = (msg: string) => {
    setMessage(msg);
  };

  const handleAction = (actionValue: string) => {
    if (actionValue.startsWith("/")) {
      navigate(actionValue);
    } else if (actionValue.startsWith("tel:")) {
      window.open(actionValue);
    } else {
      window.open(actionValue, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 flex-1">
          <div className="bg-white/20 p-2 rounded-full">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">AI Assistant</h1>
            <p className="text-xs text-green-100">
              {isTyping ? "Typing..." : voicePhase === "reading" ? "Reading content..." : "Always here to help"}
            </p>
          </div>
        </div>
        <button
          onClick={handleSpeakerClick}
          disabled={voicePhase !== "idle"}
          className={`p-2 rounded-full transition-all ${
            voicePhase === "reading"
              ? "bg-green-800 animate-pulse"
              : "bg-white/20 hover:bg-white/30"
          } disabled:opacity-50`}
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Voice Status Banner */}
      {voicePhase === "preparing" && (
        <div className="bg-blue-100 border-b border-blue-200 px-4 py-3 text-center">
          <p className="text-sm text-blue-800 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Preparing audio...
          </p>
        </div>
      )}

      {voicePhase === "reading" && (
        <div className="bg-green-100 border-b border-green-200 px-4 py-3 text-center">
          <p className="text-sm text-green-800 flex items-center justify-center gap-2">
            <Volume2 className="w-4 h-4 animate-pulse" />
            Reading content...
          </p>
          <div className="mt-2 w-full h-1 bg-green-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-600 animate-pulse" style={{ width: "100%", animation: "pulse 3s ease-in-out" }}></div>
          </div>
        </div>
      )}

      {voicePhase === "listening" && (
        <div className="bg-red-100 border-b border-red-200 px-4 py-3 text-center">
          <p className="text-sm text-red-800 flex items-center justify-center gap-2">
            <Mic className="w-4 h-4 animate-pulse" />
            Listening to your question...
          </p>
          <button
            onClick={stopVoiceInput}
            className="mt-2 text-xs text-red-600 hover:underline"
          >
            Stop Listening
          </button>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.sender === "ai" && (
              <div className="bg-green-600 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-xs lg:max-w-md rounded-2xl p-4 ${
                msg.sender === "user"
                  ? "bg-green-600 text-white"
                  : "bg-white text-green-800 shadow-md"
              }`}
            >
              {msg.text && <p className="whitespace-pre-line text-sm">{msg.text}</p>}
              {msg.structuredData && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-green-800 mb-3">
                    {msg.structuredData.title}
                  </h3>
                  {msg.structuredData.items?.map((item, index) => (
                    <div key={index} className="bg-green-50 rounded-xl p-3">
                      <h4 className="font-semibold text-green-800 mb-1 flex items-center gap-2">
                        {item.name}
                      </h4>
                      <p className="text-xs text-green-600 mb-2">
                        {item.description}
                      </p>
                      {item.action && (
                        <Button
                          size="sm"
                          onClick={() => handleAction(item.action!.value)}
                          className="bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs"
                        >
                          {item.action.label}
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs opacity-70 mt-2">
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            {msg.sender === "user" && (
              <div className="bg-green-800 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2 justify-start">
            <div className="bg-green-600 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white text-green-800 shadow-md rounded-2xl p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-green-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-green-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 pb-3">
          <p className="text-xs text-green-700 mb-2">Quick suggestions:</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              "Show me organic vegetable farms",
              "Government schemes for farmers",
              "I need fresh milk delivery",
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleQuickMessage(suggestion)}
                className="bg-white text-green-700 px-4 py-2 rounded-full text-sm whitespace-nowrap hover:bg-green-50 border border-green-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <form
        onSubmit={handleSendMessage}
        className="bg-white border-t border-green-100 px-4 py-3 flex gap-2 items-center"
      >
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="rounded-full border-green-200 flex-1"
          disabled={voicePhase !== "idle"}
        />
        <Button
          type="submit"
          disabled={!message.trim() || voicePhase !== "idle"}
          className="bg-green-600 hover:bg-green-700 rounded-full w-10 h-10 p-0 flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>

      {/* Permission Dialog */}
      <Dialog open={showPermissionDialog} onOpenChange={setShowPermissionDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Voice Input Ready</DialogTitle>
            <DialogDescription>
              Now you can ask your question. AGRI needs microphone access to listen to you.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={handlePermissionDeny}
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePermissionGrant}
              className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl"
            >
              <Mic className="w-4 h-4 mr-2" />
              Start Listening
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
