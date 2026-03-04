import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Bell,
  CheckCircle,
  Clock,
  AlertTriangle,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

interface Notification {
  id: string;
  type: "expiry" | "booking" | "ai" | "certificate" | "farm";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationCenter() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "expiry",
      title: "Product Expiring Soon!",
      message: "Your 'Organic Tomatoes' will expire in 24 hours. Update or renew the listing.",
      time: "5 min ago",
      read: false,
    },
    {
      id: "2",
      type: "booking",
      title: "Farm Visit Confirmed",
      message: "Your visit to Sunrise Dairy Farm is scheduled for tomorrow at 10:00 AM",
      time: "1 hour ago",
      read: false,
    },
    {
      id: "3",
      type: "ai",
      title: "New Farm Recommendation",
      message: "Based on your searches, we found 3 new organic farms near you",
      time: "2 hours ago",
      read: false,
    },
    {
      id: "4",
      type: "certificate",
      title: "Certificate Approved!",
      message: "Congratulations! Your organic certificate has been verified. You now have a verified badge.",
      time: "5 hours ago",
      read: true,
    },
    {
      id: "5",
      type: "farm",
      title: "New Organic Farm Nearby",
      message: "Golden Rice Fields just joined AGRI. Check out their products!",
      time: "1 day ago",
      read: true,
    },
    {
      id: "6",
      type: "booking",
      title: "Booking Reminder",
      message: "Your farm visit is tomorrow. Don't forget to bring valid ID.",
      time: "1 day ago",
      read: true,
    },
  ]);

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "expiry":
        return <Clock className="w-5 h-5" />;
      case "booking":
        return <CheckCircle className="w-5 h-5" />;
      case "ai":
        return <Sparkles className="w-5 h-5" />;
      case "certificate":
        return <CheckCircle className="w-5 h-5" />;
      case "farm":
        return <Bell className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "expiry":
        return "bg-amber-600";
      case "booking":
        return "bg-green-600";
      case "ai":
        return "bg-purple-600";
      case "certificate":
        return "bg-green-600";
      case "farm":
        return "bg-blue-600";
      default:
        return "bg-green-600";
    }
  };

  return (
    <div className="min-h-screen bg-green-50 pb-6">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-semibold">Notifications</h1>
          </div>
          {unreadCount > 0 && (
            <Badge className="bg-red-500 text-white">{unreadCount}</Badge>
          )}
        </div>
        {notifications.length > 0 && (
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <Button
                size="sm"
                onClick={markAllAsRead}
                className="bg-white/20 hover:bg-white/30 text-white rounded-full text-xs"
              >
                Mark all as read
              </Button>
            )}
            <Button
              size="sm"
              onClick={clearAll}
              className="bg-white/20 hover:bg-white/30 text-white rounded-full text-xs"
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Notifications List */}
      <div className="px-4 pt-6">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-green-800 mb-2">
              No Notifications
            </h3>
            <p className="text-green-600">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                className={`bg-white rounded-2xl shadow-md p-4 cursor-pointer transition-all hover:shadow-lg ${
                  !notification.read ? "border-2 border-green-200" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`${getIconColor(
                      notification.type
                    )} p-3 rounded-full text-white flex-shrink-0`}
                  >
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-green-800">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 ml-2 mt-1"></div>
                      )}
                    </div>
                    <p className="text-sm text-green-600 mb-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-green-500">
                        {notification.time}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        className="p-1 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
