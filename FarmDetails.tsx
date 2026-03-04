import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Navigation,
  Star,
  ShieldCheck,
  Flag,
  Leaf,
  Calendar,
  CheckCircle,
  Send,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export default function FarmDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [showRatingDialog, setShowRatingDialog] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reportReason, setReportReason] = useState("");

  // Mock farm data
  const farm = {
    id: id,
    name: "Green Valley Organic Farm",
    distance: "2.3 km",
    rating: 4.8,
    reviewCount: 124,
    verified: true,
    certificateNumber: "GOV-ORG-2024-12345",
    phone: "+91 98765 43210",
    address: "Village Road, Thanjavur District, Tamil Nadu 613001",
    images: [
      "https://images.unsplash.com/photo-1623211269755-569fec0536d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBhZ3JpY3VsdHVyZSUyMGZpZWxkfGVufDF8fHx8MTc3MjI2NTU5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1657288649124-b80bdee3c17e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwZmFybSUyMHZlZ2V0YWJsZXMlMjBmcmVzaHxlbnwxfHx8fDE3NzIyNTY1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    products: [
      { name: "Organic Tomatoes", price: "₹40/kg", available: true },
      { name: "Cucumbers", price: "₹30/kg", available: true },
      { name: "Rice", price: "₹60/kg", available: true },
      { name: "Fresh Vegetables", price: "₹50/kg", available: true },
    ],
    reviews: [
      {
        id: "1",
        name: "Priya Kumar",
        rating: 5,
        comment: "Best organic vegetables! Very fresh and the farmer is very cooperative.",
        date: "2 days ago",
      },
      {
        id: "2",
        name: "Rajesh S",
        rating: 4,
        comment: "Good quality products. Visited the farm, everything was clean and organic.",
        date: "1 week ago",
      },
      {
        id: "3",
        name: "Anitha M",
        rating: 5,
        comment: "Excellent service. Home delivery is very prompt. Highly recommended!",
        date: "2 weeks ago",
      },
    ],
  };

  const handleBookingSubmit = () => {
    setShowBookingDialog(false);
    setSuccessMessage(`Your farm visit has been booked for ${bookingDate} at ${bookingTime}. The farmer will contact you shortly.`);
    setShowSuccessDialog(true);
    setBookingDate("");
    setBookingTime("");
  };

  const handleRatingSubmit = () => {
    setShowRatingDialog(false);
    setSuccessMessage("Thank you for your review! Your feedback helps other customers.");
    setShowSuccessDialog(true);
    setRating(0);
    setReview("");
  };

  const handleReportSubmit = () => {
    setShowReportDialog(false);
    setSuccessMessage("Your report has been submitted. Our team will review it within 24-48 hours.");
    setShowSuccessDialog(true);
    setReportReason("");
  };

  return (
    <div className="min-h-screen bg-green-50 pb-6">
      {/* Header with Back Button */}
      <div className="bg-green-600 text-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">Farm Details</h1>
      </div>

      {/* Farm Images */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={farm.images[0]}
          alt={farm.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-1">
          <MapPin className="w-4 h-4 text-green-600" />
          <span className="text-sm font-medium text-green-800">{farm.distance}</span>
        </div>
      </div>

      {/* Farm Info */}
      <div className="px-4 pt-4 space-y-4">
        {/* Name and Verification */}
        <div>
          <div className="flex items-start justify-between mb-2">
            <h2 className="text-2xl font-bold text-green-800">{farm.name}</h2>
            {farm.verified && (
              <Badge className="bg-green-600 text-white">
                <Leaf className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
          <p className="text-green-600">{farm.address}</p>
        </div>

        {/* Rating with Add Review Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.floor(farm.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-green-800 font-semibold">{farm.rating}</span>
            <span className="text-green-600">({farm.reviewCount} reviews)</span>
          </div>
          <Button
            size="sm"
            onClick={() => setShowRatingDialog(true)}
            className="bg-green-600 hover:bg-green-700 rounded-xl"
          >
            <Star className="w-4 h-4 mr-1" />
            Rate
          </Button>
        </div>

        {/* Certificate Verification */}
        <div className="bg-white rounded-2xl p-4 shadow-md border-2 border-green-200">
          <div className="flex items-start gap-3">
            <div className="bg-green-100 p-3 rounded-full">
              <ShieldCheck className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-green-800 mb-1">
                Government Certified Organic
              </h3>
              <p className="text-sm text-green-600 mb-2">
                Certificate verified and authentic
              </p>
              <p className="text-xs text-green-700 font-mono bg-green-50 px-2 py-1 rounded">
                {farm.certificateNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
          <Button
            onClick={() => window.open(`tel:${farm.phone}`)}
            className="bg-green-600 hover:bg-green-700 rounded-2xl py-6 flex flex-col gap-1"
          >
            <Phone className="w-5 h-5" />
            <span className="text-xs">Call</span>
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 rounded-2xl py-6 flex flex-col gap-1">
            <Navigation className="w-5 h-5" />
            <span className="text-xs">Navigate</span>
          </Button>
          <Button
            onClick={() => setShowReportDialog(true)}
            variant="outline"
            className="border-red-300 text-red-600 hover:bg-red-50 rounded-2xl py-6 flex flex-col gap-1"
          >
            <Flag className="w-5 h-5" />
            <span className="text-xs">Report</span>
          </Button>
        </div>

        {/* Available Products */}
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <h3 className="font-semibold text-green-800 mb-3">Available Products</h3>
          <div className="space-y-2">
            {farm.products.map((product, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-green-100 last:border-0"
              >
                <div>
                  <p className="font-medium text-green-800">{product.name}</p>
                  <p className="text-sm text-green-600">{product.price}</p>
                </div>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  Available
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <h3 className="font-semibold text-green-800 mb-4">
            Reviews & Ratings
          </h3>
          <div className="space-y-4">
            {farm.reviews.map((review) => (
              <div key={review.id} className="border-b border-green-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-green-800">{review.name}</p>
                    <p className="text-xs text-green-600">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-green-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Book Visit Button */}
        <Button
          onClick={() => setShowBookingDialog(true)}
          className="w-full bg-green-600 hover:bg-green-700 rounded-2xl py-6 text-lg"
        >
          <Calendar className="w-5 h-5 mr-2" />
          Book Farm Visit
        </Button>
      </div>

      {/* Booking Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-green-800">Book Farm Visit</DialogTitle>
            <DialogDescription>
              Schedule a visit to {farm.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="date">Select Date</Label>
              <Input
                id="date"
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Select Time</Label>
              <Input
                id="time"
                type="time"
                value={bookingTime}
                onChange={(e) => setBookingTime(e.target.value)}
                className="rounded-xl"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowBookingDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBookingSubmit}
              disabled={!bookingDate || !bookingTime}
              className="bg-green-600 hover:bg-green-700 rounded-xl"
            >
              Confirm Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rating Dialog */}
      <Dialog open={showRatingDialog} onOpenChange={setShowRatingDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-green-800">Rate & Review</DialogTitle>
            <DialogDescription>
              Share your experience with {farm.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Your Rating</Label>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 ${
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="review">Your Review</Label>
              <Textarea
                id="review"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Share your experience..."
                className="rounded-xl min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRatingDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleRatingSubmit}
              disabled={rating === 0}
              className="bg-green-600 hover:bg-green-700 rounded-xl"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Report Farm</DialogTitle>
            <DialogDescription>
              Help us keep AGRI safe. Report any issues with this farm.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Report</Label>
              <Textarea
                id="reason"
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                placeholder="Please describe the issue..."
                className="rounded-xl min-h-[120px]"
              />
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
              <p className="text-sm text-amber-800">
                Your report will be reviewed within 24-48 hours. False reports may result in account suspension.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowReportDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleReportSubmit}
              disabled={!reportReason.trim()}
              className="bg-red-600 hover:bg-red-700 rounded-xl"
            >
              Submit Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent>
          <div className="flex flex-col items-center text-center py-6">
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <DialogTitle className="text-xl text-green-800 mb-2">
              Success!
            </DialogTitle>
            <DialogDescription className="text-green-600">
              {successMessage}
            </DialogDescription>
            <Button
              onClick={() => setShowSuccessDialog(false)}
              className="mt-6 bg-green-600 hover:bg-green-700 rounded-xl"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
