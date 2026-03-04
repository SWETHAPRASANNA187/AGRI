import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Upload,
  CheckCircle,
  AlertCircle,
  Loader2,
  Shield,
  X,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";

type VerificationStatus = "idle" | "uploading" | "pending" | "verified" | "rejected";

export default function CertificateUpload() {
  const navigate = useNavigate();
  const [certificateImage, setCertificateImage] = useState<string | null>(null);
  const [certificateId, setCertificateId] = useState("");
  const [status, setStatus] = useState<VerificationStatus>("idle");
  const [rejectionReason, setRejectionReason] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCertificateImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certificateImage || !certificateId.trim()) return;

    setStatus("uploading");

    // Simulate upload and verification
    setTimeout(() => {
      setStatus("pending");
    }, 2000);
  };

  const handleSkip = () => {
    navigate("/farmer-product-upload");
  };

  const simulateVerification = (approved: boolean) => {
    if (approved) {
      setStatus("verified");
      setTimeout(() => {
        navigate("/farmer-product-upload");
      }, 2000);
    } else {
      setStatus("rejected");
      setRejectionReason("Certificate ID does not match government records. Please verify and resubmit.");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 pb-6">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">Certificate Verification</h1>
      </div>

      <div className="px-6 pt-6 max-w-md mx-auto">
        {/* Progress Indicator */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 bg-green-600 rounded-full flex-1"></div>
            <div className="h-2 bg-green-600 rounded-full flex-1"></div>
            <div className="h-2 bg-green-200 rounded-full flex-1"></div>
          </div>
          <p className="text-sm text-green-600 text-center">
            Step 2 of 3: Certificate Verification
          </p>
        </div>

        {/* Status Display */}
        {status === "pending" && (
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-3xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <Loader2 className="w-6 h-6 text-yellow-600 animate-spin flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">
                  Verification in Progress
                </h3>
                <p className="text-sm text-yellow-700 mb-3">
                  Your certificate is being verified by our team. This usually takes 24-48 hours.
                </p>
                <Badge className="bg-yellow-600 text-white">Under Review</Badge>
                {/* Demo buttons for testing */}
                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    onClick={() => simulateVerification(true)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Approve (Demo)
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => simulateVerification(false)}
                    variant="destructive"
                  >
                    Reject (Demo)
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {status === "verified" && (
          <div className="bg-green-50 border-2 border-green-300 rounded-3xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-green-800 mb-1">
                  Certificate Verified!
                </h3>
                <p className="text-sm text-green-700 mb-3">
                  Your organic certificate has been verified. You'll now see a verified badge on your farm profile.
                </p>
                <Badge className="bg-green-600 text-white">
                  <Shield className="w-3 h-3 mr-1" />
                  Verified Organic
                </Badge>
              </div>
            </div>
          </div>
        )}

        {status === "rejected" && (
          <div className="bg-red-50 border-2 border-red-300 rounded-3xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-red-800 mb-1">
                  Verification Failed
                </h3>
                <p className="text-sm text-red-700 mb-3">
                  {rejectionReason}
                </p>
                <Badge className="bg-red-600 text-white">Rejected</Badge>
              </div>
            </div>
          </div>
        )}

        {/* Upload Form */}
        {(status === "idle" || status === "rejected") && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-6 space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                <p className="text-sm text-blue-800">
                  ℹ️ Upload your government-issued organic farming certificate. This helps customers trust your products.
                </p>
              </div>

              {/* Certificate Upload */}
              <div className="space-y-2">
                <Label className="text-green-800">Certificate Photo *</Label>
                {certificateImage ? (
                  <div className="relative">
                    <img
                      src={certificateImage}
                      alt="Certificate"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setCertificateImage(null)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-green-300 rounded-xl p-8 flex flex-col items-center justify-center hover:border-green-500 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 text-green-500 mb-2" />
                    <p className="text-green-700 text-center">
                      Tap to upload certificate
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      PNG, JPG up to 5MB
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Certificate ID */}
              <div className="space-y-2">
                <Label htmlFor="certificateId" className="text-green-800">
                  Certificate ID Number *
                </Label>
                <Input
                  id="certificateId"
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                  placeholder="e.g., GOV-ORG-2024-12345"
                  className="rounded-xl border-green-200"
                  required
                />
                <p className="text-xs text-green-600">
                  Enter the certificate number exactly as shown on your document
                </p>
              </div>

              {/* Fake Certificate Detection Notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex items-start gap-2">
                  <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-amber-800 font-medium mb-1">
                      Automatic Verification
                    </p>
                    <p className="text-xs text-amber-700">
                      Our system cross-checks with government databases. Fake certificates will be automatically rejected.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!certificateImage || !certificateId.trim() || status === "uploading"}
                className="w-full py-6 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "uploading" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Uploading...
                  </span>
                ) : (
                  "Submit for Verification"
                )}
              </Button>

              {/* Skip Option */}
              <button
                type="button"
                onClick={handleSkip}
                className="w-full text-green-600 text-sm hover:underline"
              >
                Skip for now (you can upload later)
              </button>
            </div>
          </form>
        )}

        {status === "pending" && (
          <Button
            onClick={() => navigate("/farmer-product-upload")}
            className="w-full py-6 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg shadow-lg"
          >
            Continue to Product Upload
          </Button>
        )}
      </div>
    </div>
  );
}
