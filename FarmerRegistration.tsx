import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, MapPin, Mic, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

export default function FarmerRegistration() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "otp" | "success">("form");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    address: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    location: "",
    address: "",
  });
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const validateForm = () => {
    const newErrors = {
      name: "",
      phone: "",
      location: "",
      address: "",
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
      isValid = false;
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
      isValid = false;
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
    }, 1500);
  };

  const handleVerifyOTP = () => {
    if (otp.length !== 6) {
      setOtpError("Please enter 6-digit OTP");
      return;
    }

    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      setStep("success");
      // Navigate to certificate upload after 2 seconds
      setTimeout(() => {
        navigate("/certificate-upload");
      }, 2000);
    }, 1500);
  };

  const isFormValid =
    formData.name.trim() &&
    formData.phone.trim() &&
    formData.location.trim() &&
    formData.address.trim();

  return (
    <div className="min-h-screen bg-green-50 pb-6">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <button onClick={() => navigate("/")} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">Farmer Registration</h1>
      </div>

      {step === "form" && (
        <form onSubmit={handleSendOTP} className="px-6 pt-6 max-w-md mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-6 space-y-6">
            {/* Progress Indicator */}
            <div className="flex items-center gap-2 mb-2">
              <div className="h-2 bg-green-600 rounded-full flex-1"></div>
              <div className="h-2 bg-green-200 rounded-full flex-1"></div>
              <div className="h-2 bg-green-200 rounded-full flex-1"></div>
            </div>
            <p className="text-sm text-green-600 text-center mb-4">
              Step 1 of 3: Basic Information
            </p>

            {/* Farmer Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-green-800">
                Farmer Name *
              </Label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      setErrors({ ...errors, name: "" });
                    }}
                    placeholder="Enter your name"
                    className={`rounded-xl ${
                      errors.name ? "border-red-500" : "border-green-200"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>
                <button
                  type="button"
                  className="p-3 bg-green-100 rounded-xl hover:bg-green-200 transition-colors"
                >
                  <Mic className="w-5 h-5 text-green-600" />
                </button>
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-green-800">
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  setErrors({ ...errors, phone: "" });
                }}
                placeholder="+91 XXXXX XXXXX"
                className={`rounded-xl ${
                  errors.phone ? "border-red-500" : "border-green-200"
                }`}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
              <p className="text-xs text-green-600">
                📱 You'll receive an OTP for verification
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="text-green-800">
                Location *
              </Label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => {
                      setFormData({ ...formData, location: e.target.value });
                      setErrors({ ...errors, location: "" });
                    }}
                    placeholder="City, District"
                    className={`rounded-xl ${
                      errors.location ? "border-red-500" : "border-green-200"
                    }`}
                  />
                  {errors.location && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.location}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="p-3 bg-green-100 rounded-xl hover:bg-green-200 transition-colors"
                >
                  <MapPin className="w-5 h-5 text-green-600" />
                </button>
              </div>
              <p className="text-sm text-green-600">
                📍 Tap icon to pick from map
              </p>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label htmlFor="address" className="text-green-800">
                Farm Address *
              </Label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => {
                      setFormData({ ...formData, address: e.target.value });
                      setErrors({ ...errors, address: "" });
                    }}
                    placeholder="Enter complete farm address"
                    className={`rounded-xl min-h-[100px] ${
                      errors.address ? "border-red-500" : "border-green-200"
                    }`}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.address}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="p-3 bg-green-100 rounded-xl hover:bg-green-200 transition-colors h-fit"
                >
                  <Mic className="w-5 h-5 text-green-600" />
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!isFormValid || isLoading}
              className="w-full py-6 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending OTP...
                </span>
              ) : (
                "Continue"
              )}
            </Button>
          </div>
        </form>
      )}

      {/* OTP Verification Dialog */}
      <Dialog open={step === "otp"} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-green-800">
              Verify Phone Number
            </DialogTitle>
            <DialogDescription>
              Enter the 6-digit OTP sent to {formData.phone}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/[^0-9]/g, ""));
                setOtpError("");
              }}
              placeholder="000000"
              className="text-center text-2xl tracking-widest rounded-xl"
            />
            {otpError && <p className="text-red-500 text-sm">{otpError}</p>}
            <Button
              onClick={handleVerifyOTP}
              disabled={isLoading}
              className="w-full py-6 bg-green-600 hover:bg-green-700 rounded-xl"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Verifying...
                </span>
              ) : (
                "Verify OTP"
              )}
            </Button>
            <button
              onClick={() => setStep("form")}
              className="w-full text-green-600 text-sm hover:underline"
            >
              Change phone number
            </button>
            <button className="w-full text-green-600 text-sm hover:underline">
              Resend OTP
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={step === "success"} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <div className="flex flex-col items-center text-center py-6">
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <DialogTitle className="text-2xl text-green-800 mb-2">
              Registration Successful!
            </DialogTitle>
            <DialogDescription className="text-green-600">
              Your phone number has been verified. Please upload your organic
              certificate for verification.
            </DialogDescription>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
